import { apiClient } from '@/lib/axios';
import type { DashboardStats, ChartData, Admission } from '@/types';

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    const response = await apiClient.get<DashboardStats>('/dashboard/stats/');
    return response.data;
  },

  async getPatientRegistrations(period: 'daily' | 'weekly' | 'monthly'): Promise<ChartData[]> {
    const response = await apiClient.get<ChartData[]>('/dashboard/patient-registrations/', {
      params: { period },
    });
    return response.data;
  },

  async getAdmissionsTrend(period: 'daily' | 'weekly' | 'monthly'): Promise<ChartData[]> {
    const response = await apiClient.get<ChartData[]>('/dashboard/admissions-trend/', {
      params: { period },
    });
    return response.data;
  },

  async getRevenueTrend(period: 'daily' | 'weekly' | 'monthly'): Promise<ChartData[]> {
    const response = await apiClient.get<ChartData[]>('/dashboard/revenue-trend/', {
      params: { period },
    });
    return response.data;
  },

  async getGenderDistribution(): Promise<ChartData[]> {
    const response = await apiClient.get<ChartData[]>('/dashboard/gender-distribution/');
    return response.data;
  },

  async getRecentAdmissions(limit: number = 10): Promise<Admission[]> {
    const response = await apiClient.get<Admission[]>('/dashboard/recent-admissions/', {
      params: { limit },
    });
    return response.data;
  },
};
