import api from './api';
import type { Product, PaginatedResponse, ProductQueryParams } from '@/types';

export const productService = {
  async getProducts(params?: ProductQueryParams) {
    const { data } = await api.get<PaginatedResponse<Product>>('/products', { params });
    return data;
  },

  async getProduct(id: string) {
    const { data: res } = await api.get<{ success: boolean; data: Product }>(`/products/${id}`);
    return res.data;
  },

  async getFeaturedProducts(limit = 8) {
    const { data: res } = await api.get<{ success: boolean; data: Product[] }>('/products/featured', {
      params: { limit },
    });
    return res.data;
  },

  async getTrendingProducts(limit = 8) {
    const { data: res } = await api.get<{ success: boolean; data: Product[] }>('/products/trending', {
      params: { limit },
    });
    return res.data;
  },

  async getDeals(limit = 8) {
    const { data: res } = await api.get<{ success: boolean; data: Product[] }>('/products/deals', {
      params: { limit },
    });
    return res.data;
  },

  async getPriceDrops(limit = 8) {
    const { data: res } = await api.get<{ success: boolean; data: Product[] }>('/products/price-drops', {
      params: { limit },
    });
    return res.data;
  },

  async searchProducts(query: string) {
    const { data } = await api.get<PaginatedResponse<Product>>('/products/search', {
      params: { q: query },
    });
    return data;
  },
};
