# API Integration Guide

This guide shows you how to connect the Hospital Management System to a real backend API.

## Quick Overview

Currently, the app uses **mock data** with simulated API calls. To connect to a real backend:

1. Configure Axios base URL
2. Replace mock API calls
3. Update TypeScript types
4. Handle real responses

---

## Step 1: Configure Axios

**File:** `/src/app/lib/axios.ts`

```typescript
// BEFORE (Mock)
const axiosInstance = axios.create({
  baseURL: '/api',
  // ...
});

// AFTER (Real API)
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://your-api.com/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});
```

**Environment Variables:**

Create `.env` file in project root:

```env
VITE_API_URL=https://your-api.com/api
```

---

## Step 2: Update Authentication

### Login Implementation

**File:** `/src/app/pages/auth/LoginPage.tsx`

```typescript
// BEFORE (Mock)
const onSubmit = async (data: LoginFormData) => {
  setIsLoading(true);
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const mockToken = 'mock-jwt-token-' + Date.now();
    const mockUser = { id: '1', email: data.email, name: 'Dr. John Smith' };
    login(mockToken, mockUser);
    // ...
  }
};

// AFTER (Real API)
const onSubmit = async (data: LoginFormData) => {
  setIsLoading(true);
  try {
    const response = await axiosInstance.post('/auth/login', {
      email: data.email,
      password: data.password,
    });
    
    const { token, user } = response.data;
    login(token, user);
    toast.success('Login successful!');
    navigate('/dashboard');
  } catch (error: any) {
    const message = error.response?.data?.message || 'Invalid credentials';
    toast.error(message);
  } finally {
    setIsLoading(false);
  }
};
```

### Expected API Response

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123",
    "email": "user@example.com",
    "name": "Dr. John Smith",
    "role": "admin"
  }
}
```

---

## Step 3: Update Data Fetching

### Dashboard Stats

**File:** `/src/app/pages/dashboard/DashboardPage.tsx`

```typescript
// BEFORE (Mock)
useEffect(() => {
  const timer = setTimeout(() => {
    setStats(mockStats);
    setIsLoading(false);
  }, 800);
  return () => clearTimeout(timer);
}, []);

// AFTER (Real API)
useEffect(() => {
  const fetchStats = async () => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get('/dashboard/stats');
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load statistics');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  fetchStats();
}, []);
```

### Expected API Response

```json
{
  "totalAdmissions": 152,
  "pendingCharges": 23,
  "activeRecords": 487,
  "todaysActivity": 12
}
```

---

## Step 4: Admission Management

### Fetch Admissions

**File:** `/src/app/pages/admission/AdmissionPage.tsx`

```typescript
// Add to component
useEffect(() => {
  const fetchAdmissions = async () => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get('/admissions');
      setAdmissions(response.data);
    } catch (error) {
      toast.error('Failed to load admissions');
    } finally {
      setIsLoading(false);
    }
  };
  
  fetchAdmissions();
}, []);
```

### Create Admission

```typescript
// Update onSubmit
const onSubmit = async (data: AdmissionFormData) => {
  setIsSubmitting(true);
  try {
    const response = await axiosInstance.post('/admissions', data);
    setAdmissions([response.data, ...admissions]);
    toast.success('Admission added successfully!');
    setIsDialogOpen(false);
    reset();
  } catch (error: any) {
    toast.error(error.response?.data?.message || 'Failed to add admission');
  } finally {
    setIsSubmitting(false);
  }
};
```

### Expected API Responses

**GET /admissions**
```json
[
  {
    "id": "1",
    "patientName": "Sarah Johnson",
    "dateOfAdmission": "2026-05-15",
    "roomNumber": "A-201",
    "doctor": "Dr. Michael Smith",
    "notes": "Regular checkup",
    "status": "active"
  }
]
```

**POST /admissions**
```json
{
  "id": "123",
  "patientName": "Sarah Johnson",
  "dateOfAdmission": "2026-05-15",
  "roomNumber": "A-201",
  "doctor": "Dr. Michael Smith",
  "notes": "Regular checkup",
  "status": "pending"
}
```

---

## Step 5: Charging/Billing

### Fetch Charges

**File:** `/src/app/pages/charging/ChargingPage.tsx`

```typescript
useEffect(() => {
  const fetchCharges = async () => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get('/charges');
      setCharges(response.data);
    } catch (error) {
      toast.error('Failed to load charges');
    } finally {
      setIsLoading(false);
    }
  };
  
  fetchCharges();
}, []);
```

### Create Charge

```typescript
const onSubmit = async (data: ChargeFormData) => {
  setIsSubmitting(true);
  try {
    const response = await axiosInstance.post('/charges', {
      ...data,
      amount: parseFloat(data.amount),
    });
    setCharges([response.data, ...charges]);
    toast.success('Charge added successfully!');
    setIsDialogOpen(false);
    reset();
  } catch (error: any) {
    toast.error(error.response?.data?.message || 'Failed to add charge');
  } finally {
    setIsSubmitting(false);
  }
};
```

### Expected API Responses

**GET /charges**
```json
[
  {
    "id": "1",
    "patientId": "1",
    "patientName": "Sarah Johnson",
    "chargeType": "Consultation",
    "amount": 150.00,
    "description": "Initial consultation",
    "date": "2026-05-15",
    "status": "paid"
  }
]
```

---

## Step 6: Patient Masterlist

### Fetch Patients

**File:** `/src/app/pages/masterlist/MasterlistPage.tsx`

```typescript
useEffect(() => {
  const fetchPatients = async () => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get('/patients');
      setPatients(response.data);
    } catch (error) {
      toast.error('Failed to load patients');
    } finally {
      setIsLoading(false);
    }
  };
  
  fetchPatients();
}, []);
```

### Create Patient

```typescript
const onSubmit = async (data: PatientFormData) => {
  setIsSubmitting(true);
  try {
    const response = await axiosInstance.post('/patients', data);
    setPatients([response.data, ...patients]);
    toast.success('Patient added successfully!');
    setIsDialogOpen(false);
    reset();
  } catch (error: any) {
    toast.error(error.response?.data?.message || 'Failed to add patient');
  } finally {
    setIsSubmitting(false);
  }
};
```

### Archive Patient

```typescript
const handleArchive = async (patientId: string) => {
  try {
    await axiosInstance.patch(`/patients/${patientId}/archive`);
    setPatients(
      patients.map((p) =>
        p.id === patientId
          ? { ...p, status: p.status === 'active' ? 'archived' : 'active' }
          : p
      )
    );
    toast.success('Patient status updated');
  } catch (error) {
    toast.error('Failed to update patient status');
  }
};
```

---

## Step 7: Error Handling

### Global Error Handler

Add to Axios interceptor in `/src/app/lib/axios.ts`:

```typescript
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
      window.location.href = '/login';
      toast.error('Session expired. Please login again.');
    } else if (error.response?.status === 403) {
      toast.error('Access denied');
    } else if (error.response?.status === 404) {
      toast.error('Resource not found');
    } else if (error.response?.status >= 500) {
      toast.error('Server error. Please try again later.');
    }
    
    return Promise.reject(error);
  }
);
```

---

## Step 8: Update TypeScript Types (if needed)

**File:** `/src/app/types/index.ts`

Update types to match your API response structure:

```typescript
// Add pagination support
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
}

