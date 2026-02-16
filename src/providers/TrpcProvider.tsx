"use client";

import { httpBatchLink } from "@trpc/client";
import { ReactNode, useState } from "react";

import { trpc } from "@/app/_trpc/client";
import { queryClient } from "./ReactQueryProvider";
export default function TrpcProvider({ children }: { children: ReactNode }) {
  const [trpcClient] = useState(() =>
    trpc.createClient({
      links: [
        httpBatchLink({
          url: "http://localhost:3000/api/trpc",
        }),
      ],
    }),
  );
  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      {children}
    </trpc.Provider>
  );
}
