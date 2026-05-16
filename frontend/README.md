# Hospital Management System

A comprehensive hospital management system built with React, TypeScript, and modern web technologies.

## 🚀 Tech Stack

- **React 18** + **Vite** - Fast development and optimized builds
- **TypeScript** - Type-safe code
- **Shadcn/ui** - Beautiful, accessible UI components
- **Tailwind CSS v4** - Utility-first styling
- **React Router v7** - Client-side routing with data mode
- **Zustand** - Lightweight state management
- **React Hook Form + Zod** - Form validation
- **Axios** - HTTP client with interceptors
- **Lucide React** - Modern icon library
- **Sonner** - Toast notifications

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── ui/              # Shadcn UI components
│   │   ├── layout/          # Layout components
│   │   │   ├── GuestLayout.tsx
│   │   │   ├── AppLayout.tsx
│   │   │   └── Sidebar.tsx
│   │   └── shared/          # Shared components
│   │       └── Breadcrumbs.tsx
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── RegisterPage.tsx
│   │   ├── dashboard/
│   │   │   └── DashboardPage.tsx
│   │   ├── admission/
│   │   │   └── AdmissionPage.tsx
│   │   ├── charging/
│   │   │   └── ChargingPage.tsx
│   │   └── masterlist/
│   │       └── MasterlistPage.tsx
│   ├── routes/
│   │   ├── index.tsx         # Root router configuration
│   │   ├── ProtectedRoute.tsx
│   │   └── GuestRoute.tsx
│   ├── store/
│   │   └── authStore.ts      # Zustand auth store
│   ├── lib/
│   │   ├── axios.ts          # Axios instance with interceptors
│   │   └── utils.ts          # Utility functions
│   ├── types/
│   │   └── index.ts          # TypeScript types
│   └── App.tsx               # Main app component
└── styles/
    ├── index.css
    ├── tailwind.css
    └── theme.css
```

## 🎨 Features

### Authentication
- JWT-based authentication
- Token stored in localStorage
- Auto-logout on 401 response
- Protected and guest routes
- Show/hide password toggle

### Layouts

**GuestLayout** (Unauthenticated)
- Centered card design
- System branding
- Auto-redirects if logged in

**AppLayout** (Authenticated)
- Collapsible sidebar navigation
- Top header with user avatar
- Dropdown menu with logout
- Breadcrumb navigation
- Responsive mobile sidebar (Sheet)

### Pages

**Dashboard** (`/dashboard`)
- 4 summary stat cards
- Quick action buttons
- Recent activity table
- Skeleton loaders for async data

**Admission** (`/admission`)
- DataTable with admissions
- Add new admission dialog
- Search and filter functionality
- Status badges
- Pagination-ready structure

**Charging** (`/charging`)
- Charges DataTable
- Add charge modal with patient selection
- Total and pending amount summaries
- Export to CSV button
- Status filtering

**Masterlist** (`/masterlist`)
- Patient master records
- Add/Edit patient forms
- Archive/Unarchive functionality
- Age calculation from DOB
- Search by name or ID

## 🔧 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🔐 Authentication Flow

1. User submits login form
2. Axios POST to `/api/auth/login` (currently mocked)
3. On success, token and user data stored in:
   - localStorage (`authToken`, `authUser`)
   - Zustand store
4. Axios interceptor attaches `Bearer {token}` to all requests
5. On 401 response, auto-logout and redirect to `/login`

## 🛣️ Routes

| Path | Access | Description |
|------|--------|-------------|
| `/` | Public | Redirects to `/dashboard` |
| `/login` | Guest only | Login page |
| `/register` | Guest only | Registration page |
| `/dashboard` | Protected | Dashboard overview |
| `/admission` | Protected | Admissions management |
| `/charging` | Protected | Billing and charges |
| `/masterlist` | Protected | Patient records |

## 📝 Mock Data

The application currently uses mock data for demonstration. To connect to a real API:

1. Update the `baseURL` in `/src/app/lib/axios.ts`
2. Replace mock API calls in page components with actual API endpoints
3. Adjust response data structures in `/src/app/types/index.ts` as needed

## 🎯 Key Features

- ✅ Fully typed with TypeScript
- ✅ Form validation with React Hook Form + Zod
- ✅ Toast notifications for user feedback
- ✅ Loading states on all async operations
- ✅ Empty states for tables
- ✅ Responsive design (mobile-friendly)
- ✅ Skeleton loaders
- ✅ Status badges
- ✅ Search and filter functionality
- ✅ Modal dialogs for forms
- ✅ Breadcrumb navigation

## 🔄 State Management

**Zustand Store** (`authStore.ts`)
```typescript
{
  user: User | null,
  token: string | null,
  isAuthenticated: boolean,
  login: (token, user) => void,
  logout: () => void
}
```

## 🎨 UI Components (Shadcn)

All UI components are from Shadcn/ui:
- Button, Input, Label, Textarea
- Card, Table, Dialog, Sheet
- Select, Badge, Avatar
- Dropdown Menu, Breadcrumb
- Skeleton, Toast (Sonner)

## 📱 Responsive Design

- Desktop: Full sidebar visible
- Mobile: Hamburger menu with Sheet component
- Collapsible sidebar on desktop
- Responsive tables and forms

## 🚦 Getting Started

1. Run the application
2. Navigate to `/login`
3. Enter any email and password (min 6 characters)
4. Explore the dashboard and features

## 📄 License

MIT

## 👤 Author

Hospital Management System - Built with ❤️ using React + TypeScript
