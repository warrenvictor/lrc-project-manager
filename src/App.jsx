import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Board from './components/Board'
import { ROLES, initialBoards } from './data/mockData'

function App() {
  const [role, setRole] = useState(ROLES.HEAD);
  const [boards, setBoards] = useState(initialBoards);

  // Filter boards based on role
  const visibleBoards = boards.filter(b => b.allowedRoles.includes(role));

  const updateItem = (boardId, groupId, itemId, field, value) => {
    setBoards(prevBoards => {
      const newBoards = [...prevBoards];
      const boardIndex = newBoards.findIndex(b => b.id === boardId);
      const groupIndex = newBoards[boardIndex].groups.findIndex(g => g.id === groupId);
      const itemIndex = newBoards[boardIndex].groups[groupIndex].items.findIndex(i => i.id === itemId);
      
      newBoards[boardIndex].groups[groupIndex].items[itemIndex] = {
        ...newBoards[boardIndex].groups[groupIndex].items[itemIndex],
        [field]: value
      };
      
      return newBoards;
    });
  };

  return (
    <div className="app-container">
      <Sidebar role={role} setRole={setRole} />
      <div className="main-content">
        <header className="top-bar">
          <div className="flex items-center gap-4">
            <h2 style={{ fontSize: '1.4rem', fontWeight: 600 }}>Workspace</h2>
            <select style={{ backgroundColor: 'white', border: '1px solid var(--color-border)', borderRadius: '4px', padding: '4px 8px' }}>
              <option>Main Board</option>
            </select>
          </div>
          <div className="flex items-center gap-4">
            <button style={{ padding: '6px 12px', backgroundColor: 'var(--color-primary)', color: 'white', borderRadius: '4px', fontWeight: 500, fontSize: '0.9rem' }}>
              Invite / Members
            </button>
          </div>
        </header>

        <div className="board-container">
          {visibleBoards.map(board => (
            <Board key={board.id} board={board} updateItem={updateItem} />
          ))}
          {visibleBoards.length === 0 && (
            <div style={{ textAlign: 'center', marginTop: '100px', color: 'var(--color-text-secondary)' }}>
              <h3>No boards accessible for the current role.</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
