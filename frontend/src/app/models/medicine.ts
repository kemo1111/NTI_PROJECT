export interface Medicine {
  _id?: string;
  name: string;
  description: string;
  stockQuantity: number;
  price: number;
  type: string;
  active?: boolean;
}