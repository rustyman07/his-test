import { apiClient } from '@/lib/axios';
import type { Item, PaginatedResponse } from '@/types';
import type { ItemFormData } from '@/schemas';

export const itemService = {
  async getItems(params?: {
    page?: number;
    search?: string;
    category?: string;
    status?: string;
  }): Promise<PaginatedResponse<Item>> {
    const response = await apiClient.get<PaginatedResponse<Item>>('/items/', { params });
    return response.data;
  },

  async getItem(id: number): Promise<Item> {
    const response = await apiClient.get<Item>(`/items/${id}/`);
    return response.data;
  },

  async createItem(data: ItemFormData): Promise<Item> {
    const response = await apiClient.post<Item>('/items/', data);
    return response.data;
  },

  async updateItem(id: number, data: Partial<ItemFormData>): Promise<Item> {
    const response = await apiClient.patch<Item>(`/items/${id}/`, data);
    return response.data;
  },

  async deleteItem(id: number): Promise<void> {
    await apiClient.delete(`/items/${id}/`);
  },

  async searchItems(query: string): Promise<Item[]> {
    const response = await apiClient.get<Item[]>(`/items/search/`, {
      params: { q: query },
    });
    return response.data;
  },
};
