"use client";

import { API_ROUTES, QUERY_KEYS } from "@/constants/api";
import { GetServicesResponse } from "@/types/Services";
import baseRequest from "@/utils/baseRequest";
import { useQuery } from "@tanstack/react-query";

/**
 *
 * Custom react hook that fetches a list of services using tanstack react query
 */

export default function useServices() {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_SERVICES],
    queryFn: getServices,
  });
}

export async function getServices() {
  const { data } = await baseRequest<GetServicesResponse>({
    method: "GET",
    url: API_ROUTES.GET_Services,
  });

  return data;
}
