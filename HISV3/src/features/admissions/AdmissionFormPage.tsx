import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Save, X, Search } from "lucide-react";
import { admissionSchema, type AdmissionFormData } from "@/schemas";
import { admissionService } from "@/services/admission.service";
import { patientService } from "@/services/patient.service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export function AdmissionFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;
  const [patientSearch, setPatientSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<any>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<AdmissionFormData>({
    resolver: zodResolver(admissionSchema),
  });

  const { data: admission } = useQuery({
    queryKey: ["admission", id],
    queryFn: () => admissionService.getAdmission(Number(id)),
    enabled: isEditMode,
  });

  useEffect(() => {
    if (admission) {
      setSelectedPatient({
        pid: admission.patregid,
        first_name: admission.firstname,
        last_name: admission.lastname,
        gender: admission.gender,
        birth_date: admission.birth_date,
      });

      setValue("patient_id", admission.patregid);
      setValue("admission_date", admission.admission_date);
      setValue("room", admission.room);
      setValue("bed", admission.bed || "");
      setValue("physician", admission.physician);
      setValue("department", admission.department);
      setValue("notes", admission.notes || "");
    }
  }, [admission, setValue]);
  const searchPatients = async () => {
    if (!patientSearch) return;
    try {
      const patients = await patientService.searchPatients(patientSearch);
      if (patients.length > 0) {
        setSelectedPatient(patients[0]);
        setValue("patient_id", patients[0].id);
      } else {
        toast.error("Patient not found");
      }
    } catch (error) {
      toast.error("Error searching for patient");
    }
  };

  const createMutation = useMutation({
    mutationFn: admissionService.createAdmission,
    onSuccess: () => {
      toast.success("Admission created successfully");
      navigate("/admissions");
    },
    onError: () => {
      toast.error("Failed to create admission");
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: AdmissionFormData) =>
      admissionService.updateAdmission(Number(id), data),
    onSuccess: () => {
      toast.success("Admission updated successfully");
      navigate("/admissions");
    },
    onError: () => {
      toast.error("Failed to update admission");
    },
  });

  const onSubmit = (data: AdmissionFormData) => {
    if (isEditMode) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  return (
    <div className="max-w-5xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditMode ? "Edit Admission" : "New Admission"}
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          {isEditMode
            ? "Update admission details"
            : "Register a new patient admission"}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Patient Lookup */}
        {!isEditMode && (
          <Card>
            <CardHeader>
              <CardTitle>Patient Lookup</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Search by PID or Patient Name"
                  value={patientSearch}
                  onChange={(e) => setPatientSearch(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && (e.preventDefault(), searchPatients())
                  }
                />
                <Button type="button" onClick={searchPatients}>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>

              {selectedPatient && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">PID:</span>{" "}
                      <span className="font-medium">{selectedPatient.pid}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Name:</span>{" "}
                      <span className="font-medium">
                        {selectedPatient.first_name} {selectedPatient.last_name}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Gender:</span>{" "}
                      <span className="font-medium">
                        {selectedPatient.gender}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Birth Date:</span>{" "}
                      <span className="font-medium">
                        {selectedPatient.birth_date}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Patient Information (Read-only for edit mode) */}
        {isEditMode && selectedPatient && (
          <Card>
            <CardHeader>
              <CardTitle>Patient Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">PID:</span>{" "}
                  <span className="font-medium">{selectedPatient.pid}</span>
                </div>
                <div>
                  <span className="text-gray-600">Name:</span>{" "}
                  <span className="font-medium">
                    {selectedPatient.first_name} {selectedPatient.last_name}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Gender:</span>{" "}
                  <span className="font-medium">{selectedPatient.gender}</span>
                </div>
                <div>
                  <span className="text-gray-600">Birth Date:</span>{" "}
                  <span className="font-medium">
                    {selectedPatient.birth_date}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Admission Details */}
        <Card>
          <CardHeader>
            <CardTitle>Admission Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditMode && (
              <div>
                <Label>Admission Number</Label>
                <Input
                  value={admission?.admission_number || ""}
                  disabled
                  className="bg-gray-50"
                />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="admission_date">Admission Date *</Label>
                <Input
                  id="admission_date"
                  type="date"
                  {...register("admission_date")}
                />
                {errors.admission_date && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.admission_date.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="room">Room *</Label>
                <Input
                  id="room"
                  {...register("room")}
                  placeholder="e.g. 201-A"
                />
                {errors.room && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.room.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="bed">Bed</Label>
                <Input id="bed" {...register("bed")} placeholder="e.g. Bed 1" />
              </div>

              <div>
                <Label htmlFor="physician">Physician *</Label>
                <Input
                  id="physician"
                  {...register("physician")}
                  placeholder="e.g. Dr. John Smith"
                />
                {errors.physician && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.physician.message}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="department">Department *</Label>
                <Input
                  id="department"
                  {...register("department")}
                  placeholder="e.g. Cardiology"
                />
                {errors.department && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.department.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Admission Notes</Label>
              <Textarea
                id="notes"
                {...register("notes")}
                placeholder="Enter any relevant notes about the admission..."
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admissions")}
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>

          <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
            <Save className="w-4 h-4 mr-2" />
            {isEditMode ? "Update Admission" : "Save Admission"}
          </Button>
        </div>
      </form>
    </div>
  );
}
