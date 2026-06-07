export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role?: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface Patient {
  id: number;
  pid: string;
  first_name: string;
  middle_name?: string;
  last_name: string;
  suffix?: string;
  gender: "Male" | "Female" | "Other";
  date_of_birth: string;
  civil_status: "Single" | "Married" | "Widowed" | "Divorced";
  mobile_number: string;
  email?: string;
  address: string;
  emergency_contact_person?: string;
  emergency_contact_relationship?: string;
  emergency_contact_number?: string;
  created_at: string;
  updated_at: string;
}

export interface Admission {
  id: number;
  admission_number: string;
  patient: Patient;
  admission_date: string;
  discharge_date?: string;
  room: string;
  bed?: string;
  physician: string;
  department: string;
  status: "Active" | "Discharged";
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Item {
  id: number;
  item_code: string;
  item_name: string;
  description?: string;
  category: string;
  unit: string;
  cost_price: number;
  selling_price: number;
  status: "Active" | "Inactive";
  created_at: string;
  updated_at: string;
}

export interface Charge {
  id: number;
  admission: number;
  item: Item;
  charge_date: string;
  quantity: number;
  unit_price: number;
  amount: number;
  created_at: string;
  updated_at: string;
}

export interface DashboardStats {
  total_patients: number;
  todays_admissions: number;
  active_admissions: number;
  total_charges: number;
}

export interface ChartData {
  name: string;
  value: number;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
