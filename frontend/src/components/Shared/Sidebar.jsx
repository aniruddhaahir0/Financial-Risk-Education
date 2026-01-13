import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Brain, 
  Briefcase, 
  TrendingUp, 
  User 
} from 'lucide-react';
import './Shared.css';

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/risk-analysis', icon: Brain, label: 'Risk Analysis' },
    { path: '/portfolio', icon: Briefcase, label: 'Portfolio' },
    { path: '/market-data', icon: TrendingUp, label: 'Market Data' },
    { path: '/profile', icon: User, label: 'Profile' }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`
            }
          >
            <item.icon size={22} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;