// Add API error type
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

// Update User type if backend sends more fields
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'doctor' | 'nurse' | 'staff';
  avatar?: string;
  department?: string;
}
```

---

## Complete API Endpoints Reference

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout
- `GET /auth/me` - Get current user

### Dashboard
- `GET /dashboard/stats` - Get dashboard statistics
- `GET /dashboard/recent-activity` - Get recent activity

### Admissions
- `GET /admissions` - List all admissions
- `GET /admissions/:id` - Get single admission
- `POST /admissions` - Create admission
- `PUT /admissions/:id` - Update admission
- `DELETE /admissions/:id` - Delete admission

### Charges
- `GET /charges` - List all charges
- `GET /charges/:id` - Get single charge
- `POST /charges` - Create charge
- `PUT /charges/:id` - Update charge
- `DELETE /charges/:id` - Delete charge

### Patients
- `GET /patients` - List all patients
- `GET /patients/:id` - Get single patient
- `POST /patients` - Create patient
- `PUT /patients/:id` - Update patient
- `PATCH /patients/:id/archive` - Archive/unarchive patient
- `DELETE /patients/:id` - Delete patient

---

## Testing Your Integration

### 1. Use Postman/Insomnia

Create a collection with all endpoints and test them before integrating.

### 2. Add Console Logs

```typescript
try {
  const response = await axiosInstance.get('/admissions');
  console.log('API Response:', response.data);
  setAdmissions(response.data);
} catch (error) {
  console.error('API Error:', error);
}
```

### 3. Network Tab

Use browser DevTools > Network tab to inspect:
- Request headers
- Request payload
- Response status
- Response data

### 4. Error Handling

Test error scenarios:
- Invalid credentials (401)
- Network timeout
- Server errors (500)
- Validation errors (422)

---

## Environment Setup

### Development
```env
# .env.development
VITE_API_URL=http://localhost:3000/api
```

### Staging
```env
# .env.staging
VITE_API_URL=https://staging-api.yourdomain.com/api
```

### Production
```env
# .env.production
VITE_API_URL=https://api.yourdomain.com/api
```

---

## CORS Configuration

If your API is on a different domain, ensure CORS is configured:

**Backend (Node.js/Express example):**
```javascript
app.use(cors({
  origin: ['http://localhost:5173', 'https://yourdomain.com'],
  credentials: true,
}));
```

---

## Security Best Practices

1. **Never commit .env files** - Add to `.gitignore`
2. **Use HTTPS in production**
3. **Validate all inputs** - Both frontend and backend
4. **Implement rate limiting** - Prevent abuse
5. **Sanitize user input** - Prevent XSS attacks
6. **Use secure tokens** - JWT with proper expiration
7. **Implement CSRF protection**
8. **Log security events**

---

## Checklist

Before deploying to production:

- [ ] All API endpoints tested
- [ ] Error handling implemented
- [ ] Loading states working
- [ ] Form validation matches backend
- [ ] Environment variables configured
- [ ] CORS properly set up
- [ ] Authentication flow tested
- [ ] Token refresh implemented (if applicable)
- [ ] Error messages user-friendly
- [ ] No sensitive data in client code
- [ ] API keys in environment variables
- [ ] Production build tested
- [ ] Network errors handled gracefully

---

## Need Help?

1. Check browser console for errors
2. Check network tab for API responses
3. Verify API endpoint URLs
4. Check CORS configuration
5. Verify token is being sent
6. Check backend logs

---

**Happy integrating! 🚀**
