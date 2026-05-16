export interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface Admission {
  id: string;
  patientName: string;
  dateOfAdmission: string;
  roomNumber: string;
  doctor: string;
  notes: string;
  status: 'active' | 'discharged' | 'pending';
}

export interface Charge {
  id: string;
  patientId: string;
  patientName: string;
  chargeType: string;
  amount: number;
  description: string;
  date: string;
  status: 'pending' | 'paid' | 'cancelled';
}

export interface Patient {
  id: string;
  fullName: string;
  dateOfBirth: string;
  contact: string;
  address: string;
  status: 'active' | 'archived';
}

export interface DashboardStats {
  totalAdmissions: number;
  pendingCharges: number;
  activeRecords: number;
  todaysActivity: number;
}
