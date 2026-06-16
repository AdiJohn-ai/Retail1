import React, { useContext, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  BarChart3, 
  Upload, 
  Settings, 
  Users, 
  LogOut, 
  User as UserIcon, 
  Menu, 
  X, 
  ShieldAlert, 
  Activity 
} from 'lucide-react';

const Layout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: BarChart3, roles: ['client', 'admin'] },
    { name: 'Upload Data', path: '/upload', icon: Upload, roles: ['client'] },
    { name: 'Transform Dataset', path: '/transform', icon: Settings, roles: ['client'] },
    { name: 'Manage Users', path: '/admin/users', icon: Users, roles: ['admin'] },
  ];

  const filteredMenuItems = menuItems.filter(item => item.roles.includes(user?.role));

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f9fafb', color: '#1e1b4b' }}>
      
      {/* Sidebar - Desktop */}
      <aside style={{
        width: '260px',
        backgroundColor: '#ffffff',
        borderRight: '1px solid #e5e7eb',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        zIndex: 10,
        transition: 'transform 0.3s ease'
      }} className="desktop-sidebar">
        
        {/* Logo Section */}
        <div style={{
          height: '70px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '0 24px',
          borderBottom: '1px solid #e5e7eb'
        }}>
          <Activity size={26} color="#7c3aed" style={{ filter: 'drop-shadow(0 0 8px rgba(124, 58, 237, 0.3))' }} />
          <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '1px', color: '#1e1b4b' }}>
            ANALYX<span style={{ color: '#7c3aed' }}>.</span>
          </span>
        </div>

        {/* User Info Card in Sidebar */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid #f3f4f6',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: user?.role === 'admin' ? '#f5f3ff' : '#ede9fe',
            border: `1px solid ${user?.role === 'admin' ? '#c4b5fd' : '#a78bfa'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#7c3aed'
          }}>
            {user?.role === 'admin' ? <ShieldAlert size={18} /> : <UserIcon size={18} />}
          </div>
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#1e1b4b' }}>{user?.username}</h4>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              color: '#7c3aed'
            }}>
              {user?.role}
            </span>
          </div>
        </div>

        {/* Menu Items */}
        <nav style={{ flex: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filteredMenuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                <IconComponent size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Logout */}
        <div style={{ padding: '20px 16px', borderTop: '1px solid #f3f4f6' }}>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '10px',
              border: 'none',
              background: '#fef2f2',
              color: '#dc2626',
              cursor: 'pointer',
              fontWeight: 600,
              fontFamily: 'inherit',
              fontSize: '0.9rem',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#fee2e2'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#fef2f2'; }}
          >
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div style={{
        flex: 1,
        paddingLeft: '260px', /* Leave space for sidebar */
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        transition: 'padding-left 0.3s ease'
      }} className="main-wrapper">
        
        {/* Top Navbar */}
        <header style={{
          height: '70px',
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 32px',
          position: 'sticky',
          top: 0,
          zIndex: 8
        }}>
          {/* Section Title */}
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '0.5px', color: '#1e1b4b' }}>
              {location.pathname.startsWith('/admin') ? 'ADMINISTRATION' : 'DATA ANALYSIS DASHBOARD'}
            </h2>
          </div>

          {/* Quick Stats or Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{
              fontSize: '0.8rem',
              color: '#6b7280',
              backgroundColor: '#f9fafb',
              padding: '6px 12px',
              borderRadius: '20px',
              border: '1px solid #e5e7eb'
            }}>
              System Status: <span style={{ color: '#059669', fontWeight: 600 }}>● Online</span>
            </span>
          </div>
        </header>

        {/* Inner Content page */}
        <main style={{ flex: 1, padding: '32px', maxWidth: '1400px', width: '100%', margin: '0 auto' }}>
          <Outlet />
        </main>
      </div>

      {/* CSS overrides for responsive layout */}
      <style>{`
        @media (max-width: 1024px) {
          .desktop-sidebar {
            transform: translateX(-100%);
          }
          .main-wrapper {
            padding-left: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Layout;
