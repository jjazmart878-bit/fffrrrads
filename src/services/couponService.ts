import api from './api';
import type { Coupon, PaginatedResponse } from '@/types';

export const couponService = {
  async getCoupons(params?: { page?: number; limit?: number; category?: string }) {
    const { data } = await api.get<PaginatedResponse<Coupon>>('/coupons', { params });
    return data;
  },

  async getCouponByCode(code: string) {
    const { data: res } = await api.get<{ success: boolean; data: Coupon }>(`/coupons/${code}`);
    return res.data;
  },
};
