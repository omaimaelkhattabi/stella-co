"use client";

import { API_ROUTES, QUERY_KEYS } from "@/constants/api";
import { GetProductsResponse } from "@/types/Products";
import baseRequest from "@/utils/baseRequest";
import { useQuery } from "@tanstack/react-query";

type GetProductsParams = {
  isFeatured?: boolean;
  category?: string;
};

/**
 * Custom react hook that fetches a list of products using tanstack-react-query
 */
export default function useProducts({ isFeatured = false, category = "" }: GetProductsParams = {}) {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_PRODUCTS, { isFeatured, category }],
    queryFn: () => getProducts({ isFeatured, category }),
  });
}

export async function getProducts({ isFeatured, category }: GetProductsParams) {
  const params: Partial<Record<ParamsKeys, string>> = {};

  if (isFeatured) {
    params.featured = String(isFeatured);
  }

  if (category) {
    params.category = category;
  }

  const { data } = await baseRequest<GetProductsResponse>({
    method: "GET",
    url: API_ROUTES.GET_PRODUCTS,
    params,
  });

  return data;
}

type ParamsKeys = "featured" | "category";
