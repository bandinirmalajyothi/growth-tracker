export default function Loading() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F7F6F3',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
      }}
    >
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          border: '2px solid #ddd',
          borderTopColor: '#555',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <span style={{ color: '#888', fontSize: 14 }}>Loading shared goals…</span>
    </div>
  );
}
