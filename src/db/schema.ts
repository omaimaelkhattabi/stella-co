import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const customerRequests = sqliteTable("requests", {
  id: integer("id").primaryKey(),
  fullname: text("fullname").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  location: text("location").notNull(),
  status: text("status").default("pending"),
  assignedTo: text("assigned_to").default(""),
});
