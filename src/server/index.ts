import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import Database from "better-sqlite3";
import { eq } from "drizzle-orm";

import { publicProcedure, router } from "./trpc";

import { customerRequests, favorites } from "@/db/schema";
import { favoriteSchema, requestSchema } from "@/types/schema";

const sqlite = new Database("sqlite.db");
const db = drizzle(sqlite);

migrate(db, { migrationsFolder: "drizzle" });

export const appRouter = router({
  getFavorites: publicProcedure.query(async () => {
    return await db.select().from(favorites).all();
  }),

  addFavorite: publicProcedure.input(favoriteSchema).mutation(async (opts) => {
    await db.insert(favorites).values({ productId: opts.input.productId }).run();
    return true;
  }),

  removeFavorite: publicProcedure.input(favoriteSchema).mutation(async (opts) => {
    await db.delete(favorites).where(eq(favorites.productId, opts.input.productId)).run();
    return true;
  }),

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
      })
      .run();
    return true;
  }),
});

export type AppRouter = typeof appRouter;
