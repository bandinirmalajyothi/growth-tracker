import { useState } from 'react';
import { CAT_DOT } from '../constants';

export default function GoalCard({ item, onToggle, onEdit, onDelete }) {
  const [hover, setHover] = useState(false);
  const dot = CAT_DOT[item.category] || '#999';

  const fmtDate = (d) => {
    if (!d) return null;
    const [y, m, day] = d.split('-');
    return `${day}/${m}/${y}`;
  };

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        padding: '10px 12px',
        borderRadius: 7,
        background: hover ? '#F0EEE9' : 'transparent',
        transition: 'background 0.12s',
      }}
    >
      <button
        onClick={() => onToggle(item.id)}
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          marginTop: 2,
          flexShrink: 0,
          cursor: 'pointer',
          border: `2px solid ${item.done ? dot : '#C8C4BC'}`,
          background: item.done ? dot : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.15s',
        }}
      >
        {item.done && (
          <span style={{ color: '#fff', fontSize: 10, fontWeight: 700, lineHeight: 1 }}>
            ✓
          </span>
        )}
      </button>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 15,
            color: item.done ? '#bbb' : '#111',
            textDecoration: item.done ? 'line-through' : 'none',
            lineHeight: 1.5,
          }}
        >
          {item.title}
        </div>
        {item.note && (
          <div style={{ fontSize: 13, color: '#999', marginTop: 2, lineHeight: 1.5 }}>
            {item.note}
          </div>
        )}
        <div style={{ display: 'flex', gap: 8, marginTop: 4, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#999' }}>
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: dot,
                display: 'inline-block',
              }}
            />
            {item.category}
          </span>
          <span style={{ fontSize: 12, color: '#ddd' }}>·</span>
          <span style={{ fontSize: 12, color: '#bbb' }}>{item.timeframe}</span>
          {item.date && (
            <>
              <span style={{ fontSize: 12, color: '#ddd' }}>·</span>
              <span style={{ fontSize: 12, color: '#999' }}>📆 {fmtDate(item.date)}</span>
            </>
          )}
          {item.author && (
            <>
              <span style={{ fontSize: 12, color: '#ddd' }}>·</span>
              <span style={{ fontSize: 12, color: '#bbb' }}>by {item.author}</span>
            </>
          )}
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          gap: 4,
          opacity: hover ? 1 : 0,
          transition: 'opacity 0.12s',
          flexShrink: 0,
        }}
      >
        <button
          onClick={() => onEdit(item)}
          style={{
            padding: '3px 10px',
            borderRadius: 5,
            border: '1px solid #D8D5CF',
            background: '#fff',
            color: '#555',
            fontSize: 12,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(item.id)}
          style={{
            padding: '3px 10px',
            borderRadius: 5,
            border: '1px solid #D8D5CF',
            background: '#fff',
            color: '#C04444',
            fontSize: 12,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
