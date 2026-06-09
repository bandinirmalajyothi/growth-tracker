import { useRef } from 'react';
import { TIMEFRAME_META } from '../constants';
import GoalCard from './GoalCard';

export default function Section({
  tf,
  label,
  items,
  onToggle,
  onEdit,
  onDelete,
  flat,
  isDay,
  editingLabel,
  labelDraft,
  labelRef,
  onStartEdit,
  onLabelChange,
  onLabelCommit,
}) {
  const meta = TIMEFRAME_META[tf] || {};

  const LabelField = () =>
    editingLabel ? (
      <input
        ref={labelRef}
        value={labelDraft}
        onChange={(e) => onLabelChange(e.target.value)}
        onBlur={onLabelCommit}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === 'Escape') onLabelCommit();
        }}
        style={{
          fontSize: 15,
          fontWeight: 600,
          color: '#111',
          border: 'none',
          borderBottom: '2px solid #3B7DE8',
          outline: 'none',
          background: 'transparent',
          fontFamily: 'inherit',
          width: 180,
          padding: '1px 2px',
        }}
      />
    ) : (
      <>
        <span style={{ fontSize: 15, fontWeight: 600, color: '#111' }}>{label}</span>
        {isDay && (
          <button
            onClick={onStartEdit}
            style={{
              fontSize: 11,
              color: '#bbb',
              background: 'transparent',
              border: '1px solid #E0DDD8',
              borderRadius: 4,
              cursor: 'pointer',
              padding: '1px 7px',
              marginLeft: 2,
            }}
          >
            ✎ rename
          </button>
        )}
      </>
    );

  return (
    <div style={{ marginBottom: 32 }}>
      {!flat && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
            paddingBottom: 8,
            borderBottom: '1px solid #E5E3DE',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 15 }}>{meta.icon}</span>
            <LabelField />
            <span style={{ fontSize: 13, color: '#bbb' }}>— {meta.desc}</span>
          </div>
          <span style={{ fontSize: 12, color: '#bbb', flexShrink: 0 }}>
            {items.filter((i) => i.done).length}/{items.length}
          </span>
        </div>
      )}
      {flat && isDay && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <LabelField />
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map((item) => (
          <GoalCard key={item.id} item={item} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}
