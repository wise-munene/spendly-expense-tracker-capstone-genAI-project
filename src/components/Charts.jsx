import React, { useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import { CATEGORIES } from '../data/constants';

const formatKES = (n) => 'KES ' + Number(n).toLocaleString('en-KE');
const formatShort = (n) => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : n;

// Custom tooltip for pie
const PieTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={tooltipStyle}>
      <span style={{ color: d.payload.color }}>{d.payload.icon} {d.name}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{formatKES(d.value)}</span>
    </div>
  );
};

// Custom tooltip for bar
const BarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={tooltipStyle}>
      <span style={{ color: 'var(--text-2)' }}>Day {label}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{formatKES(payload[0].value)}</span>
    </div>
  );
};

const tooltipStyle = {
  background: 'var(--bg-3)',
  border: '1px solid var(--border)',
  borderRadius: '8px',
  padding: '10px 14px',
  fontSize: '13px',
  color: 'var(--text)',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
};

export const Charts = ({ expenses, categoryBreakdown, dailyBreakdown, daysInMonth }) => {
  const [activeTab, setActiveTab] = useState('pie');

  // Pie chart data
  const pieData = CATEGORIES
    .map(cat => ({
      name: cat.label,
      value: categoryBreakdown[cat.id] || 0,
      color: cat.color,
      icon: cat.icon,
    }))
    .filter(d => d.value > 0);

  // Bar chart data — all days of month
  const barData = Array.from({ length: daysInMonth }, (_, i) => ({
    day: i + 1,
    amount: dailyBreakdown[i + 1] || 0,
  }));

  const hasData = expenses.length > 0;

  return (
    <div style={styles.container}>
      {/* Tab switcher */}
      <div style={styles.tabs}>
        <button
          style={{ ...styles.tab, ...(activeTab === 'pie' ? styles.tabActive : {}) }}
          onClick={() => setActiveTab('pie')}
        >By Category</button>
        <button
          style={{ ...styles.tab, ...(activeTab === 'bar' ? styles.tabActive : {}) }}
          onClick={() => setActiveTab('bar')}
        >Daily Spend</button>
      </div>

      {!hasData ? (
        <div style={styles.empty}>No data to display</div>
      ) : activeTab === 'pie' ? (
        <div style={styles.pieWrap}>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div style={styles.legend}>
            {pieData.map((d, i) => (
              <div key={i} style={styles.legendItem}>
                <div style={{ ...styles.legendDot, background: d.color }} />
                <span style={styles.legendLabel}>{d.icon} {d.name}</span>
                <span style={styles.legendAmount}>{formatKES(d.value)}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={styles.barWrap}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} barSize={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fill: 'var(--text-3)', fontSize: 11, fontFamily: 'var(--font-mono)' }}
                tickLine={false}
                axisLine={false}
                interval={4}
              />
              <YAxis
                tick={{ fill: 'var(--text-3)', fontSize: 11, fontFamily: 'var(--font-mono)' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={formatShort}
                width={40}
              />
              <Tooltip content={<BarTooltip />} cursor={{ fill: 'var(--border)', radius: 4 }} />
              <Bar dataKey="amount" fill="var(--accent)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    background: 'var(--bg-2)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '20px',
    display: 'flex', flexDirection: 'column', gap: '16px',
  },
  tabs: {
    display: 'flex', background: 'var(--bg-3)',
    borderRadius: 'var(--radius-sm)', padding: '4px', gap: '4px',
  },
  tab: {
    flex: 1, padding: '8px 12px', border: 'none',
    borderRadius: '8px', cursor: 'pointer',
    fontSize: '13px', fontWeight: 600, fontFamily: 'var(--font-display)',
    color: 'var(--text-2)', background: 'transparent', transition: 'var(--transition)',
  },
  tabActive: { background: 'var(--bg-4)', color: 'var(--accent)' },
  pieWrap: { display: 'flex', flexDirection: 'column', gap: '12px' },
  barWrap: {},
  legend: { display: 'flex', flexDirection: 'column', gap: '8px' },
  legendItem: {
    display: 'flex', alignItems: 'center', gap: '10px',
    padding: '6px 10px', borderRadius: 'var(--radius-xs)',
    background: 'var(--bg-3)',
  },
  legendDot: { width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0 },
  legendLabel: { flex: 1, fontSize: '12px', color: 'var(--text-2)', fontWeight: 500 },
  legendAmount: { fontSize: '12px', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text)' },
  empty: {
    textAlign: 'center', color: 'var(--text-3)', fontSize: '14px',
    padding: '40px 0',
  },
};
