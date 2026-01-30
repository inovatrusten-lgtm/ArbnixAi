import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";
import { 
  users, profiles, messages,
  type User, type Profile, type Message, type InsertProfile, type InsertMessage, type UserProfile 
} from "@shared/schema";

export interface IStorage {
  // Profiles
  getUserProfile(userId: string): Promise<UserProfile | undefined>;
  createUserProfile(userId: string, profile: InsertProfile): Promise<Profile>;
  updateUserProfile(userId: string, updates: Partial<InsertProfile>): Promise<Profile>;
  getAllUserProfiles(): Promise<UserProfile[]>;
  
  // Messages
  getMessages(userId: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  getSupportThreads(): Promise<{ userId: string; user: UserProfile; lastMessage: Message | null; unreadCount: number }[]>;
}

export class DatabaseStorage implements IStorage {
  async getUserProfile(userId: string): Promise<UserProfile | undefined> {
    const result = await db
      .select({
        // Select all profile fields
        ...getProfileFields(),
        // Select user fields
        email: users.email,
        profileImageUrl: users.profileImageUrl,
      })
      .from(profiles)
      .innerJoin(users, eq(profiles.userId, users.id))
      .where(eq(profiles.userId, userId));
    
    return result[0];
  }

  async createUserProfile(userId: string, profile: InsertProfile): Promise<Profile> {
    const [newProfile] = await db.insert(profiles).values({ ...profile, userId }).returning();
    return newProfile;
  }

  async updateUserProfile(userId: string, updates: Partial<InsertProfile>): Promise<Profile> {
    const [updated] = await db
      .update(profiles)
      .set(updates)
      .where(eq(profiles.userId, userId))
      .returning();
    return updated;
  }

  async getAllUserProfiles(): Promise<UserProfile[]> {
    const result = await db
      .select({
        ...getProfileFields(),
        email: users.email,
        profileImageUrl: users.profileImageUrl,
      })
      .from(profiles)
      .innerJoin(users, eq(profiles.userId, users.id));
    return result;
  }

  async getMessages(userId: string): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(eq(messages.userId, userId))
      .orderBy(messages.timestamp);
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }

  async getSupportThreads(): Promise<{ userId: string; user: UserProfile; lastMessage: Message | null; unreadCount: number }[]> {
    // Get all users who have messaged (or we can just get all profiles and check for messages)
    // For simplicity, let's get all profiles and attach their last message
    const allProfiles = await this.getAllUserProfiles();
    
    const threads = await Promise.all(allProfiles.map(async (profile) => {
      const userMessages = await this.getMessages(profile.userId);
      const lastMessage = userMessages[userMessages.length - 1] || null;
      const unreadCount = userMessages.filter(m => !m.read && m.role === 'user').length; // Unread user messages
      
      return {
        userId: profile.userId,
        user: profile,
        lastMessage,
        unreadCount
      };
    }));

    // Filter out users with no messages if desired, or keep them. 
    // The admin panel shows users with "Support Ticket".
    return threads.filter(t => t.lastMessage !== null).sort((a, b) => {
      const timeA = a.lastMessage?.timestamp?.getTime() || 0;
      const timeB = b.lastMessage?.timestamp?.getTime() || 0;
      return timeB - timeA;
    });
  }
}

// Helper to select all fields from profiles table
function getProfileFields() {
  // This is a bit of a hack to get keys, Drizzle select usually handles table objects
  return {
    id: profiles.id,
    userId: profiles.userId,
    fullName: profiles.fullName,
    country: profiles.country,
    mobile: profiles.mobile,
    referralCode: profiles.referralCode,
    totalBalance: profiles.totalBalance,
    availableBalance: profiles.availableBalance,
    todayProfit: profiles.todayProfit,
    activeTrades: profiles.activeTrades,
    totalPartners: profiles.totalPartners,
    role: profiles.role,
    systemBanner: profiles.systemBanner,
  };
}

export const storage = new DatabaseStorage();
