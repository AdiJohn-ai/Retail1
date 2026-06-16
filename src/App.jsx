import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Main Layout Routes */}
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            {/* Client/Admin Common Dashboard */}
            <Route path="dashboard" element={
              <ProtectedRoute allowedRoles={['client', 'admin']}>
                <Dashboard />
              </ProtectedRoute>
            } />
            
            {/* Admin-only User Directory */}
            <Route path="admin/users" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <UserManagement />
              </ProtectedRoute>
            } />

            {/* Placeholder routes for future dataset uploads and transformations */}
            <Route path="upload" element={
              <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
                <h2 style={{ marginBottom: '10px' }}>Upload Datasets</h2>
                <p style={{ color: '#94a3b8' }}>Dataset upload features are ready to be integrated with the backend API.</p>
              </div>
            } />
            <Route path="transform" element={
              <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
                <h2 style={{ marginBottom: '10px' }}>Transform & Clean</h2>
                <p style={{ color: '#94a3b8' }}>Row previewing and database grouping features are ready to be integrated with the backend API.</p>
              </div>
            } />
          </Route>

          {/* Catch-all Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
