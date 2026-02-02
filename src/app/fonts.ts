import { David_Libre, Great_Vibes, Montaga, Rancho, Roboto } from "next/font/google";

export const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-roboto",
});

export const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

export const rancho = Rancho({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-rancho",
});

export const davidLibre = David_Libre({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-david-libre",
});

export const montaga = Montaga({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-montaga",
});
