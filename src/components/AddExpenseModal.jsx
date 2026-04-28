import React, { useState } from 'react';
import { X } from 'lucide-react';
import { CATEGORIES } from '../data/constants';

const today = () => new Date().toISOString().split('T')[0];

const defaultForm = {
  name: '',
  amount: '',
  category: 'food',
  date: today(),
  note: '',
};

export const AddExpenseModal = ({ onAdd, onClose }) => {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      e.amount = 'Enter a valid amount';
    if (!form.date) e.date = 'Date is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onAdd({ ...form, amount: Number(form.amount) });
    onClose();
  };

  const set = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()} className="fade-up">
        {/* Header */}
        <div style={styles.header}>
          <span style={styles.title}>Add Expense</span>
          <button style={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Name */}
          <div style={styles.field}>
            <label style={styles.label}>What did you spend on?</label>
            <input
              style={{ ...styles.input, ...(errors.name ? styles.inputErr : {}) }}
              placeholder="e.g. Lunch at Java House"
              value={form.name}
              onChange={set('name')}
              autoFocus
            />
            {errors.name && <span style={styles.err}>{errors.name}</span>}
          </div>

          {/* Amount */}
          <div style={styles.field}>
            <label style={styles.label}>Amount (KES)</label>
            <input
              style={{ ...styles.input, ...styles.amountInput, ...(errors.amount ? styles.inputErr : {}) }}
              placeholder="0"
              type="number"
              min="0"
              step="0.01"
              value={form.amount}
              onChange={set('amount')}
            />
            {errors.amount && <span style={styles.err}>{errors.amount}</span>}
          </div>

          {/* Category */}
          <div style={styles.field}>
            <label style={styles.label}>Category</label>
            <div style={styles.categoryGrid}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  style={{
                    ...styles.catBtn,
                    ...(form.category === cat.id ? {
                      background: cat.color + '22',
                      borderColor: cat.color,
                      color: cat.color,
                    } : {})
                  }}
                  onClick={() => setForm(prev => ({ ...prev, category: cat.id }))}
                >
                  <span>{cat.icon}</span>
                  <span style={styles.catLabel}>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Date */}
          <div style={styles.field}>
            <label style={styles.label}>Date</label>
            <input
              style={{ ...styles.input, ...(errors.date ? styles.inputErr : {}) }}
              type="date"
              value={form.date}
              onChange={set('date')}
              max={today()}
            />
            {errors.date && <span style={styles.err}>{errors.date}</span>}
          </div>

          {/* Note */}
          <div style={styles.field}>
            <label style={styles.label}>Note <span style={{ color: 'var(--text-3)' }}>(optional)</span></label>
            <input
              style={styles.input}
              placeholder="Any extra details..."
              value={form.note}
              onChange={set('note')}
            />
          </div>

          {/* Actions */}
          <div style={styles.actions}>
            <button type="button" style={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" style={styles.submitBtn}>Add Expense</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.7)',
    backdropFilter: 'blur(8px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000, padding: '16px',
  },
  modal: {
    background: 'var(--bg-2)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    width: '100%', maxWidth: '520px',
    maxHeight: '90vh', overflowY: 'auto',
  },
  header: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '20px 24px 16px',
    borderBottom: '1px solid var(--border)',
  },
  title: { fontSize: '18px', fontWeight: 700, color: 'var(--text)' },
  closeBtn: {
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xs)', color: 'var(--text-2)',
    cursor: 'pointer', padding: '6px', display: 'flex', alignItems: 'center',
    transition: 'var(--transition)',
  },
  form: { padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '20px' },
  field: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '13px', fontWeight: 600, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.05em' },
  input: {
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)', color: 'var(--text)',
    padding: '12px 16px', fontSize: '15px', outline: 'none',
    transition: 'var(--transition)', width: '100%',
  },
  inputErr: { borderColor: 'var(--red)' },
  amountInput: { fontSize: '22px', fontWeight: 700, fontFamily: 'var(--font-mono)' },
  err: { fontSize: '12px', color: 'var(--red)' },
  categoryGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px',
  },
  catBtn: {
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)', color: 'var(--text-2)',
    cursor: 'pointer', padding: '10px 6px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
    transition: 'var(--transition)', fontSize: '18px',
  },
  catLabel: { fontSize: '10px', fontWeight: 600, textAlign: 'center', lineHeight: 1.2 },
  actions: { display: 'flex', gap: '12px', justifyContent: 'flex-end', paddingTop: '4px' },
  cancelBtn: {
    background: 'transparent', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)', color: 'var(--text-2)',
    cursor: 'pointer', padding: '12px 24px', fontSize: '14px', fontWeight: 600,
    fontFamily: 'var(--font-display)', transition: 'var(--transition)',
  },
  submitBtn: {
    background: 'var(--accent)', border: 'none',
    borderRadius: 'var(--radius-sm)', color: '#0a0a0a',
    cursor: 'pointer', padding: '12px 28px', fontSize: '14px', fontWeight: 700,
    fontFamily: 'var(--font-display)', transition: 'var(--transition)',
  },
};
