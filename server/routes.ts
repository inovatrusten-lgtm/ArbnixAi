import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./replit_integrations/auth";
import { registerAuthRoutes } from "./replit_integrations/auth";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth Setup
  await setupAuth(app);
  registerAuthRoutes(app);

  // API Routes

  // Get User Profile (Combine Auth + Profile)
  app.get(api.user.getProfile.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    let profile = await storage.getUserProfile(userId);

    // If profile doesn't exist, create it (First login)
    if (!profile) {
      const firstName = req.user.claims.first_name || "User";
      const lastName = req.user.claims.last_name || "";
      const fullName = `${firstName} ${lastName}`.trim();
      
      profile = await storage.createUserProfile({
        userId,
        fullName,
        referralCode: Math.random().toString(36).substring(2, 10).toUpperCase(),
        role: "user",
        country: "United States",
        totalBalance: "0.00",
        availableBalance: "0.00",
        todayProfit: "0.00",
        activeTrades: 0,
        totalPartners: 0,
      }) as any;
      
      // Re-fetch to get the joined data (email, image)
      profile = await storage.getUserProfile(userId);
    }

    res.json(profile);
  });

  // Update Profile (Personal details)
  app.patch(api.user.updateProfile.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    try {
      const updates = api.user.updateProfile.input.parse(req.body);
      const updated = await storage.updateUserProfile(userId, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Failed to update profile" });
      }
    }
  });

  // Admin Routes
  const adminMiddleware = async (req: any, res: any, next: any) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const profile = await storage.getUserProfile(req.user.claims.sub);
    if (profile?.role !== "admin") return res.status(403).json({ message: "Forbidden: Admin access required" });
    next();
  };

  app.get(api.admin.listUsers.path, adminMiddleware, async (req, res) => {
    const users = await storage.getAllUserProfiles();
    res.json(users);
  });

  app.patch(api.admin.updateUser.path, adminMiddleware, async (req, res) => {
    const userId = req.params.id;
    try {
      const updates = api.admin.updateUser.input.parse(req.body);
      const updated = await storage.updateUserProfile(userId, updates);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(404).json({ message: "User not found or update failed" });
      }
    }
  });

  app.get(api.admin.getSupportThreads.path, adminMiddleware, async (req, res) => {
    const threads = await storage.getSupportThreads();
    // Map to the format expected by AdminPanel (SupportThread)
    const formattedThreads = threads.map(t => ({
      userId: t.userId,
      userName: t.user.fullName,
      lastMessage: t.lastMessage?.text || "",
      lastUpdate: t.lastMessage?.timestamp?.getTime() || 0,
      unread: t.unreadCount > 0,
      messages: [] // We load messages on demand
    }));
    res.json(formattedThreads);
  });

  app.get(api.admin.getThreadMessages.path, adminMiddleware, async (req, res) => {
    const messages = await storage.getMessages(req.params.userId);
    res.json(messages);
  });

  app.post(api.admin.replySupport.path, adminMiddleware, async (req, res) => {
    try {
      const { userId, text } = api.admin.replySupport.input.parse(req.body);
      // @ts-ignore
      const senderName = "ArbNiX Official"; 
      
      const message = await storage.createMessage({
        userId,
        senderId: 'admin',
        senderName,
        text,
        role: 'admin',
      });
      res.status(201).json(message);
    } catch (err) {
      res.status(400).json({ message: "Invalid request" });
    }
  });

  // Support Routes (User side)
  app.get(api.support.getHistory.path, isAuthenticated, async (req: any, res) => {
    const messages = await storage.getMessages(req.user.claims.sub);
    res.json(messages);
  });

  app.post(api.support.sendMessage.path, isAuthenticated, async (req: any, res) => {
    try {
      const { text } = api.support.sendMessage.input.parse(req.body);
      const userId = req.user.claims.sub;
      const profile = await storage.getUserProfile(userId);
      
      const message = await storage.createMessage({
        userId,
        senderId: userId,
        senderName: profile?.fullName || "User",
        text,
        role: 'user',
      });
      res.status(201).json(message);
    } catch (err) {
      res.status(400).json({ message: "Invalid request" });
    }
  });

  return httpServer;
}
