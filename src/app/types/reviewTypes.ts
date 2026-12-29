export interface Review {
  id: string;
  productId: string;
  name: string;
  rating: number; // 1 to 5
  title: string;
  text: string;
  photo?: string; // Path inside /public
  date: string; // ISO date
}
