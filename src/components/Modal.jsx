import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, TIMEFRAMES } from '../constants';

export default function Modal({ item, onSave, onClose, getLabel }) {
  const [title, setTitle] = useState(item?.title || '');
  const [note, setNote] = useState(item?.note || '');
  const [category, setCategory] = useState(item?.category || 'Personal');
  const [timeframe, setTimeframe] = useState(item?.timeframe || 'Day 1');
  const [date, setDate] = useState(item?.date || '');
  const inputRef = useRef();

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 60);
  }, []);

  const handle = () => {
    if (title.trim()) {
      onSave({ title: title.trim(), note: note.trim(), category, timeframe, date });
    }
  };

  const lbl = {
    display: 'block',
    fontSize: 12,
    fontWeight: 600,
    color: '#666',
    marginBottom: 5,
    letterSpacing: '0.03em',
  };
  const inp = {
    width: '100%',
    padding: '9px 12px',
    borderRadius: 6,
    border: '1px solid #D8D5CF',
    background: '#FAFAF8',
    color: '#111',
    fontSize: 14,
    fontFamily: 'inherit',
    outline: 'none',
    boxSizing: 'border-box',
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.3)',
        zIndex: 500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: 10,
          padding: '24px',
          width: '100%',
          maxWidth: 440,
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          fontFamily: 'system-ui,sans-serif',
        }}
      >
        <div style={{ fontSize: 17, fontWeight: 600, color: '#111', marginBottom: 20 }}>
          {item ? 'Edit goal' : 'Add a new goal'}
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={lbl}>GOAL</label>
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handle()}
            placeholder="What do you want to achieve?"
            style={inp}
          />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={lbl}>
            NOTE <span style={{ color: '#ccc', fontWeight: 400 }}>(optional)</span>
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder="Why does this matter?"
            style={{ ...inp, resize: 'vertical', lineHeight: 1.55 }}
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
          <div>
            <label style={lbl}>CATEGORY</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ ...inp, height: 36, padding: '0 10px', cursor: 'pointer' }}
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={lbl}>TIMEFRAME</label>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              style={{ ...inp, height: 36, padding: '0 10px', cursor: 'pointer' }}
            >
              {TIMEFRAMES.map((t) => (
                <option key={t} value={t}>
                  {getLabel(t)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div style={{ marginBottom: 20 }}>
          <label style={lbl}>
            DATE <span style={{ color: '#ccc', fontWeight: 400 }}>(optional)</span>
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ ...inp, color: date ? '#111' : '#999' }}
          />
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            style={{
              padding: '8px 18px',
              borderRadius: 6,
              border: '1px solid #D8D5CF',
              background: 'transparent',
              color: '#666',
              fontSize: 14,
              fontFamily: 'inherit',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
          <button
            onClick={handle}
            style={{
              padding: '8px 20px',
              borderRadius: 6,
              border: 'none',
              background: title.trim() ? '#1A1A1A' : '#E5E3DE',
              color: title.trim() ? '#fff' : '#aaa',
              fontSize: 14,
              fontFamily: 'inherit',
              fontWeight: 500,
              cursor: title.trim() ? 'pointer' : 'default',
              transition: 'all 0.15s',
            }}
          >
            {item ? 'Save changes' : 'Add goal'}
          </button>
        </div>
      </div>
    </div>
  );
}
