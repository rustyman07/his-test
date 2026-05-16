import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Skeleton } from '../../components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { 
  Activity, 
  Users, 
  CreditCard, 
  UserPlus,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { DashboardStats } from '../../types';
import { formatDate, formatCurrency } from '../../lib/utils';

const mockStats: DashboardStats = {
  totalAdmissions: 152,
  pendingCharges: 23,
  activeRecords: 487,
  todaysActivity: 12,
};

const mockRecentActivity = [
  {
    id: '1',
    type: 'admission',
    patient: 'Sarah Johnson',
    action: 'New admission',
    time: new Date().toISOString(),
    status: 'active',
  },
  {
    id: '2',
    type: 'charge',
    patient: 'Michael Chen',
    action: 'Charge added - $250',
    time: new Date(Date.now() - 3600000).toISOString(),
    status: 'pending',
  },
  {
    id: '3',
    type: 'discharge',
    patient: 'Emma Wilson',
    action: 'Patient discharged',
    time: new Date(Date.now() - 7200000).toISOString(),
    status: 'completed',
  },
  {
    id: '4',
    type: 'admission',
    patient: 'James Brown',
    action: 'New admission',
    time: new Date(Date.now() - 10800000).toISOString(),
    status: 'active',
  },
  {
    id: '5',
    type: 'charge',
    patient: 'Lisa Anderson',
    action: 'Charge added - $180',
    time: new Date(Date.now() - 14400000).toISOString(),
    status: 'paid',
  },
];

export function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats>(mockStats);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setStats(mockStats);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const statCards = [
    {
      title: 'Total Admissions',
      value: stats.totalAdmissions,
      icon: UserPlus,
      trend: '+12%',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Pending Charges',
      value: stats.pendingCharges,
      icon: CreditCard,
      trend: '-3%',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      title: 'Active Records',
      value: stats.activeRecords,
      icon: Users,
      trend: '+8%',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: "Today's Activity",
      value: stats.todaysActivity,
      icon: Activity,
      trend: '+5%',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
      active: 'default',
      pending: 'secondary',
      completed: 'outline',
      paid: 'default',
    };
    return <Badge variant={variants[status] || 'default'}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-slate-600 mt-1">
            Welcome back! Here's an overview of your hospital operations.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="flex items-center text-xs text-slate-600 mt-1">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    <span>{stat.trend} from last month</span>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-4">
            <Button onClick={() => navigate('/admission')} className="w-full">
              <UserPlus className="mr-2 h-4 w-4" />
              New Admission
            </Button>
            <Button onClick={() => navigate('/charging')} variant="outline" className="w-full">
              <CreditCard className="mr-2 h-4 w-4" />
              Add Charge
            </Button>
            <Button onClick={() => navigate('/masterlist')} variant="outline" className="w-full">
              <Users className="mr-2 h-4 w-4" />
              View Patients
            </Button>
            <Button variant="outline" className="w-full">
              <Activity className="mr-2 h-4 w-4" />
              Reports
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Activity</CardTitle>
          <Button variant="ghost" size="sm">
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockRecentActivity.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell className="font-medium">{activity.patient}</TableCell>
                    <TableCell>{activity.action}</TableCell>
                    <TableCell className="text-slate-600">
                      {formatDate(activity.time)}
                    </TableCell>
                    <TableCell>{getStatusBadge(activity.status)}</TableCell>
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
