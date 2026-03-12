import React from 'react';
import { Home, Library, Video, Settings, User } from 'lucide-react';
import { ROLES } from '../data/mockData';

export default function Sidebar({ role, setRole }) {
  const navItems = [
    { label: 'Overview', icon: Home, roles: [ROLES.HEAD] },
    { label: 'Acquisitions', icon: Library, roles: [ROLES.HEAD, ROLES.LIBRARIAN] },
    { label: 'AV Equipment', icon: Video, roles: [ROLES.HEAD, ROLES.AV] }
  ];

  return (
    <aside className="sidebar">
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.2rem', color: 'var(--color-primary)' }}>LRC Manager</h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '4px' }}>Project tracking</p>
      </div>

      <div style={{ paddingBottom: '24px', borderBottom: '1px solid var(--color-border-light)' }}>
        <label style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
          Simulate Role
        </label>
        <select 
          value={role} 
          onChange={(e) => setRole(e.target.value)}
          style={{ width: '100%', cursor: 'pointer', backgroundColor: 'var(--color-bg-hover)', border: 'none', fontWeight: 500 }}
        >
          {Object.values(ROLES).map(r => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      <nav style={{ flex: 1, marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {navItems.map(item => {
          if (!item.roles.includes(role)) return null;
          const Icon = item.icon;
          return (
            <button key={item.label} className="flex items-center gap-3" style={{ padding: '8px 12px', borderRadius: '4px', textAlign: 'left', color: 'var(--color-text-main)' }}>
              <Icon size={18} color="var(--color-text-secondary)" />
              <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--color-border-light)' }}>
        <button className="flex items-center gap-3" style={{ padding: '8px 12px', width: '100%', textAlign: 'left', color: 'var(--color-text-secondary)' }}>
          <Settings size={18} />
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Settings</span>
        </button>
        <div className="flex items-center gap-3" style={{ padding: '8px 12px', marginTop: '8px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <User size={16} />
          </div>
          <div className="flex-col">
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Guest User</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>{role}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
