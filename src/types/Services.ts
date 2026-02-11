export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

/**
 * This type represents the results we get from `GET /api/services`
 */
export type GetServicesResponse = Service[];
