import React, { useState } from 'react';
import { ChevronDown, ChevronRight, MessageSquare, Plus, MoreHorizontal } from 'lucide-react';
import { STATUS_COLORS, PRIORITY_COLORS } from '../data/mockData';

export default function Board({ board, updateItem }) {
  return (
    <div style={{ marginBottom: '48px' }}>
      <div className="flex items-center gap-3" style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 600 }}>{board.title}</h1>
        <button style={{ color: 'var(--color-text-secondary)' }}><MoreHorizontal size={20} /></button>
      </div>

      <div className="flex-col gap-4">
        {board.groups.map(group => (
          <BoardGroup key={group.id} group={group} boardId={board.id} updateItem={updateItem} />
        ))}
      </div>
    </div>
  );
}

function BoardGroup({ group, boardId, updateItem }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div style={{ marginBottom: '24px' }}>
      <div className="group-header" style={{ color: group.color }}>
        <button onClick={() => setCollapsed(!collapsed)} style={{ color: 'inherit', display: 'flex', alignItems: 'center' }}>
          {collapsed ? <ChevronRight size={20} /> : <ChevronDown size={20} />}
        </button>
        <span>{group.title}</span>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginLeft: '8px', fontWeight: 400 }}>
          {group.items.length} {group.items.length === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      {!collapsed && (
        <table className="board-table">
          <thead>
            <tr>
              <th style={{ width: '40px', borderLeft: `6px solid ${group.color}` }}></th>
              <th style={{ width: '35%' }}>Item</th>
              <th style={{ width: '15%' }}>Person</th>
              <th style={{ width: '15%', textAlign: 'center' }}>Status</th>
              <th style={{ width: '15%' }}>Date</th>
              <th style={{ width: '15%', textAlign: 'center' }}>Priority</th>
            </tr>
          </thead>
          <tbody>
            {group.items.map(item => (
              <tr key={item.id}>
                <td style={{ borderLeft: `6px solid ${group.color}`, textAlign: 'center', color: 'var(--color-text-light)' }}>
                  <MessageSquare size={16} />
                </td>
                <td style={{ fontWeight: 500 }}>{item.name}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--color-text-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '10px' }}>
                      {item.assignee[0]}
                    </div>
                    <span>{item.assignee}</span>
                  </div>
                </td>
                <td style={{ padding: 0 }}>
                  <select 
                    className="status-pill"
                    style={{ backgroundColor: STATUS_COLORS[item.status] || STATUS_COLORS['Empty'], height: '100%', border: 'none', appearance: 'none', borderRadius: 0 }}
                    value={item.status}
                    onChange={(e) => updateItem(boardId, group.id, item.id, 'status', e.target.value)}
                  >
                    {Object.keys(STATUS_COLORS).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td style={{ color: 'var(--color-text-secondary)' }}>{item.date}</td>
                <td style={{ padding: 0 }}>
                  <select 
                    className="status-pill"
                    style={{ backgroundColor: PRIORITY_COLORS[item.priority] || PRIORITY_COLORS['None'], height: '100%', border: 'none', appearance: 'none', borderRadius: 0 }}
                    value={item.priority}
                    onChange={(e) => updateItem(boardId, group.id, item.id, 'priority', e.target.value)}
                  >
                    {Object.keys(PRIORITY_COLORS).map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </td>
              </tr>
            ))}
            <tr>
              <td style={{ borderLeft: `6px solid ${group.color}` }}></td>
              <td colSpan="5" style={{ padding: '8px 16px' }}>
                <button className="flex items-center gap-2" style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>
                  <Plus size={16} /> Add Item
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      )}
      
      {/* Progress Bar under table */}
      {!collapsed && group.items.length > 0 && (
        <div style={{ display: 'flex', height: '8px', borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px', overflow: 'hidden' }}>
          {/* We calculate percentages for statuses */}
          {Object.keys(STATUS_COLORS).map(status => {
            if (status === 'Empty') return null;
            const count = group.items.filter(i => i.status === status).length;
            if (count === 0) return null;
            const percentage = (count / group.items.length) * 100;
            return (
              <div 
                key={status} 
                style={{ width: `${percentage}%`, backgroundColor: STATUS_COLORS[status], transition: 'width 0.3s ease' }} 
                title={`${status}: ${count}`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
