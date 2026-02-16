export interface Request {
  fullname: string;
  email: string;
  phone: string;
  location: "Stockholm" | "Malmo" | "Norkopping";
}

export type Requests = Request[];
