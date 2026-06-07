import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Save, X } from "lucide-react";
import { patientSchema, type PatientFormData } from "@/schemas";
import { patientService } from "@/services/patient.service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";

export function PatientFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<PatientFormData>({
    resolver: zodResolver(patientSchema),
  });

  const { data: patient } = useQuery({
    queryKey: ["patient", id],
    queryFn: () => patientService.getPatient(Number(id)),
    enabled: isEditMode,
  });

  useEffect(() => {
    if (patient) {
      Object.entries(patient).forEach(([key, value]) => {
        setValue(key as keyof PatientFormData, value);
      });
    }
  }, [patient, setValue]);

  const createMutation = useMutation({
    mutationFn: patientService.createPatient,
    onSuccess: () => {
      toast.success("Patient created successfully");
      navigate("/patients");
    },
    onError: () => {
      toast.error("Failed to create patient");
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: PatientFormData) =>
      patientService.updatePatient(Number(id), data),
    onSuccess: () => {
      toast.success("Patient updated successfully");
      navigate("/patients");
    },
    onError: () => {
      toast.error("Failed to update patient");
    },
  });

  const onSubmit = (data: PatientFormData) => {
    console.log("SUBMIT FIRED", data);
    if (isEditMode) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const gender = watch("gender");
  const civilStatus = watch("civil_status");

  console.log("FORM ERRORS:", errors);

  return (
    <div className="max-w-5xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditMode ? "Edit Patient" : "New Patient Registration"}
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Complete all required fields to {isEditMode ? "update" : "generate"} a
          new Patient ID (PID)
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-sm">👤</span>
              </div>
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditMode && (
              <div>
                <Label>Patient ID (PID)</Label>
                <Input
                  value={patient?.pid || ""}
                  disabled
                  className="bg-gray-50"
                />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="lg:col-span-2">
                <Label htmlFor="first_name">First Name *</Label>
                <Input
                  id="first_name"
                  {...register("first_name")}
                  placeholder="e.g. John"
                />
                {errors.first_name && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.first_name.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="middle_name">Middle Name</Label>
                <Input id="middle_name" {...register("middle_name")} />
              </div>

              <div className="lg:col-span-2">
                <Label htmlFor="last_name">Last Name *</Label>
                <Input
                  id="last_name"
                  {...register("last_name")}
                  placeholder="e.g. Smith"
                />
                {errors.last_name && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.last_name.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="suffix">Suffix</Label>
                <Select
                  value={watch("suffix") || ""}
                  onValueChange={(value) => setValue("suffix", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Jr.">Jr.</SelectItem>
                    <SelectItem value="Sr.">Sr.</SelectItem>
                    <SelectItem value="II">II</SelectItem>
                    <SelectItem value="III">III</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="gender">Gender *</Label>
                <Select
                  value={gender}
                  onValueChange={(value) => setValue("gender", value as any)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {errors.gender && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.gender.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="date_of_birth">Birth Date *</Label>
                <Input
                  id="date_of_birth"
                  type="date"
                  {...register("date_of_birth")}
                  placeholder="mm/dd/yyyy"
                />
                {errors.date_of_birth && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.date_of_birth.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="civil_status">Civil Status *</Label>
                <Select
                  value={civilStatus}
                  onValueChange={(value) =>
                    setValue("civil_status", value as any)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Single">Single</SelectItem>
                    <SelectItem value="Married">Married</SelectItem>
                    <SelectItem value="Widowed">Widowed</SelectItem>
                    <SelectItem value="Divorced">Divorced</SelectItem>
                  </SelectContent>
                </Select>
                {errors.civil_status && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.civil_status.message}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-sm">📞</span>
              </div>
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="mobile_number">Mobile Number *</Label>
                <Input
                  id="mobile_number"
                  {...register("mobile_number")}
                  placeholder="+63 300 000 0000"
                />
                {errors.mobile_number && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.mobile_number.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="email@example.com"
                />
                {errors.email && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="address">Address *</Label>
              <Textarea
                id="address"
                {...register("address")}
                placeholder="Street / House No."
                rows={3}
              />
              {errors.address && (
                <p className="text-sm text-red-600 mt-1">
                  {errors.address.message}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <span className="text-red-600 text-sm">🚨</span>
              </div>
              Emergency Contact
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="emergency_contact_person">Contact Person</Label>
                <Input
                  id="emergency_contact_person"
                  {...register("emergency_contact_person")}
                  placeholder="Full name"
                />
              </div>

              <div>
                <Label htmlFor="emergency_contact_relationship">
                  Relationship
                </Label>
                <Input
                  id="emergency_contact_relationship"
                  {...register("emergency_contact_relationship")}
                  placeholder="e.g. Spouse, Parent"
                />
              </div>

              <div>
                <Label htmlFor="emergency_contact_number">Contact Number</Label>
                <Input
                  id="emergency_contact_number"
                  {...register("emergency_contact_number")}
                  placeholder="Phone number"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/patients")}
          >
            <X className="w-4 h-4 mr-2" />
            Cancel Registration
          </Button>

          <div className="text-xs text-gray-500">
            All data is encrypted and HIPAA compliant
          </div>

          <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
            <Save className="w-4 h-4 mr-2" />
            {isEditMode ? "Update" : "Save Patient Record"}
          </Button>
        </div>
      </form>
    </div>
  );
}
