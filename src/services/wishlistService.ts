import api from './api';
import type { WishlistItem } from '@/types';

export const wishlistService = {
  async getWishlist() {
    const { data: res } = await api.get<{ success: boolean; data: WishlistItem[] }>('/wishlist');
    return res.data;
  },

  async addToWishlist(productId: string) {
    const { data: res } = await api.post<{ success: boolean; data: WishlistItem }>('/wishlist', { productId });
    return res.data;
  },

  async removeFromWishlist(productId: string) {
    await api.delete(`/wishlist/${productId}`);
  },
};
