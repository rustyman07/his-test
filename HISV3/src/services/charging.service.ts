import { apiClient } from '@/lib/axios';
import type { Charge, PaginatedResponse } from '@/types';
import type { ChargeFormData } from '@/schemas';

export const chargingService = {
  async getCharges(admissionId: number): Promise<Charge[]> {
    const response = await apiClient.get<Charge[]>(`/charges/`, {
      params: { admission: admissionId },
    });
    return response.data;
  },

  async getCharge(id: number): Promise<Charge> {
    const response = await apiClient.get<Charge>(`/charges/${id}/`);
    return response.data;
  },

  async createCharge(data: ChargeFormData): Promise<Charge> {
    const response = await apiClient.post<Charge>('/charges/', data);
    return response.data;
  },

  async updateCharge(id: number, data: Partial<ChargeFormData>): Promise<Charge> {
    const response = await apiClient.patch<Charge>(`/charges/${id}/`, data);
    return response.data;
  },

  async deleteCharge(id: number): Promise<void> {
    await apiClient.delete(`/charges/${id}/`);
  },

  async getBillingSummary(admissionId: number): Promise<{
    gross_amount: number;
    discounts: number;
    net_amount: number;
  }> {
    const response = await apiClient.get(`/admissions/${admissionId}/billing-summary/`);
    return response.data;
  },
};
