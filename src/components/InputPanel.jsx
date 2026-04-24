export default function InputPanel({ n, onNChange, onStart }) {
  return (
    <div style={styles.container}>
      <label style={styles.label}>원판 개수</label>
      <input
        type="number"
        min={1}
        max={8}
        value={n}
        onChange={(e) => {
          const val = Math.min(8, Math.max(1, Number(e.target.value)));
          onNChange(val);
        }}
        style={styles.input}
      />
      <span style={styles.hint}>(1 ~ 8)</span>
      <button onClick={onStart} style={styles.button}>시작</button>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '16px 24px',
    background: '#1e1e2e',
    borderRadius: '12px',
  },
  label: {
    color: '#cdd6f4',
    fontWeight: 600,
    fontSize: '15px',
  },
  input: {
    width: '60px',
    padding: '6px 10px',
    borderRadius: '8px',
    border: '2px solid #585b70',
    background: '#313244',
    color: '#cdd6f4',
    fontSize: '16px',
    textAlign: 'center',
    outline: 'none',
  },
  hint: {
    color: '#6c7086',
    fontSize: '13px',
  },
  button: {
    padding: '7px 20px',
    borderRadius: '8px',
    border: 'none',
    background: '#89b4fa',
    color: '#1e1e2e',
    fontWeight: 700,
    fontSize: '14px',
    cursor: 'pointer',
  },
};
