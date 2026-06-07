import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

export const patientSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  middle_name: z.string().optional(),
  last_name: z.string().min(1, "Last name is required"),
  suffix: z.string().optional(),
  gender: z.enum(["Male", "Female", "Other"], {
    required_error: "Gender is required",
  }),
  date_of_birth: z.string().min(1, "Birth date is required"),
  civil_status: z.enum(["Single", "Married", "Widowed", "Divorced"], {
    required_error: "Civil status is required",
  }),
  mobile_number: z.string().min(1, "Mobile number is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  address: z.string().min(1, "Address is required"),
  emergency_contact_person: z.string().optional(),
  emergency_contact_relationship: z.string().optional(),
  emergency_contact_number: z.string().optional(),
});

export const admissionSchema = z.object({
  patient_id: z.string({
    required_error: "Patient is required",
  }),
  admission_date: z.string().min(1, "Admission date is required"),
  room: z.string().min(1, "Room is required"),
  bed: z.string().optional(),
  physician: z.string().min(1, "Physician is required"),
  department: z.string().min(1, "Department is required"),
  notes: z.string().optional(),
});

export const itemSchema = z.object({
  item_code: z.string().min(1, "Item code is required"),
  item_name: z.string().min(1, "Item name is required"),
  description: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  unit: z.string().min(1, "Unit is required"),
  cost_price: z.number().min(0, "Cost price must be positive"),
  selling_price: z.number().min(0, "Selling price must be positive"),
  status: z.enum(["Active", "Inactive"]).default("Active"),
});

export const chargeSchema = z.object({
  admission_id: z.number({
    required_error: "Admission is required",
  }),
  item_id: z.number({
    required_error: "Item is required",
  }),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  unit_price: z.number().min(0, "Unit price must be positive"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type PatientFormData = z.infer<typeof patientSchema>;
export type AdmissionFormData = z.infer<typeof admissionSchema>;
export type ItemFormData = z.infer<typeof itemSchema>;
export type ChargeFormData = z.infer<typeof chargeSchema>;
