import { apiClient } from "@/lib/axios";
import type { Patient, PaginatedResponse } from "@/types";
import type { PatientFormData } from "@/schemas";

export const patientService = {
  async getPatients(params?: {
    page?: number;
    search?: string;
    gender?: string;
    date_from?: string;
    date_to?: string;
  }): Promise<PaginatedResponse<Patient>> {
    const response = await apiClient.get<PaginatedResponse<Patient>>(
      "/patients/",
      { params },
    );
    return response.data;
  },

  async getPatient(id: number): Promise<Patient> {
    const response = await apiClient.get<Patient>(`/patients/${id}/`);
    return response.data;
  },

  async createPatient(data: PatientFormData): Promise<Patient> {
    const response = await apiClient.post<Patient>("/patients/", data);
    return response.data;
  },

  async updatePatient(
    id: number,
    data: Partial<PatientFormData>,
  ): Promise<Patient> {
    const response = await apiClient.patch<Patient>(`/patients/${id}/`, data);
    return response.data;
  },

  async deletePatient(id: number): Promise<void> {
    await apiClient.delete(`/patients/${id}/`);
  },

  async searchPatients(query: string): Promise<Patient[]> {
    const response = await apiClient.get<Patient[]>(`/patients/search/`, {
      params: { q: query },
    });
    return response.data;
  },
};
