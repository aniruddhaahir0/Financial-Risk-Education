import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { LogOut, User, Bell } from 'lucide-react';
import './Shared.css';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-left">
          <h1 className="navbar-title">Financial Risk Education</h1>
        </div>
        
        <div className="navbar-right">
          <button className="icon-button">
            <Bell size={20} />
          </button>
          
          <div className="user-menu">
            <div className="user-info">
              <User size={20} />
              <span className="user-name">{user?.name}</span>
            </div>
            
            <button onClick={logout} className="logout-button">
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;