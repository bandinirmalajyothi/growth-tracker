import { useState } from 'react';

export default function NameGate({ onNameSubmit }) {
  const [nameInput, setNameInput] = useState('');

  const handleSubmit = () => {
    if (nameInput.trim()) {
      localStorage.setItem('gt_username', nameInput.trim());
      onNameSubmit(nameInput.trim());
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F7F6F3',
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
          padding: '32px 28px',
          width: '100%',
          maxWidth: 360,
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 28, marginBottom: 12 }}>👋</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: '#111', marginBottom: 6 }}>
          Welcome to the shared tracker
        </div>
        <div style={{ fontSize: 13, color: '#888', marginBottom: 24, lineHeight: 1.6 }}>
          Enter your name so others know who added each goal.
        </div>
        <input
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && nameInput.trim()) {
              handleSubmit();
            }
          }}
          placeholder="Your name…"
          autoFocus
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: 6,
            border: '1px solid #D8D5CF',
            background: '#FAFAF8',
            color: '#111',
            fontSize: 15,
            fontFamily: 'inherit',
            outline: 'none',
            boxSizing: 'border-box',
            marginBottom: 12,
          }}
        />
        <button
          onClick={handleSubmit}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: 6,
            background: nameInput.trim() ? '#1A1A1A' : '#E5E3DE',
            color: nameInput.trim() ? '#fff' : '#aaa',
            border: 'none',
            fontSize: 14,
            fontWeight: 500,
            cursor: nameInput.trim() ? 'pointer' : 'default',
            fontFamily: 'inherit',
          }}
        >
          Get started
        </button>
      </div>
    </div>
  );
}
