"use client";

import { API_ROUTES, QUERY_KEYS } from "@/constants/api";
import baseRequest from "@/utils/baseRequest";
import { useQuery } from "@tanstack/react-query";

/**
 * Custom react hook that fetches a list of products using tanstack-react-query
 */
export default function useProducts() {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_PRODUCTS],
    queryFn: getProducts,
  });
}

export async function getProducts() {
  const { data } = await baseRequest({
    method: "GET",
    url: API_ROUTES.GET_PRODUCTS,
  });

  return data;
}
