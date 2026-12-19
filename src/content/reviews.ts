/**
 * Genuine, verifiable customer reviews only. The homepage section stays hidden
 * while this list is empty. Copy text exactly as the customer wrote it.
 */
export type Review = {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** ISO date the review was left. */
  date: string;
  source: "Google" | "Facebook";
  /** Service slug and city, if the customer mentioned them. */
  service?: string;
  city?: string;
};

export const reviews: Review[] = [];
