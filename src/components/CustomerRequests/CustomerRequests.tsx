"use client";

import { trpc } from "@/app/_trpc/client";
export default function CustomerRequests() {
  const customerRequests = trpc.getRequests.useQuery();

  return <div>{JSON.stringify(customerRequests.data)}</div>;
}
