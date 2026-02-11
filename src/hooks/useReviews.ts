import { useQuery } from "@tanstack/react-query";
import baseRequest from "@/utils/baseRequest";
import { API_ROUTES, QUERY_KEYS } from "@/constants/api";
import { GetReviewsResponse } from "@/types/Reviews";

/**
 *
 * Custom react hook that fetches a list of reviews using tanstack react query
 */

export default function useReviews() {
  return useQuery({
    queryKey: [QUERY_KEYS.GET_REVIEWS],
    queryFn: getReviews,
  });
}

export async function getReviews() {
  const { data } = await baseRequest<GetReviewsResponse>({
    method: "GET",
    url: API_ROUTES.GET_REVIEWS,
  });

  return data;
}
