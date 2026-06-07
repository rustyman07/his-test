import { createBrowserRouter } from 'react-router';
import { AppLayout } from './layouts/AppLayout';
import { ProtectedRoute } from './router/ProtectedRoute';
import { LoginPage } from '@/features/auth/LoginPage';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { PatientListPage } from '@/features/patients/PatientListPage';
import { PatientFormPage } from '@/features/patients/PatientFormPage';
import { AdmissionListPage } from '@/features/admissions/AdmissionListPage';
import { AdmissionFormPage } from '@/features/admissions/AdmissionFormPage';
import { ItemListPage } from '@/features/items/ItemListPage';
import { ItemFormPage } from '@/features/items/ItemFormPage';
import { ChargingPage } from '@/features/charging/ChargingPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: '/',
            element: <DashboardPage />,
          },
          {
            path: '/patients',
            element: <PatientListPage />,
          },
          {
            path: '/patients/new',
            element: <PatientFormPage />,
          },
          {
            path: '/patients/:id/edit',
            element: <PatientFormPage />,
          },
          {
            path: '/admissions',
            element: <AdmissionListPage />,
          },
          {
            path: '/admissions/new',
            element: <AdmissionFormPage />,
          },
          {
            path: '/admissions/:id/edit',
            element: <AdmissionFormPage />,
          },
          {
            path: '/item-masterlist',
            element: <ItemListPage />,
          },
          {
            path: '/item-masterlist/new',
            element: <ItemFormPage />,
          },
          {
            path: '/item-masterlist/:id/edit',
            element: <ItemFormPage />,
          },
          {
            path: '/charging',
            element: <ChargingPage />,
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
