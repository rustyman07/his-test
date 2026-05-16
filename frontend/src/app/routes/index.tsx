import { createBrowserRouter, Navigate } from 'react-router';
import { GuestLayout } from '../components/layout/GuestLayout';
import { AppLayout } from '../components/layout/AppLayout';
import { GuestRoute } from './GuestRoute';
import { ProtectedRoute } from './ProtectedRoute';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { AdmissionPage } from '../pages/admission/AdmissionPage';
import { ChargingPage } from '../pages/charging/ChargingPage';
import { MasterlistPage } from '../pages/masterlist/MasterlistPage';
import { NotFoundPage } from '../components/shared/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    element: <GuestRoute />,
    children: [
      {
        element: <GuestLayout />,
        children: [
          {
            path: '/login',
            element: <LoginPage />,
          },
          {
            path: '/register',
            element: <RegisterPage />,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: '/dashboard',
            element: <DashboardPage />,
          },
          {
            path: '/admission',
            element: <AdmissionPage />,
          },
          {
            path: '/charging',
            element: <ChargingPage />,
          },
          {
            path: '/masterlist',
            element: <MasterlistPage />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);