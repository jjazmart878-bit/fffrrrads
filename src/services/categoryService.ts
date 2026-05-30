import api from './api';
import type { Category } from '@/types';

export const categoryService = {
  async getCategories() {
    const { data: res } = await api.get<{ success: boolean; data: Category[] }>('/categories');
    return res.data;
  },

  async getCategory(slug: string) {
    const { data: res } = await api.get<{ success: boolean; data: Category }>(`/categories/${slug}`);
    return res.data;
  },
};
