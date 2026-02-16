"use client";

import { trpc } from "@/app/_trpc/client";
export default function CustomerRequests() {
  const customerRequests = trpc.getRequests.useQuery();

  return (
    <div>
      {customerRequests.data?.map((request) => (
        <div key={request.id}>
          {request.status}
          {request.assignedTo}
        </div>
      ))}
    </div>
  );
}
