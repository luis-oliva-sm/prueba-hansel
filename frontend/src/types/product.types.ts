export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductData {
  name: string;
  price: number;
  stock: number;
}

export interface UpdateProductData {
  name?: string;
  price?: number;
  stock?: number;
}
