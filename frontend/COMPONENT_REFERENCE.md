# Component Reference Guide

## Layout Components

### GuestLayout
**Location:** `/src/app/components/layout/GuestLayout.tsx`

Centered layout for unauthenticated users with system branding.

```tsx
<GuestLayout>
  {/* Login/Register pages */}
</GuestLayout>
```

**Features:**
- Centered card container
- System logo and name
- Gradient background
- Footer text

---

### AppLayout
**Location:** `/src/app/components/layout/AppLayout.tsx`

Main authenticated application layout with sidebar and header.

```tsx
<AppLayout>
  {/* Protected page content */}
</AppLayout>
```

**Features:**
- Responsive sidebar (desktop: collapsible, mobile: sheet)
- Top header with breadcrumbs
- User avatar dropdown
- Logout functionality

---

### Sidebar
**Location:** `/src/app/components/layout/Sidebar.tsx`

Navigation sidebar with collapsible functionality.

```tsx
<Sidebar collapsed={false} onToggle={() => {}} />
```

**Props:**
- `collapsed: boolean` - Collapsed state
- `onToggle: () => void` - Toggle handler

**Navigation Items:**
- Dashboard
- Admission
- Charging
- Masterlist

---

## Shared Components

### Breadcrumbs
**Location:** `/src/app/components/shared/Breadcrumbs.tsx`

Auto-generates breadcrumb navigation from current route.

```tsx
<Breadcrumbs />
```

**Features:**
- Automatic path detection
- Home icon for root
- Clickable navigation
- Capitalizes route names

---

### NotFoundPage
**Location:** `/src/app/components/shared/NotFoundPage.tsx`

404 error page with navigation options.

```tsx
<NotFoundPage />
```

**Features:**
- Large 404 display
- Go back button
- Home navigation button

---

## Page Components

### LoginPage
**Location:** `/src/app/pages/auth/LoginPage.tsx`

Login form with validation.

**Features:**
- Email + Password fields
- Show/hide password toggle
- Form validation (React Hook Form + Zod)
- Loading state
- Error display
- Mock authentication

**Form Fields:**
```typescript
{
  email: string;      // Min: valid email
  password: string;   // Min: 6 characters
}
```

---

### RegisterPage
**Location:** `/src/app/pages/auth/RegisterPage.tsx`

Registration form with validation.

**Features:**
- Name, Email, Password, Confirm Password
- Password match validation
- Show/hide password
- Loading state
- Link to login page

**Form Fields:**
```typescript
{
  name: string;              // Min: 2 characters
  email: string;             // Valid email
  password: string;          // Min: 6 characters
  confirmPassword: string;   // Must match password
}
```

---

### DashboardPage
**Location:** `/src/app/pages/dashboard/DashboardPage.tsx`

Main dashboard overview.

