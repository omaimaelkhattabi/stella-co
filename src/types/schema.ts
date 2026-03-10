import { z } from "zod";

export const locationSchema = ["Stockholm", "Malmo", "Norkopping"] as const;

export const requestSchema = z.object({
  fullname: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.email("Invalid email address"),
  phone: z.string(),
  location: z.enum(locationSchema, {
    error: () => ({ message: "Please select a valid location" }),
  }),
});

// TypeScript type inferred automatically
export type Request = z.infer<typeof requestSchema>;

export const favoriteSchema = z.object({
  productId: z.string(),
});
