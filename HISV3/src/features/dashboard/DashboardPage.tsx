import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Users,
  UserPlus,
  BedDouble,
  DollarSign,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { dashboardService } from '@/services/dashboard.service';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

const COLORS = ['#2563EB', '#14B8A6', '#F59E0B', '#EF4444'];

const mockStats = {
  total_patients: 1284,
  todays_admissions: 42,
  active_admissions: 80,
  total_charges: 125430,
};

const mockPatientRegistrations = [
  { name: 'Mon', value: 45 },
  { name: 'Tue', value: 52 },
  { name: 'Wed', value: 48 },
  { name: 'Thu', value: 61 },
  { name: 'Fri', value: 55 },
  { name: 'Sat', value: 38 },
  { name: 'Sun', value: 42 },
];

const mockAdmissionsTrend = [
  { name: 'Week 1', value: 12 },
  { name: 'Week 2', value: 19 },
  { name: 'Week 3', value: 15 },
  { name: 'Week 4', value: 22 },
];

const mockRevenueTrend = [
  { name: 'Jan', value: 45000 },
  { name: 'Feb', value: 52000 },
  { name: 'Mar', value: 48000 },
  { name: 'Apr', value: 61000 },
  { name: 'May', value: 55000 },
  { name: 'Jun', value: 58000 },
];

const mockGenderDistribution = [
  { name: 'Male', value: 640 },
  { name: 'Female', value: 580 },
  { name: 'Other', value: 64 },
];

const mockRecentAdmissions = [
  {
    id: 1,
    admission_number: 'ADM-001234',
    patient: { first_name: 'John', last_name: 'Smith', pid: 'PID-10293' },
    room: '201-A',
    physician: 'Dr. Sarah Johnson',
    status: 'Active',
  },
  {
    id: 2,
    admission_number: 'ADM-001235',
    patient: { first_name: 'Maria', last_name: 'Garcia', pid: 'PID-10294' },
    room: '205-B',
    physician: 'Dr. Michael Chen',
    status: 'Active',
  },
  {
    id: 3,
    admission_number: 'ADM-001236',
    patient: { first_name: 'David', last_name: 'Williams', pid: 'PID-10295' },
    room: '310-C',
    physician: 'Dr. Emily Brown',
    status: 'Active',
  },
];

export function DashboardPage() {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Patients
            </CardTitle>
            <Users className="w-4 h-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{mockStats.total_patients.toLocaleString()}</div>
            <div className="flex items-center mt-1 text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              <span>+12.5% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Today's Admissions
            </CardTitle>
            <UserPlus className="w-4 h-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{mockStats.todays_admissions}</div>
            <div className="flex items-center mt-1 text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              <span>+8.2% from yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Active Admissions
            </CardTitle>
            <BedDouble className="w-4 h-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{mockStats.active_admissions}</div>
            <div className="flex items-center mt-1 text-xs text-red-600">
              <TrendingDown className="w-3 h-3 mr-1" />
              <span>-3.1% from last week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Charges
            </CardTitle>
            <DollarSign className="w-4 h-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              ${mockStats.total_charges.toLocaleString()}
            </div>
            <div className="flex items-center mt-1 text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              <span>+15.3% from last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Patient Registrations */}
        <Card>
          <CardHeader>
            <CardTitle>Patient Registrations</CardTitle>
            <CardDescription>Daily patient registration trend</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockPatientRegistrations}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#2563EB"
                  strokeWidth={2}
                  dot={{ fill: '#2563EB' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Admissions Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Admissions Trend</CardTitle>
            <CardDescription>Weekly admission statistics</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockAdmissionsTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#14B8A6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue/Charges</CardTitle>
            <CardDescription>Monthly revenue overview</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mockRevenueTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#2563EB"
                  fill="#2563EB"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gender Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Patient Gender Distribution</CardTitle>
            <CardDescription>Total patients by gender</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={mockGenderDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {mockGenderDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Admissions Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Patient Alerts</CardTitle>
              <CardDescription>Latest admissions and critical updates</CardDescription>
            </div>
            <Button variant="link" className="text-blue-600">
              View all →
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Admission No</TableHead>
                <TableHead>Patient Name</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockRecentAdmissions.map((admission) => (
                <TableRow key={admission.id}>
                  <TableCell className="font-medium">{admission.admission_number}</TableCell>
                  <TableCell>
                    {admission.patient.first_name} {admission.patient.last_name}
                  </TableCell>
                  <TableCell>{admission.room}</TableCell>
                  <TableCell>{admission.physician}</TableCell>
                  <TableCell>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      {admission.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
