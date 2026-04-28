import React from 'react';
import { TrendingUp, TrendingDown, Receipt, Tag } from 'lucide-react';
import { CATEGORY_MAP } from '../data/constants';

const formatKES = (n) => 'KES ' + Number(n).toLocaleString('en-KE');

export const StatsCards = ({ expenses, total, prevTotal, categoryBreakdown }) => {
  const count = expenses.length;

  // Top category
  const topCatId = Object.entries(categoryBreakdown).sort((a, b) => b[1] - a[1])[0]?.[0];
  const topCat = topCatId ? CATEGORY_MAP[topCatId] : null;

  // Month-over-month diff
  const diff = total - prevTotal;
  const diffPct = prevTotal > 0 ? ((diff / prevTotal) * 100).toFixed(1) : null;
  const isUp = diff > 0;

  const cards = [
    {
      label: 'Total Spent',
      value: formatKES(total),
      icon: <Receipt size={18} />,
      accent: 'var(--accent)',
      sub: diffPct !== null
        ? `${isUp ? '+' : ''}${diffPct}% vs last month`
        : 'First month tracked',
      subColor: isUp ? 'var(--red)' : 'var(--teal)',
      subIcon: isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />,
    },
    {
      label: 'Transactions',
      value: count,
      icon: <Tag size={18} />,
      accent: 'var(--blue)',
      sub: count === 1 ? '1 expense logged' : `${count} expenses logged`,
      subColor: 'var(--text-3)',
    },
    {
      label: 'Top Category',
      value: topCat ? `${topCat.icon} ${topCat.label}` : '—',
      icon: null,
      accent: topCat?.color || 'var(--text-3)',
      sub: topCat ? formatKES(categoryBreakdown[topCatId]) : 'No data yet',
      subColor: 'var(--text-3)',
    },
    {
      label: 'Daily Average',
      value: count > 0 ? formatKES(Math.round(total / new Date().getDate())) : '—',
      icon: null,
      accent: 'var(--orange)',
      sub: 'Based on days elapsed',
      subColor: 'var(--text-3)',
    },
  ];

  return (
    <div style={styles.grid}>
      {cards.map((card, i) => (
        <div key={i} style={{ ...styles.card, animationDelay: `${i * 0.08}s` }} className="fade-up">
          <div style={styles.cardTop}>
            <span style={styles.cardLabel}>{card.label}</span>
            {card.icon && (
              <div style={{ ...styles.cardIcon, color: card.accent, background: card.accent + '15' }}>
                {card.icon}
              </div>
            )}
          </div>
          <span style={{ ...styles.cardValue, color: i === 0 ? card.accent : 'var(--text)' }}>
            {card.value}
          </span>
          <div style={{ ...styles.cardSub, color: card.subColor }}>
            {card.subIcon && card.subIcon}
            <span>{card.sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px',
  },
  card: {
    background: 'var(--bg-2)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '18px',
    display: 'flex', flexDirection: 'column', gap: '8px',
  },
  cardTop: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  cardLabel: { fontSize: '11px', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em' },
  cardIcon: { padding: '6px', borderRadius: '8px', display: 'flex', alignItems: 'center' },
  cardValue: { fontSize: '20px', fontWeight: 800, fontFamily: 'var(--font-mono)', lineHeight: 1.2 },
  cardSub: { fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 500 },
};
