export class Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  size?: string[];
  color?: string[];
  material?: string;
  length?: string;
  sleeveLength?: string;
  details?: string[];
  style?: string;
  onSale?: boolean;
  salePrice?: number;
}