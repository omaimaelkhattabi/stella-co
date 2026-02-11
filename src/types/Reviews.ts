export interface Review {
  id: string;
  name: string;
  review: string;
}

/**
 * This type represents the results we get from `GET /api/reviews`
 */
export type GetReviewsResponse = Review[];