**Features:**
- 4 stat cards (Total Admissions, Pending Charges, Active Records, Today's Activity)
- Quick action buttons
- Recent activity table
- Skeleton loaders
- Trend indicators

**Stats Display:**
```typescript
{
  totalAdmissions: number;
  pendingCharges: number;
  activeRecords: number;
  todaysActivity: number;
}
```

---

### AdmissionPage
**Location:** `/src/app/pages/admission/AdmissionPage.tsx`

Patient admission management.

**Features:**
- DataTable with admissions
- Add admission dialog
- Search functionality
- Status filter (all/active/pending/discharged)
- Status badges
- Action buttons (View, Edit)

**Form Fields:**
```typescript
{
  patientName: string;       // Min: 2 characters
  dateOfAdmission: string;   // Date
  roomNumber: string;        // Required
  doctor: string;            // Min: 2 characters
  notes?: string;            // Optional
}
```

---

### ChargingPage
**Location:** `/src/app/pages/charging/ChargingPage.tsx`

Billing and charges management.

**Features:**
- Charges DataTable
- Add charge dialog
- Patient searchable select
- Charge type dropdown
- Total/Pending summaries
- Status filter
- Export CSV button
- Amount formatting

**Form Fields:**
```typescript
{
  patientId: string;        // Required
  chargeType: string;       // Dropdown
  amount: string;           // Number
  description: string;      // Required
  date: string;             // Date
}
```

**Charge Types:**
- Consultation
- Surgery
- Lab Test
- Medication
- Room Charge
- Other

---

### MasterlistPage
**Location:** `/src/app/pages/masterlist/MasterlistPage.tsx`

Patient master records.

**Features:**
- Patient DataTable
- Add patient dialog
- Search by name or ID
- Status filter (active/archived)
- Archive/Unarchive action
- Age calculation from DOB
- Edit functionality

**Form Fields:**
```typescript
{
  fullName: string;        // Min: 2 characters
  dateOfBirth: string;     // Date
  contact: string;         // Min: 10 characters
  address: string;         // Min: 5 characters
}
```

---

## Utility Functions

### formatCurrency
**Location:** `/src/app/lib/utils.ts`

Formats number as USD currency.

```typescript
formatCurrency(150.50) // "$150.50"
```

---

### formatDate
**Location:** `/src/app/lib/utils.ts`

Formats date as "Jan 15, 2026".

```typescript
formatDate("2026-01-15") // "Jan 15, 2026"
```

---

### formatDateTime
**Location:** `/src/app/lib/utils.ts`

Formats date with time.

```typescript
formatDateTime("2026-01-15T14:30:00") // "Jan 15, 2026, 02:30 PM"
```

---

### cn (className merger)
**Location:** `/src/app/lib/utils.ts`

Merges Tailwind classes intelligently.

```typescript
cn("bg-red-500", "bg-blue-500") // "bg-blue-500" (later wins)
cn("p-4", isActive && "bg-blue-500") // Conditional classes
```

---

## Store (Zustand)

### authStore
**Location:** `/src/app/store/authStore.ts`

Authentication state management.

```typescript
const { user, token, isAuthenticated, login, logout } = useAuthStore();
```

**State:**
```typescript
{
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}
```

**Usage:**
```typescript
// Login
const { login } = useAuthStore();
login(token, userData);

// Logout
const { logout } = useAuthStore();
logout();

// Check auth
const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
```

---

## Route Guards

### ProtectedRoute
**Location:** `/src/app/routes/ProtectedRoute.tsx`

Requires authentication. Redirects to `/login` if not authenticated.

```typescript
<Route element={<ProtectedRoute />}>
  <Route path="/dashboard" element={<Dashboard />} />
</Route>
```

---

### GuestRoute
**Location:** `/src/app/routes/GuestRoute.tsx`

Only accessible when NOT authenticated. Redirects to `/dashboard` if logged in.

```typescript
<Route element={<GuestRoute />}>
  <Route path="/login" element={<Login />} />
</Route>
```

---

## Axios Configuration

### axiosInstance
**Location:** `/src/app/lib/axios.ts`

Pre-configured Axios instance with interceptors.

```typescript
import axiosInstance from '@/lib/axios';

// Automatic token attachment
const response = await axiosInstance.get('/api/data');

// POST request
const data = await axiosInstance.post('/api/create', payload);
```

**Features:**
- Auto-attaches Bearer token
- Base URL: `/api`
- Timeout: 10 seconds
- Auto-logout on 401

---

## TypeScript Types

**Location:** `/src/app/types/index.ts`

### User
```typescript
{
  id: string;
  email: string;
  name: string;
  role?: string;
}
```

### Admission
```typescript
{
  id: string;
  patientName: string;
  dateOfAdmission: string;
  roomNumber: string;
  doctor: string;
  notes: string;
  status: 'active' | 'discharged' | 'pending';
}
```

### Charge
```typescript
{
  id: string;
  patientId: string;
  patientName: string;
  chargeType: string;
  amount: number;
  description: string;
  date: string;
  status: 'pending' | 'paid' | 'cancelled';
}
```

### Patient
```typescript
{
  id: string;
  fullName: string;
  dateOfBirth: string;
  contact: string;
  address: string;
  status: 'active' | 'archived';
}
```

---

## Shadcn UI Components Used

Pre-installed and ready to use:

- `<Button />` - Primary actions
- `<Input />` - Form inputs
- `<Label />` - Form labels
- `<Card />` - Content containers
- `<Table />` - Data tables
- `<Dialog />` - Modal windows
- `<Select />` - Dropdowns
- `<Badge />` - Status indicators
- `<Avatar />` - User avatars
- `<DropdownMenu />` - Context menus
- `<Sheet />` - Side panels (mobile)
- `<Skeleton />` - Loading placeholders
- `<Breadcrumb />` - Navigation breadcrumbs
- `<Textarea />` - Multi-line input

**Import Example:**
```typescript
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
```

---

## Best Practices

### 1. Adding New Features
```typescript
// 1. Create page component
// /src/app/pages/feature/FeaturePage.tsx

// 2. Add route
// /src/app/routes/index.tsx
{ path: '/feature', element: <FeaturePage /> }

// 3. Add sidebar link
// /src/app/components/layout/Sidebar.tsx
{ to: '/feature', icon: Icon, label: 'Feature' }
```

### 2. Form Validation Pattern
```typescript
const schema = z.object({
  field: z.string().min(1, 'Required'),
});

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(schema),
});

const onSubmit = async (data) => {
  // Handle submission
};
```

### 3. Loading States
```typescript
const [isLoading, setIsLoading] = useState(false);

// Show skeleton
{isLoading ? <Skeleton /> : <ActualContent />}

// Disable buttons
<Button disabled={isLoading}>
  {isLoading ? <Loader2 className="animate-spin" /> : 'Submit'}
</Button>
```

### 4. Toast Notifications
```typescript
import { toast } from 'sonner';

toast.success('Operation successful!');
toast.error('Something went wrong');
toast.info('Information message');
```

---

**Need more help?** Check the main README.md or SETUP_GUIDE.md!
