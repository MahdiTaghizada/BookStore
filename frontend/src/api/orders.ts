import api from './client';
import type {
  OrderDto,
  CreateOrderDto,
  UpdateOrderDto,
  OrderStatusDto,
  PagedResult,
} from '../types';

export const ordersApi = {
  // Public
  createOrder: (dto: CreateOrderDto) => api.post<OrderDto>('/orders', dto),

  // Admin
  getOrders: (page = 1, pageSize = 50, statusId?: number) =>
    api.get<PagedResult<OrderDto>>('/admin/orders', {
      params: { page, pageSize, statusId },
    }),

  getOrder: (id: number) => api.get<OrderDto>(`/admin/orders/${id}`),

  updateOrder: (id: number, dto: UpdateOrderDto) =>
    api.put<OrderDto>(`/admin/orders/${id}`, dto),

  getStatuses: () => api.get<OrderStatusDto[]>('/admin/orders/statuses'),
};
