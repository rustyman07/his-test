import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { Search, Plus, Eye, Edit, UserCheck } from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export function AdmissionListPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // ✅ REAL DATA FROM DATABASE
  const { data, isLoading, error } = useQuery({
    queryKey: ["admissions", statusFilter],
    queryFn: () =>
      admissionService.getAdmissions({
        status: statusFilter === "all" ? undefined : statusFilter,
      }),
  });

  // backend pagination safe fallback
  const admissions = data ?? [];

  // 🔍 SEARCH FILTER (client-side)
  const filteredAdmissions = admissions.filter((admission: any) => {
    const fullName =
      `${admission.firstname} ${admission.lastname}`.toLowerCase();

    const matchesSearch =
      !search ||
      admission.patregid?.toLowerCase().includes(search.toLowerCase()) ||
      fullName.includes(search.toLowerCase()) ||
      admission.admission_number?.toLowerCase().includes(search.toLowerCase());

    return matchesSearch;
  });

  if (isLoading) return <div className="p-6">Loading admissions...</div>;
  if (error)
    return <div className="p-6 text-red-600">Failed to load admissions</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admissions</h1>
          <p className="text-sm text-gray-600 mt-1">
            Manage patient admissions and discharges
          </p>
        </div>

        <Button asChild className="bg-blue-600 hover:bg-blue-700">
          <Link to="/admissions/new">
            <Plus className="w-4 h-4 mr-2" />
            New Admission
          </Link>
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={statusFilter} onValueChange={setStatusFilter}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="discharged">Discharged</TabsTrigger>
        </TabsList>

        <TabsContent value={statusFilter} className="space-y-4">
          {/* Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by PID or patient name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>PID</TableHead>
                      <TableHead>PATIENT</TableHead>
                      <TableHead>ADMISSION DATE</TableHead>
                      <TableHead>TYPE</TableHead>
                      <TableHead>STATUS</TableHead>
                      <TableHead className="text-right">ACTIONS</TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {filteredAdmissions.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={6}
                          className="text-center py-6 text-gray-500"
                        >
                          No admissions found
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredAdmissions.map((admission: any) => (
                        <TableRow key={admission.id}>
                          {/* PID */}
                          <TableCell className="text-blue-600 font-medium">
                            {admission.patregid}
                          </TableCell>

                          {/* PATIENT NAME */}
                          <TableCell>
                            <div className="font-medium">
                              {admission.firstname} {admission.lastname}
                            </div>
                          </TableCell>

                          {/* DATE */}
                          <TableCell>
                            {format(
                              new Date(admission.admission_date),
                              "MMM dd, yyyy",
                            )}
                          </TableCell>

                          {/* TYPE */}
                          <TableCell>
                            <Badge>{admission.admission_type || "OPD"}</Badge>
                          </TableCell>

                          {/* STATUS */}
                          <TableCell>
                            <Badge
                              className={
                                admission.cancelled
                                  ? "bg-gray-100 text-gray-700"
                                  : "bg-green-100 text-green-700"
                              }
                            >
                              {admission.cancelled ? "Cancelled" : "Active"}
                            </Badge>
                          </TableCell>

                          {/* ACTIONS */}
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="icon">
                                <Eye className="w-4 h-4" />
                              </Button>

                              <Button variant="ghost" size="icon" asChild>
                                <Link to={`/admissions/${admission.id}/edit`}>
                                  <Edit className="w-4 h-4" />
                                </Link>
                              </Button>

                              {!admission.cancelled && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="text-green-600"
                                >
                                  <UserCheck className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
