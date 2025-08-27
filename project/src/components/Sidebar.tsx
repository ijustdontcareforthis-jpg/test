import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  Truck,
  Package,
  ShoppingCart,
  Calculator,
  FileText,
  Receipt,
  BarChart3,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Company Setup', path: '/company-setup', icon: Building2 },
    { name: 'Employees', path: '/employees', icon: Users },
    { name: 'Suppliers', path: '/suppliers', icon: Truck },
    { name: 'Inventory', path: '/inventory', icon: Package },
    { name: 'Sales', path: '/sales', icon: ShoppingCart },
    { name: 'Accounting', path: '/accounting', icon: Calculator },
    { name: 'Invoices', path: '/invoices', icon: FileText },
    { name: 'Taxes', path: '/taxes', icon: Receipt },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
  ];

  return (
    <div className={`fixed left-0 top-0 h-full bg-slate-900 text-white transition-all duration-300 z-40 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700">
        {!collapsed && (
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              ERP
            </div>
            <span className="ml-2 text-lg font-semibold">System</span>
          </div>
        )}
        <button
          onClick={onToggle}
          className="p-1 rounded-md hover:bg-slate-700 transition-colors"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-6">
        <div className="px-3">
          {!collapsed && <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">Main</p>}
        </div>
        
        <ul className="space-y-1 px-3">
          {menuItems.slice(0, 1).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                  title={collapsed ? item.name : undefined}
                >
                  <Icon size={18} />
                  {!collapsed && <span className="ml-3">{item.name}</span>}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="px-3 mt-6">
          {!collapsed && <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">Operations</p>}
        </div>
        
        <ul className="space-y-1 px-3">
          {menuItems.slice(1, 6).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                  title={collapsed ? item.name : undefined}
                >
                  <Icon size={18} />
                  {!collapsed && <span className="ml-3">{item.name}</span>}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="px-3 mt-6">
          {!collapsed && <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">Finance</p>}
        </div>
        
        <ul className="space-y-1 px-3">
          {menuItems.slice(6).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                  title={collapsed ? item.name : undefined}
                >
                  <Icon size={18} />
                  {!collapsed && <span className="ml-3">{item.name}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;