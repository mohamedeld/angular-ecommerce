export interface Product {
  id: string;
  name: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  imageUrl: string | null;
  tags: string[];
  createdAt: Date;
  updatedAt: Date | null;
  isActive: boolean;
  categoryId: string | null;
  price: number;
  isSale: boolean;
  salePrice: number;
}

export type CreateProduct = Omit<Product, 'id'>;

export type UpdateProduct = Omit<Product, 'createdAt'>;
