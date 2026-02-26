"use client";

import { trpc } from "@/app/_trpc/client";
import styles from "./customerRequests.module.scss";
export default function CustomerRequests() {
  const customerRequests = trpc.getRequests.useQuery();

  return (
    <div className={styles.customerRequests}>
      {customerRequests.data?.map((request) => (
        <div key={request.id}>
          {request.fullname} - {request.email} - {request.location}
        </div>
      ))}
    </div>
  );
}
