import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  Users, 
  UserPlus, 
  ShieldAlert, 
  Trash2, 
  ToggleLeft, 
  ToggleRight, 
  CheckCircle, 
  XCircle, 
  AlertCircle 
} from 'lucide-react';

const UserManagement = () => {
  const { usersList, suspendUser, deleteUser, createUser } = useContext(AuthContext);
  
  // Create user form state
  const [newUsername, setNewUsername] = useState('');
  const [newRole, setNewRole] = useState('client');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleAddUser = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!newUsername.trim()) {
      setError('Username is required.');
      return;
    }

    try {
      createUser(newUsername.trim(), newRole);
      setSuccess(`Account '${newUsername}' created successfully! Password hint: ${newUsername}123`);
      setNewUsername('');
    } catch (err) {
      setError(err.message || 'Failed to create user.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Introduction banner */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '6px' }}>
          User Account Management
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          As an Administrator, you can monitor system users, suspend client stores, or provision new accounts.
        </p>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start' }}>
        
        {/* Table of Users */}
        <div className="glass-card" style={{ flex: '2 1 600px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Users size={22} color="#6366f1" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>System User Directory</h3>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <th style={{ padding: '12px 16px', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700 }}>Username</th>
                  <th style={{ padding: '12px 16px', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700 }}>Role</th>
                  <th style={{ padding: '12px 16px', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700 }}>Status</th>
                  <th style={{ padding: '12px 16px', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {usersList.map((usr) => (
                  <tr key={usr.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.03)', transition: 'background-color 0.2s ease' }} 
                      onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.01)'; }}
                      onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
                    
                    {/* Username */}
                    <td style={{ padding: '16px', fontWeight: 600, fontSize: '0.9rem' }}>
                      {usr.username}
                    </td>

                    {/* Role */}
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: usr.role === 'admin' ? '#c084fc' : '#818cf8',
                        backgroundColor: usr.role === 'admin' ? 'rgba(168, 85, 247, 0.08)' : 'rgba(99, 102, 241, 0.08)',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        border: `1px solid ${usr.role === 'admin' ? 'rgba(168, 85, 247, 0.1)' : 'rgba(99, 102, 241, 0.1)'}`
                      }}>
                        {usr.role}
                      </span>
                    </td>

                    {/* Status */}
                    <td style={{ padding: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                        {usr.status === 'active' ? (
                          <>
                            <CheckCircle size={14} color="#14b8a6" />
                            <span style={{ color: '#14b8a6', fontWeight: 500 }}>Active</span>
                          </>
                        ) : (
                          <>
                            <XCircle size={14} color="#f43f5e" />
                            <span style={{ color: '#f43f5e', fontWeight: 500 }}>Suspended</span>
                          </>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td style={{ padding: '16px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '10px' }}>
                        
                        {/* Suspend Toggle */}
                        {usr.role !== 'admin' && (
                          <button
                            onClick={() => suspendUser(usr.id)}
                            title={usr.status === 'active' ? 'Suspend Account' : 'Activate Account'}
                            style={{
                              border: 'none',
                              background: 'none',
                              cursor: 'pointer',
                              color: usr.status === 'active' ? '#eab308' : '#14b8a6',
                              display: 'flex',
                              alignItems: 'center',
                              padding: '6px',
                              borderRadius: '6px',
                              backgroundColor: usr.status === 'active' ? 'rgba(234, 179, 8, 0.06)' : 'rgba(20, 184, 166, 0.06)',
                              transition: 'all 0.2s ease'
                            }}
                            onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; }}
                            onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                          >
                            {usr.status === 'active' ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                          </button>
                        )}

                        {/* Delete User */}
                        {usr.role !== 'admin' && (
                          <button
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to permanently delete user '${usr.username}'?`)) {
                                deleteUser(usr.id);
                              }
                            }}
                            title="Delete User"
                            style={{
                              border: 'none',
                              background: 'none',
                              cursor: 'pointer',
                              color: '#f43f5e',
                              display: 'flex',
                              alignItems: 'center',
                              padding: '6px',
                              borderRadius: '6px',
                              backgroundColor: 'rgba(244, 63, 94, 0.06)',
                              transition: 'all 0.2s ease'
                            }}
                            onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; }}
                            onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                        
                        {usr.role === 'admin' && (
                          <span style={{ fontSize: '0.8rem', color: '#64748b', fontStyle: 'italic' }}>Protected</span>
                        )}

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Provision User Account Form */}
        <div className="glass-card" style={{ flex: '1 1 340px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <UserPlus size={22} color="#a855f7" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Provision User Account</h3>
          </div>

          {error && (
            <div style={{
              display: 'flex',
              gap: '8px',
              backgroundColor: 'rgba(244, 63, 94, 0.08)',
              border: '1px solid rgba(244, 63, 94, 0.2)',
              color: '#f43f5e',
              padding: '12px',
              borderRadius: '8px',
              fontSize: '0.85rem'
            }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div style={{
              display: 'flex',
              gap: '8px',
              backgroundColor: 'rgba(20, 184, 166, 0.08)',
              border: '1px solid rgba(20, 184, 166, 0.2)',
              color: '#14b8a6',
              padding: '12px',
              borderRadius: '8px',
              fontSize: '0.85rem'
            }}>
              <CheckCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleAddUser} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Username */}
            <div className="input-group" style={{ margin: 0 }}>
              <label className="input-label">Username</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. shop_owner_bafoussam"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                required
              />
            </div>

            {/* Role */}
            <div className="input-group" style={{ margin: 0 }}>
              <label className="input-label">System Role</label>
              <select
                className="input-field"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                style={{ appearance: 'none', background: 'rgba(255,255,255,0.03)' }}
              >
                <option value="client" style={{ background: '#0b0f19' }}>Client (Data Analyst)</option>
                <option value="admin" style={{ background: '#0b0f19' }}>Administrator</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>
              Create Account
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};

export default UserManagement;
