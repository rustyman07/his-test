import { apiClient } from '@/lib/axios';
import type { Admission, PaginatedResponse } from '@/types';
import type { AdmissionFormData } from '@/schemas';

export const admissionService = {
  async getAdmissions(params?: {
    page?: number;
    status?: string;
    patient?: string;
  }): Promise<PaginatedResponse<Admission>> {
    const response = await apiClient.get<PaginatedResponse<Admission>>('/admissions/', { params });
    return response.data;
  },

  async getAdmission(id: number): Promise<Admission> {
    const response = await apiClient.get<Admission>(`/admissions/${id}/`);
    return response.data;
  },

  async createAdmission(data: AdmissionFormData): Promise<Admission> {
    const response = await apiClient.post<Admission>('/admissions/', data);
    return response.data;
  },

  async updateAdmission(id: number, data: Partial<AdmissionFormData>): Promise<Admission> {
    const response = await apiClient.patch<Admission>(`/admissions/${id}/`, data);
    return response.data;
  },

  async dischargeAdmission(id: number, discharge_date: string): Promise<Admission> {
    const response = await apiClient.post<Admission>(`/admissions/${id}/discharge/`, {
      discharge_date,
    });
    return response.data;
  },

  async deleteAdmission(id: number): Promise<void> {
    await apiClient.delete(`/admissions/${id}/`);
  },
};
