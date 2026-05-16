import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';
import { Skeleton } from '../../components/ui/skeleton';
import { Plus, Search, Edit, Eye, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Admission } from '../../types';
import { formatDate } from '../../lib/utils';

const admissionSchema = z.object({
  patientName: z.string().min(2, 'Patient name is required'),
  dateOfAdmission: z.string().min(1, 'Date is required'),
  roomNumber: z.string().min(1, 'Room number is required'),
  doctor: z.string().min(2, 'Doctor name is required'),
  notes: z.string().optional(),
});

type AdmissionFormData = z.infer<typeof admissionSchema>;

const mockAdmissions: Admission[] = [
  {
    id: '1',
    patientName: 'Sarah Johnson',
    dateOfAdmission: '2026-05-15',
    roomNumber: 'A-201',
    doctor: 'Dr. Michael Smith',
    notes: 'Regular checkup',
    status: 'active',
  },
  {
    id: '2',
    patientName: 'Michael Chen',
    dateOfAdmission: '2026-05-14',
    roomNumber: 'B-105',
    doctor: 'Dr. Emily Brown',
    notes: 'Surgical procedure scheduled',
    status: 'active',
  },
  {
    id: '3',
    patientName: 'Emma Wilson',
    dateOfAdmission: '2026-05-12',
    roomNumber: 'C-302',
    doctor: 'Dr. James Wilson',
    notes: 'Recovery in progress',
    status: 'discharged',
  },
  {
    id: '4',
    patientName: 'James Brown',
    dateOfAdmission: '2026-05-16',
    roomNumber: 'A-105',
    doctor: 'Dr. Sarah Davis',
    notes: 'Observation',
    status: 'pending',
  },
];

export function AdmissionPage() {
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AdmissionFormData>({
    resolver: zodResolver(admissionSchema),
  });

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setAdmissions(mockAdmissions);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const onSubmit = async (data: AdmissionFormData) => {
    setIsSubmitting(true);
    
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      const newAdmission: Admission = {
        id: String(admissions.length + 1),
        ...data,
        notes: data.notes || '',
        status: 'pending',
      };

      setAdmissions([newAdmission, ...admissions]);
      toast.success('Admission added successfully!');
      setIsDialogOpen(false);
      reset();
    } catch (error) {
      toast.error('Failed to add admission');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredAdmissions = admissions.filter((admission) => {
    const matchesSearch = admission.patientName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || admission.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: Admission['status']) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive'> = {
      active: 'default',
      pending: 'secondary',
      discharged: 'outline' as any,
    };
    return <Badge variant={variants[status] || 'default'}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admissions</h1>
          <p className="text-slate-600 mt-1">
            Manage patient admissions and records
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Admission
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Admission</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="patientName">Patient Name *</Label>
                  <Input
                    id="patientName"
                    {...register('patientName')}
                    disabled={isSubmitting}
                  />
                  {errors.patientName && (
                    <p className="text-sm text-red-600">{errors.patientName.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfAdmission">Date of Admission *</Label>
                  <Input
                    id="dateOfAdmission"
                    type="date"
                    {...register('dateOfAdmission')}
                    disabled={isSubmitting}
                  />
                  {errors.dateOfAdmission && (
                    <p className="text-sm text-red-600">{errors.dateOfAdmission.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="roomNumber">Room Number *</Label>
                  <Input
                    id="roomNumber"
                    {...register('roomNumber')}
                    placeholder="e.g., A-201"
                    disabled={isSubmitting}
                  />
                  {errors.roomNumber && (
                    <p className="text-sm text-red-600">{errors.roomNumber.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="doctor">Doctor *</Label>
                  <Input
                    id="doctor"
                    {...register('doctor')}
                    placeholder="Dr. John Smith"
                    disabled={isSubmitting}
                  />
                  {errors.doctor && (
                    <p className="text-sm text-red-600">{errors.doctor.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  {...register('notes')}
                  placeholder="Additional notes..."
                  rows={3}
                  disabled={isSubmitting}
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    'Add Admission'
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <CardTitle>All Admissions</CardTitle>
            <div className="flex gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search patients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="discharged">Discharged</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : filteredAdmissions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-600">No admissions found</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAdmissions.map((admission) => (
                  <TableRow key={admission.id}>
                    <TableCell className="font-medium">#{admission.id}</TableCell>
                    <TableCell>{admission.patientName}</TableCell>
                    <TableCell>{formatDate(admission.dateOfAdmission)}</TableCell>
                    <TableCell>{admission.roomNumber}</TableCell>
                    <TableCell>{admission.doctor}</TableCell>
                    <TableCell>{getStatusBadge(admission.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
