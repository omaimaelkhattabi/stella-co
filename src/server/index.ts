import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import Database from "better-sqlite3";

import { publicProcedure, router } from "./trpc";

import { customerRequests } from "@/db/schema";
import { requestSchema } from "@/types/schema";

const sqlite = new Database("sqlite.db");
const db = drizzle(sqlite);

migrate(db, { migrationsFolder: "drizzle" });

export const appRouter = router({
  getRequests: publicProcedure.query(async () => {
    return await db.select().from(customerRequests).all();
  }),

  addRequest: publicProcedure.input(requestSchema).mutation(async (opts) => {
    await db
      .insert(customerRequests)
      .values({
        fullname: opts.input.fullname,
        email: opts.input.email,
        phone: opts.input.phone,
        location: opts.input.location,
        status: "pending",
      })
      .run();
    return true;
  }),
});

export type AppRouter = typeof appRouter;
