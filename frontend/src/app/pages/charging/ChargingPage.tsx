import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../../components/ui/card';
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
import { Plus, Search, Download, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Charge } from '../../types';
import { formatDate, formatCurrency } from '../../lib/utils';

const chargeSchema = z.object({
  patientId: z.string().min(1, 'Patient is required'),
  chargeType: z.string().min(1, 'Charge type is required'),
  amount: z.string().min(1, 'Amount is required'),
  description: z.string().min(1, 'Description is required'),
  date: z.string().min(1, 'Date is required'),
});

type ChargeFormData = z.infer<typeof chargeSchema>;

const mockCharges: Charge[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'Sarah Johnson',
    chargeType: 'Consultation',
    amount: 150,
    description: 'Initial consultation',
    date: '2026-05-15',
    status: 'paid',
  },
  {
    id: '2',
    patientId: '2',
    patientName: 'Michael Chen',
    chargeType: 'Surgery',
    amount: 2500,
    description: 'Surgical procedure',
    date: '2026-05-14',
    status: 'pending',
  },
  {
    id: '3',
    patientId: '3',
    patientName: 'Emma Wilson',
    chargeType: 'Lab Test',
    amount: 85,
    description: 'Blood work',
    date: '2026-05-13',
    status: 'paid',
  },
  {
    id: '4',
    patientId: '4',
    patientName: 'James Brown',
    chargeType: 'Medication',
    amount: 120,
    description: 'Prescription medication',
    date: '2026-05-16',
    status: 'pending',
  },
];

const mockPatients = [
  { id: '1', name: 'Sarah Johnson' },
  { id: '2', name: 'Michael Chen' },
  { id: '3', name: 'Emma Wilson' },
  { id: '4', name: 'James Brown' },
];

export function ChargingPage() {
  const [charges, setCharges] = useState<Charge[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ChargeFormData>({
    resolver: zodResolver(chargeSchema),
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setCharges(mockCharges);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const onSubmit = async (data: ChargeFormData) => {
    setIsSubmitting(true);
    
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      const patient = mockPatients.find((p) => p.id === data.patientId);
      const newCharge: Charge = {
        id: String(charges.length + 1),
        patientId: data.patientId,
        patientName: patient?.name || '',
        chargeType: data.chargeType,
        amount: parseFloat(data.amount),
        description: data.description,
        date: data.date,
        status: 'pending',
      };

      setCharges([newCharge, ...charges]);
      toast.success('Charge added successfully!');
      setIsDialogOpen(false);
      reset();
    } catch (error) {
      toast.error('Failed to add charge');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredCharges = charges.filter((charge) => {
    const matchesSearch = charge.patientName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || charge.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalAmount = filteredCharges.reduce((sum, charge) => sum + charge.amount, 0);
  const pendingAmount = filteredCharges
    .filter((c) => c.status === 'pending')
    .reduce((sum, charge) => sum + charge.amount, 0);

  const getStatusBadge = (status: Charge['status']) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive'> = {
      paid: 'default',
      pending: 'secondary',
      cancelled: 'destructive',
    };
    return <Badge variant={variants[status] || 'default'}>{status}</Badge>;
  };

  const handleExport = () => {
    toast.success('Export functionality would download CSV here');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Charging</h1>
          <p className="text-slate-600 mt-1">
            Manage patient charges and billing
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Charge
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Charge</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="patientId">Patient *</Label>
                  <Select onValueChange={(value) => setValue('patientId', value)}>
                    <SelectTrigger id="patientId">
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockPatients.map((patient) => (
                        <SelectItem key={patient.id} value={patient.id}>
                          {patient.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.patientId && (
                    <p className="text-sm text-red-600">{errors.patientId.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="chargeType">Charge Type *</Label>
                  <Select onValueChange={(value) => setValue('chargeType', value)}>
                    <SelectTrigger id="chargeType">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Consultation">Consultation</SelectItem>
                      <SelectItem value="Surgery">Surgery</SelectItem>
                      <SelectItem value="Lab Test">Lab Test</SelectItem>
                      <SelectItem value="Medication">Medication</SelectItem>
                      <SelectItem value="Room Charge">Room Charge</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.chargeType && (
                    <p className="text-sm text-red-600">{errors.chargeType.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Amount *</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    {...register('amount')}
                    disabled={isSubmitting}
                  />
                  {errors.amount && (
                    <p className="text-sm text-red-600">{errors.amount.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    {...register('date')}
                    disabled={isSubmitting}
                  />
                  {errors.date && (
                    <p className="text-sm text-red-600">{errors.date.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  {...register('description')}
                  placeholder="Charge description..."
                  rows={3}
                  disabled={isSubmitting}
                />
                {errors.description && (
                  <p className="text-sm text-red-600">{errors.description.message}</p>
                )}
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
                    'Add Charge'
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-slate-600">
              Total Charges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalAmount)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-slate-600">
              Pending Amount
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">
              {formatCurrency(pendingAmount)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <CardTitle>All Charges</CardTitle>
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
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={handleExport}>
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : filteredCharges.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-600">No charges found</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Charge Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCharges.map((charge) => (
                  <TableRow key={charge.id}>
                    <TableCell className="font-medium">#{charge.id}</TableCell>
                    <TableCell>{charge.patientName}</TableCell>
                    <TableCell>{charge.chargeType}</TableCell>
                    <TableCell className="font-medium">
                      {formatCurrency(charge.amount)}
                    </TableCell>
                    <TableCell>{formatDate(charge.date)}</TableCell>
                    <TableCell>{getStatusBadge(charge.status)}</TableCell>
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
