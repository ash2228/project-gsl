
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  description?: string;
  createdAt: number;
}

export type ViewType = 'grid' | 'list';

export interface ProductFormData {
  name: string;
  price: string;
  category: string;
  stock: string;
  description: string;
}

export interface FormErrors {
  name?: string;
  price?: string;
  category?: string;
  stock?: string;
}
