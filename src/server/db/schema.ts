import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  telegramId: text("telegramId"),
  username: text("username"),
  appUsername: text("appUsername").notNull().unique(),
  appCode: text("appCode").notNull(),
  fullName: text("fullName").notNull(),
  phone: text("phone").notNull(),
  isAdmin: integer("isAdmin", { mode: "boolean" }).notNull().default(false),
  totalCorrect: integer("totalCorrect").notNull().default(0),
  totalTests: integer("totalTests").notNull().default(0),
  timeSpent: integer("timeSpent").notNull().default(0),
  avatarData: text("avatarData"),
  lastNameUpdatedAt: integer("lastNameUpdatedAt"),
  lastUsernameUpdatedAt: integer("lastUsernameUpdatedAt"),
  createdAt: integer("createdAt").notNull().default(Date.now()),
});

export const questions = sqliteTable("questions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  text: text("text").notNull(),
  imageData: text("imageData"),
  options: text("options", { mode: "json" }).notNull(), // array of strings
  correctIndex: integer("correctIndex").notNull(),
  difficulty: text("difficulty").notNull(), // 'easy' | 'medium' | 'hard'
  createdAt: integer("createdAt").notNull().default(Date.now()),
});
