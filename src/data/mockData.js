export const ROLES = {
  HEAD: 'Library Head',
  LIBRARIAN: 'Librarian',
  AV: 'Audio Visual Personnel'
};

export const STATUS_COLORS = {
  'Working on it': 'var(--status-working)',
  'Done': 'var(--status-done)',
  'Stuck': 'var(--status-stuck)',
  'Waiting': 'var(--status-waiting)',
  'Empty': 'var(--status-default)'
};

export const PRIORITY_COLORS = {
  'High': 'var(--priority-high)',
  'Medium': 'var(--priority-medium)',
  'Low': 'var(--priority-low)',
  'None': 'var(--status-default)'
};

export const initialBoards = [
  {
    id: 'b1',
    title: 'Acquisitions & Cataloging',
    allowedRoles: [ROLES.HEAD, ROLES.LIBRARIAN],
    groups: [
      {
        id: 'g1',
        title: 'New Books - March',
        color: '#579bfc',
        items: [
          { id: 'i1', name: 'Order "The Great Gatsby" copies', assignee: 'Jane (Lib)', status: 'Working on it', date: 'Mar 15, 2026', priority: 'High' },
          { id: 'i2', name: 'Catalog "Introduction to Algorithms"', assignee: 'Bob (Lib)', status: 'Done', date: 'Mar 12, 2026', priority: 'Medium' },
          { id: 'i3', name: 'Vendor follow-up for Sci-Fi batch', assignee: 'Jane (Lib)', status: 'Stuck', date: 'Mar 18, 2026', priority: 'High' }
        ]
      },
      {
        id: 'g2',
        title: 'Requests Pending',
        color: '#a25ddc',
        items: [
          { id: 'i4', name: 'Professor Smith - Chemistry Journals', assignee: 'Unassigned', status: 'Waiting', date: 'Mar 20, 2026', priority: 'High' },
          { id: 'i5', name: 'Student requested Graphic Novels', assignee: 'Bob (Lib)', status: 'Working on it', date: 'Apr 01, 2026', priority: 'Low' }
        ]
      }
    ]
  },
  {
    id: 'b2',
    title: 'AV Equipment & Maintenance',
    allowedRoles: [ROLES.HEAD, ROLES.AV],
    groups: [
      {
        id: 'g3',
        title: 'Event Setups',
        color: '#fdab3d',
        items: [
          { id: 'i6', name: 'Setup Projector - Room 101 Lecture', assignee: 'Mike (AV)', status: 'Working on it', date: 'Mar 14, 2026', priority: 'High' },
          { id: 'i7', name: 'Microphone test for Guest Speaker', assignee: 'Mike (AV)', status: 'Done', date: 'Mar 12, 2026', priority: 'Medium' }
        ]
      },
      {
        id: 'g4',
        title: 'Equipment Maintenance',
        color: '#e2445c',
        items: [
          { id: 'i8', name: 'Fix faulty HDMI cables in Lab B', assignee: 'Sarah (AV)', status: 'Stuck', date: 'Mar 15, 2026', priority: 'Low' },
          { id: 'i9', name: 'Quarterly Projector Bulb Check', assignee: 'Mike (AV)', status: 'Waiting', date: 'Mar 30, 2026', priority: 'Medium' }
        ]
      }
    ]
  }
];
