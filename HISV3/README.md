# Hospital Information System (HIS)

A modern, enterprise-grade Hospital Information System built with React, TypeScript, and Django REST Framework.

## Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router DOM** - Routing
- **TanStack React Query** - Server state management
- **Zustand** - Client state management
- **Axios** - HTTP client
- **Zod** - Schema validation
- **React Hook Form** - Form management
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **date-fns** - Date utilities

### Backend
- **Django REST Framework** - API framework
- **PostgreSQL** - Database
- **JWT Authentication** - Auth system

## Features

### 1. Authentication
- JWT-based authentication
- Protected routes
- Auto token refresh
- Remember me functionality

### 2. Dashboard
- Real-time statistics (patients, admissions, charges)
- Interactive charts (line, bar, area, pie)
- Recent admissions table
- Trend analysis

### 3. Patient Registration
- Complete patient management
- Personal information
- Contact details
- Emergency contacts
- Search and filter capabilities
- Patient list with pagination

### 4. Admission Management
- Patient admission tracking
- Room and bed assignment
- Physician assignment
- Admission status (Active/Discharged)
- Discharge functionality

### 5. Item Masterlist
- Inventory management
- Item categorization
- Pricing management
- Status tracking (Active/Inactive)
- Search and filter by category

### 6. Charging & Billing
- Patient charge management
- Add/remove charges
- Billing summary
- Discount management
- Generate billing statements
- Print functionality

## Project Structure

```
src/
├── app/
│   ├── layouts/
│   │   └── AppLayout.tsx          # Main layout with sidebar
│   ├── providers/
│   │   └── QueryProvider.tsx      # React Query provider
│   ├── router/
│   │   └── ProtectedRoute.tsx     # Route protection
│   ├── routes.tsx                 # Route configuration
│   └── App.tsx                    # Root component
│
├── features/
│   ├── auth/
│   │   └── LoginPage.tsx
│   ├── dashboard/
│   │   └── DashboardPage.tsx
│   ├── patients/
│   │   ├── PatientListPage.tsx
│   │   └── PatientFormPage.tsx
│   ├── admissions/
│   │   ├── AdmissionListPage.tsx
│   │   └── AdmissionFormPage.tsx
│   ├── items/
│   │   ├── ItemListPage.tsx
│   │   └── ItemFormPage.tsx
│   └── charging/
│       └── ChargingPage.tsx
│
├── services/
│   ├── auth.service.ts
│   ├── patient.service.ts
│   ├── admission.service.ts
│   ├── item.service.ts
│   ├── charging.service.ts
│   └── dashboard.service.ts
│
├── hooks/
│   └── useAuth.ts
│
├── components/
│   └── ui/                        # shadcn/ui components
│
├── lib/
│   └── axios.ts                   # Axios configuration
│
├── types/
│   └── index.ts                   # TypeScript types
│
├── schemas/
│   └── index.ts                   # Zod validation schemas
│
└── pages/
    └── NotFoundPage.tsx
```

## Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- Django backend running on http://localhost:8000

### Installation

1. Clone the repository
2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Update the `.env` file with your API URL:
```
VITE_API_BASE_URL=http://localhost:8000/api
```

### Development

Start the development server:
```bash
pnpm dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:
```bash
pnpm build
```

## API Integration

The frontend expects the following Django REST API endpoints:

### Authentication
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `POST /api/auth/token/refresh/` - Refresh access token
- `GET /api/auth/user/` - Get current user

### Patients
- `GET /api/patients/` - List patients
- `GET /api/patients/:id/` - Get patient
- `POST /api/patients/` - Create patient
- `PATCH /api/patients/:id/` - Update patient
- `DELETE /api/patients/:id/` - Delete patient
- `GET /api/patients/search/` - Search patients

### Admissions
- `GET /api/admissions/` - List admissions
- `GET /api/admissions/:id/` - Get admission
- `POST /api/admissions/` - Create admission
- `PATCH /api/admissions/:id/` - Update admission
- `POST /api/admissions/:id/discharge/` - Discharge patient
- `DELETE /api/admissions/:id/` - Delete admission

### Items
- `GET /api/items/` - List items
- `GET /api/items/:id/` - Get item
- `POST /api/items/` - Create item
- `PATCH /api/items/:id/` - Update item
- `DELETE /api/items/:id/` - Delete item
- `GET /api/items/search/` - Search items

### Charges
- `GET /api/charges/` - List charges
- `GET /api/charges/:id/` - Get charge
- `POST /api/charges/` - Create charge
- `PATCH /api/charges/:id/` - Update charge
- `DELETE /api/charges/:id/` - Delete charge
- `GET /api/admissions/:id/billing-summary/` - Get billing summary

### Dashboard
- `GET /api/dashboard/stats/` - Get statistics
- `GET /api/dashboard/patient-registrations/` - Get patient registrations data
- `GET /api/dashboard/admissions-trend/` - Get admissions trend
- `GET /api/dashboard/revenue-trend/` - Get revenue trend
- `GET /api/dashboard/gender-distribution/` - Get gender distribution
- `GET /api/dashboard/recent-admissions/` - Get recent admissions

## Default Credentials

For development/testing, you can use mock data. For production, ensure your Django backend is properly configured with user accounts.

## Features in Detail

### Authentication & Security
- JWT tokens stored in localStorage
- Automatic token refresh on expiry
- Protected routes with redirect to login
- HIPAA compliance indicators

### Dashboard Analytics
- Total patients count with trend
- Today's admissions with comparison
- Active admissions tracking
- Total charges summary
- Patient registration trends (line chart)
- Admissions trend (bar chart)
- Revenue trend (area chart)
- Gender distribution (pie chart)
- Recent admissions table

### Patient Management
- Complete patient profile
- Multiple search filters
- Age calculation
- Gender-based badges
- Edit and delete functionality
- Pagination support

### Admission Management
- Patient lookup integration
- Room and bed assignment
- Department and physician tracking
- Status management (Active/Discharged)
- Admission notes
- Discharge workflow

### Item Masterlist
- Inventory item management
- Category-based organization
- Cost and selling price tracking
- Status management
- Archive functionality

### Charging & Billing
- Patient lookup by PID or admission number
- Add multiple charges
- Real-time calculation
- Gross amount, discounts, net amount
- Billing statement generation
- Print functionality

## Design System

The application uses a professional medical software design with:

- **Primary Color**: Blue (#2563EB) - Trust and professionalism
- **Secondary Color**: Dark (#0F172A) - Depth and stability
- **Accent Color**: Teal (#14B8A6) - Healthcare and wellness
- **Background**: Light Gray (#F8FAFC) - Clean and clinical

### Typography
- Clean, professional fonts
- Consistent sizing and spacing
- Accessible color contrast

### Layout
- Fixed sidebar navigation
- Collapsible sidebar for mobile
- Top navigation bar
- Responsive grid system
- 8px spacing grid

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is proprietary software.

## Support

For issues and questions, contact your system administrator.
