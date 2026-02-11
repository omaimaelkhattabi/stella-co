"use client";

import { API_ROUTES, QUERY_KEYS } from "@/constants/api";
import { GetProductsResponse } from "@/types/Products";
import baseRequest from "@/utils/baseRequest";
import { useQuery } from "@tanstack/react-query";

type GetProductsParams = {
  isFeatured?: boolean;
};

/**
 * Custom react hook that fetches a list of products using tanstack-react-query
 */
export default function useProducts({ isFeatured = false }: GetProductsParams = {}) {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_PRODUCTS, isFeatured],
    queryFn: () => getProducts({ isFeatured }),
  });
}

export async function getProducts({ isFeatured = false }: GetProductsParams) {
  const params: Partial<Record<ParamsKeys, string>> = {};

  if (isFeatured) {
    params.featured = String(isFeatured);
  }

  const { data } = await baseRequest<GetProductsResponse>({
    method: "GET",
    url: API_ROUTES.GET_PRODUCTS,
    params,
  });

  return data;
}

type ParamsKeys = "featured";
