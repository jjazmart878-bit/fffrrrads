import api from './api';

export const clickService = {
  async recordClick(productId: string, networkId: string) {
    const { data: res } = await api.post<{ success: boolean }>('/clicks', { productId, networkId });
    return res;
  },
};
