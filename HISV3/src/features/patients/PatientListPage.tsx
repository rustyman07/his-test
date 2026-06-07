import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  MoreVertical,
  Stethoscope,
  Hospital,
  Clock,
  FileText,
} from "lucide-react";

import { patientService } from "@/services/patient.service";
import { admissionService } from "@/services/admission.service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { AppDropdownMenu } from "@/components/ui/dropdown-menu";
import { useConfirm } from "@/contexts/confirm-context";

export function PatientListPage() {
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("all");
  const { confirm } = useConfirm();
  const {
    data: patients = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["patients"],
    queryFn: patientService.getPatients,
  });

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);

    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }

    return `${age} yo`;
  };

  const filteredPatients = patients.filter((p: any) => {
    const name = `${p.first_name} ${p.last_name}`.toLowerCase();

    const matchesSearch =
      !search ||
      p.pid?.toLowerCase().includes(search.toLowerCase()) ||
      name.includes(search.toLowerCase());

    const matchesGender =
      genderFilter === "all" ||
      p.gender?.toLowerCase() === genderFilter.toLowerCase();

    return matchesSearch && matchesGender;
  });

  const handleAdmission = (patient: any, type: "OPD" | "IPD") => {
    confirm({
      title: `${type} Admission`,
      message: `Are you sure you want to admit ${patient.first_name} ${patient.last_name}?`,
      confirmText: `Admit ${type}`,
      type: "warning",
      onConfirm: async () => {
        await admissionService.createAdmission({
          patregid: patient.pid,
          firstname: patient.first_name,
          lastname: patient.last_name,
          admission_type: type,
          admission_date: new Date().toISOString(),
        });
      },
    });
  };

  // ACTIONS
  const handleOPDAdmit = (p: any) => alert(`OPD for ${p.first_name}`);
  const handleIPDAdmit = (p: any) => alert(`IPD for ${p.first_name}`);
  const handleTimeline = (p: any) => alert(`Timeline ${p.first_name}`);
  const handleAuditLogs = (p: any) => alert(`Audit ${p.first_name}`);
  const handleDelete = (p: any) => alert(`Delete ${p.first_name}`);

  if (isLoading) return <div className="p-6">Loading patients...</div>;
  if (error)
    return <div className="p-6 text-red-600">Failed to load patients</div>;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Patients List</h1>
          <p className="text-sm text-gray-600">
            Showing {patients.length} patients
          </p>
        </div>

        <Button asChild>
          <Link to="/patients/new">
            <Plus className="w-4 h-4 mr-2" />
            Add Patient
          </Link>
        </Button>
      </div>

      {/* FILTERS */}
      <Card>
        <CardContent className="pt-6 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input
              className="pl-10"
              placeholder="Search patients..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <Select value={genderFilter} onValueChange={setGenderFilter}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* TABLE */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Address</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredPatients.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-6">
                    No patients found
                  </TableCell>
                </TableRow>
              ) : (
                filteredPatients.map((p: any) => (
                  <TableRow key={p.id}>
                    <TableCell className="text-blue-600 font-medium">
                      {p.pid}
                    </TableCell>

                    <TableCell>
                      {p.first_name} {p.last_name}
                    </TableCell>

                    <TableCell>
                      <Badge>{p.gender}</Badge>
                    </TableCell>

                    <TableCell>
                      {p.date_of_birth ? calculateAge(p.date_of_birth) : "-"}
                    </TableCell>

                    <TableCell>{p.mobile_number}</TableCell>
                    <TableCell>{p.address}</TableCell>

                    {/* ACTIONS */}
                    <TableCell className="text-right">
                      <AppDropdownMenu
                        trigger={
                          <button className="p-2 hover:bg-gray-100 rounded">
                            <MoreVertical className="w-5 h-5" />
                          </button>
                        }
                        items={[
                          {
                            label: "Patient Timeline",
                            icon: <Clock className="w-4 h-4" />,
                            onClick: () => handleTimeline(p),
                          },
                          {
                            label: "Edit Patient",
                            icon: <Edit className="w-4 h-4" />,
                            href: `/patients/${p.id}/edit`,
                          },
                          {
                            label: "Admit OPD",
                            icon: <Stethoscope className="w-4 h-4" />,
                            onClick: () => handleAdmission(p, "OPD"),
                          },
                          {
                            label: "Admit IPD",
                            icon: <Hospital className="w-4 h-4" />,
                            onClick: () => handleAdmission(p, "IPD"),
                          },
                          {
                            label: "Audit Logs",
                            icon: <FileText className="w-4 h-4" />,
                            onClick: () => handleAuditLogs(p),
                          },
                          {
                            label: "Delete",
                            icon: <Trash2 className="w-4 h-4" />,
                            variant: "danger",
                            onClick: () => handleDelete(p),
                          },
                        ]}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
