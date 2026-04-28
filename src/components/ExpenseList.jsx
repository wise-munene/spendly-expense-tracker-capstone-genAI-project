import React, { useState } from 'react';
import { Trash2, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { CATEGORY_MAP } from '../data/constants';

const formatAmount = (n) =>
  'KES ' + Number(n).toLocaleString('en-KE', { minimumFractionDigits: 0 });

const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-KE', { day: 'numeric', month: 'short' });

export const ExpenseList = ({ expenses, onDelete }) => {
  const [expanded, setExpanded] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const handleDelete = (id) => {
    setDeleting(id);
    setTimeout(() => { onDelete(id); setDeleting(null); }, 300);
  };

  if (expenses.length === 0) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyIcon}><FileText size={32} /></div>
        <p style={styles.emptyTitle}>No expenses yet</p>
        <p style={styles.emptyText}>Add your first expense to get started</p>
      </div>
    );
  }

  // Group by date
  const grouped = expenses.reduce((acc, exp) => {
    const key = exp.date;
    if (!acc[key]) acc[key] = [];
    acc[key].push(exp);
    return acc;
  }, {});

  const sortedDates = Object.keys(grouped).sort((a, b) => new Date(b) - new Date(a));

  return (
    <div style={styles.list}>
      {sortedDates.map(date => (
        <div key={date} style={styles.group}>
          <div style={styles.dateHeader}>
            <span style={styles.dateLabel}>{formatDate(date)}</span>
            <span style={styles.dateLine} />
            <span style={styles.dateTotal}>
              {formatAmount(grouped[date].reduce((s, e) => s + Number(e.amount), 0))}
            </span>
          </div>

          {grouped[date].map((exp) => {
            const cat = CATEGORY_MAP[exp.category] || CATEGORY_MAP['other'];
            const isExpanded = expanded === exp.id;
            const isDeleting = deleting === exp.id;

            return (
              <div
                key={exp.id}
                style={{
                  ...styles.item,
                  opacity: isDeleting ? 0 : 1,
                  transform: isDeleting ? 'translateX(40px)' : 'none',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={styles.itemMain}>
                  {/* Category icon */}
                  <div style={{ ...styles.catIcon, background: cat.color + '18', border: `1px solid ${cat.color}30` }}>
                    <span style={{ fontSize: '18px' }}>{cat.icon}</span>
                  </div>

                  {/* Name + category */}
                  <div style={styles.itemInfo}>
                    <span style={styles.itemName}>{exp.name}</span>
                    <span style={{ ...styles.catTag, color: cat.color, background: cat.color + '15' }}>
                      {cat.label}
                    </span>
                  </div>

                  {/* Amount + actions */}
                  <div style={styles.itemRight}>
                    <span style={styles.amount}>{formatAmount(exp.amount)}</span>
                    <div style={styles.actions}>
                      {exp.note && (
                        <button
                          style={styles.iconBtn}
                          onClick={() => setExpanded(isExpanded ? null : exp.id)}
                          title="View note"
                        >
                          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      )}
                      <button
                        style={{ ...styles.iconBtn, ...styles.deleteBtn }}
                        onClick={() => handleDelete(exp.id)}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Note expansion */}
                {isExpanded && exp.note && (
                  <div style={styles.note} className="fade-in">
                    <span style={styles.noteLabel}>Note</span>
                    <span style={styles.noteText}>{exp.note}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const styles = {
  list: { display: 'flex', flexDirection: 'column', gap: '24px' },
  group: { display: 'flex', flexDirection: 'column', gap: '8px' },
  dateHeader: {
    display: 'flex', alignItems: 'center', gap: '10px',
    marginBottom: '4px',
  },
  dateLabel: { fontSize: '12px', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', whiteSpace: 'nowrap' },
  dateLine: { flex: 1, height: '1px', background: 'var(--border)' },
  dateTotal: { fontSize: '12px', fontWeight: 600, color: 'var(--text-2)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' },
  item: {
    background: 'var(--bg-2)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)', overflow: 'hidden',
  },
  itemMain: { display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px' },
  catIcon: {
    width: '42px', height: '42px', borderRadius: '10px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  itemInfo: { flex: 1, display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 },
  itemName: { fontSize: '14px', fontWeight: 600, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  catTag: { fontSize: '11px', fontWeight: 600, padding: '2px 8px', borderRadius: '20px', width: 'fit-content' },
  itemRight: { display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 },
  amount: { fontSize: '15px', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text)' },
  actions: { display: 'flex', gap: '6px' },
  iconBtn: {
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xs)', color: 'var(--text-2)',
    cursor: 'pointer', padding: '6px', display: 'flex', alignItems: 'center',
    transition: 'var(--transition)',
  },
  deleteBtn: { color: 'var(--red)' },
  note: { padding: '10px 16px 14px 70px', display: 'flex', gap: '8px', alignItems: 'flex-start' },
  noteLabel: { fontSize: '11px', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.05em', paddingTop: '1px' },
  noteText: { fontSize: '13px', color: 'var(--text-2)', lineHeight: 1.5 },
  empty: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', padding: '60px 20px', gap: '12px',
  },
  emptyIcon: { color: 'var(--text-3)', marginBottom: '4px' },
  emptyTitle: { fontSize: '16px', fontWeight: 700, color: 'var(--text-2)' },
  emptyText: { fontSize: '13px', color: 'var(--text-3)' },
};
