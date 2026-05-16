# Setup Guide - Hospital Management System

## Quick Start

This project is **ready to run** with all dependencies already installed!

### Running the Application

```bash
# Start the development server
npm run dev
```

Then open your browser and navigate to the local development URL shown in the terminal.

## First Time Login

1. Navigate to `/login`
2. Enter **any email** and **any password** (minimum 6 characters)
3. Click "Sign in"
4. You'll be redirected to the dashboard

**Example credentials:**
- Email: `admin@hospital.com`
- Password: `password123`

> Note: Currently using mock authentication. Any valid email format with 6+ character password will work.

## Project Overview

### Tech Stack
- ✅ React 18 + Vite
- ✅ TypeScript
- ✅ Tailwind CSS v4
- ✅ Shadcn/ui Components
- ✅ React Router v7
- ✅ Zustand (State Management)
- ✅ React Hook Form + Zod
- ✅ Axios
- ✅ Lucide React Icons

### Available Routes

| Route | Description | Access |
|-------|-------------|--------|
| `/login` | Login page | Guest only |
| `/register` | Registration page | Guest only |
| `/dashboard` | Dashboard overview | Protected |
| `/admission` | Patient admissions | Protected |
| `/charging` | Billing & charges | Protected |
| `/masterlist` | Patient records | Protected |

## Features

### 🔐 Authentication
- JWT-based auth (mocked)
- Auto-logout on 401
- Protected routes
- Token stored in localStorage

### 📊 Dashboard
- Summary statistics cards
- Recent activity table
- Quick action buttons
- Responsive layout

### 🏥 Admission Management
- Add new admissions
- Search & filter
- Status tracking
- Modal forms

### 💳 Charging/Billing
- Add patient charges
- View all charges
- Filter by status
- Total summaries
- Export functionality

### 👥 Patient Masterlist
- Complete patient records
- Add/Edit patients
- Archive functionality
- Age calculation
- Search by name/ID

## Connecting to Real API

Currently, the app uses mock data. To connect to a real backend:

### 1. Update Axios Base URL

Edit `/src/app/lib/axios.ts`:

```typescript
const axiosInstance = axios.create({
  baseURL: 'https://your-api-url.com/api', // Change this
  // ...
});
```

### 2. Update API Endpoints

In each page component, replace mock API calls:

**Before (Mock):**
```typescript
await new Promise((resolve) => setTimeout(resolve, 1000));
const mockUser = { ... };
```

**After (Real API):**
```typescript
const response = await axiosInstance.post('/auth/login', data);
const user = response.data.user;
```

### 3. Update Type Definitions

Adjust types in `/src/app/types/index.ts` to match your API response structure.

## Project Structure

```
src/app/
├── components/
│   ├── ui/              # Shadcn components (pre-installed)
│   ├── layout/          # Layout components
│   └── shared/          # Shared components
├── pages/               # Page components
│   ├── auth/
│   ├── dashboard/
│   ├── admission/
│   ├── charging/
│   └── masterlist/
├── routes/              # Routing configuration
├── store/               # Zustand stores
├── lib/                 # Utilities & configs
└── types/               # TypeScript types
```

## Development Tips

### Adding New Pages

1. Create component in `/src/app/pages/your-feature/`
2. Add route in `/src/app/routes/index.tsx`
3. Add navigation link in `/src/app/components/layout/Sidebar.tsx`

### Adding Shadcn Components

All major Shadcn components are already installed. If you need more:

```bash
npx shadcn@latest add [component-name]
```

### Form Validation

Use React Hook Form + Zod pattern (see LoginPage.tsx for reference):

```typescript
const schema = z.object({
  field: z.string().min(1, 'Required'),
});

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(schema),
});
```

## Environment Variables

For production, create `.env` file:

```env
VITE_API_URL=https://your-api-url.com
VITE_APP_NAME=Hospital Management System
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Building for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build
npm run preview
```

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173 (default Vite port)
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5173 | xargs kill
```

### Clear Cache
```bash
# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Support

For issues or questions:
1. Check the main README.md
2. Review component examples in `/src/app/pages/`
3. Check Shadcn/ui documentation: https://ui.shadcn.com

## Next Steps

1. ✅ Run the app with `npm run dev`
2. ✅ Login with any credentials
3. ✅ Explore all features
4. 🔧 Connect to your backend API
5. 🎨 Customize colors in `/src/styles/theme.css`
6. 📱 Test responsive design
7. 🚀 Deploy to production

---

**Happy coding! 🎉**
