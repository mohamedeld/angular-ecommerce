export interface Category {
  id?: string;
  name: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  imageUrl: string | null;
  slug: string | null;
  createdAt: Date;
  updatedAt: Date | null;
  isActive: boolean;
  parentId: string | null;
  productsCount: number;
}

export type CreateCategory = Omit<Category, 'id'>;

export type UpdateCategory = Omit<Category, 'createdAt'>;
