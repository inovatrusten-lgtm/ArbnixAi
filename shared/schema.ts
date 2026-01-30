export * from "./models/auth";
import { pgTable, text, serial, integer, boolean, timestamp, numeric, varchar, jsonb } from "drizzle-orm/pg-core";
import { users } from "./models/auth";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id).unique(), // One-to-one with auth users
  fullName: text("full_name").notNull(),
  country: text("country").default("United States"),
  mobile: text("mobile"),
  referralCode: text("referral_code"),
  totalBalance: numeric("total_balance", { precision: 12, scale: 2 }).default("0"),
  availableBalance: numeric("available_balance", { precision: 12, scale: 2 }).default("0"),
  todayProfit: numeric("today_profit", { precision: 12, scale: 2 }).default("0"),
  activeTrades: integer("active_trades").default(0),
  totalPartners: integer("total_partners").default(0),
  role: text("role", { enum: ["user", "admin"] }).default("user"),
  systemBanner: text("system_banner"),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id), // The user who owns the thread
  senderId: varchar("sender_id").notNull(), // Could be user.id or 'admin'
  senderName: text("sender_name").notNull(),
  text: text("text").notNull(),
  role: text("role", { enum: ["user", "admin", "bot"] }).notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
  read: boolean("read").default(false),
});

// Relations
export const profilesRelations = relations(profiles, ({ one }) => ({
  user: one(users, {
    fields: [profiles.userId],
    references: [users.id],
  }),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  profile: one(profiles, {
    fields: [users.id],
    references: [profiles.userId],
  }),
  messages: many(messages),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  user: one(users, {
    fields: [messages.userId],
    references: [users.id],
  }),
}));

// Schemas
export const insertProfileSchema = createInsertSchema(profiles).omit({ id: true, userId: true });
export const insertMessageSchema = createInsertSchema(messages).omit({ id: true, timestamp: true, read: true });

// Types
export type Profile = typeof profiles.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type UserProfile = Profile & { email?: string | null; profileImageUrl?: string | null };

export type AdminUpdateUserRequest = Partial<InsertProfile>;
