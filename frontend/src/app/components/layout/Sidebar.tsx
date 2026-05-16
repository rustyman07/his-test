import { NavLink } from 'react-router';
import { 
  LayoutDashboard, 
  UserPlus, 
  CreditCard, 
  Users,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/button';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admission', icon: UserPlus, label: 'Admission' },
  { to: '/charging', icon: CreditCard, label: 'Charging' },
  { to: '/masterlist', icon: Users, label: 'Masterlist' },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={cn(
        'bg-slate-900 text-white h-screen flex flex-col transition-all duration-300 border-r border-slate-800',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="p-4 flex items-center justify-between border-b border-slate-800">
        {!collapsed && (
          <h2 className="font-bold text-lg truncate">HMS</h2>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className={cn(
            'text-white hover:bg-slate-800 hover:text-white',
            collapsed && 'mx-auto'
          )}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      <nav className="flex-1 p-2 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
                'hover:bg-slate-800',
                isActive && 'bg-slate-800 text-white',
                !isActive && 'text-slate-300',
                collapsed && 'justify-center'
              )
            }
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className={cn('text-xs text-slate-400', collapsed && 'text-center')}>
          {collapsed ? 'v1.0' : 'Version 1.0.0'}
        </div>
      </div>
    </aside>
  );
}
