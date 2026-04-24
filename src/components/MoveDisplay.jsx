export default function MoveDisplay({ move, step, total }) {
  if (step < 0) {
    return (
      <div style={styles.container}>
        <span style={styles.idle}>시작 버튼을 누르거나 다음을 눌러주세요</span>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <span style={styles.badge}>STEP {step + 1} / {total}</span>
      <span style={styles.text}>
        원판 <strong style={styles.diskNum}>{move.disk}</strong>번 :&nbsp;
        <span style={styles.peg}>{move.from}</span>
        <span style={styles.arrow}> → </span>
        <span style={styles.peg}>{move.to}</span>
        로 이동
      </span>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '14px 24px',
    background: '#1e1e2e',
    borderRadius: '12px',
    minHeight: '52px',
  },
  idle: {
    color: '#6c7086',
    fontSize: '14px',
  },
  badge: {
    background: '#313244',
    color: '#a6adc8',
    borderRadius: '6px',
    padding: '3px 10px',
    fontSize: '12px',
    fontWeight: 600,
    whiteSpace: 'nowrap',
  },
  text: {
    color: '#cdd6f4',
    fontSize: '18px',
  },
  diskNum: {
    color: '#f38ba8',
    fontSize: '20px',
  },
  peg: {
    color: '#89b4fa',
    fontWeight: 700,
    fontSize: '20px',
  },
  arrow: {
    color: '#a6e3a1',
    fontWeight: 700,
  },
};
