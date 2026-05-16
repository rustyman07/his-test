import { Outlet } from 'react-router';
import { Card } from '../ui/card';

export function GuestLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Hospital Management System
          </h1>
          <p className="text-slate-600">
            Efficient patient care and record management
          </p>
        </div>
        
        <Card className="p-6 shadow-lg">
          <Outlet />
        </Card>
        
        <p className="text-center text-sm text-slate-500 mt-6">
          © 2026 Hospital Management System. All rights reserved.
        </p>
      </div>
    </div>
  );
}
