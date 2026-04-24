import { useEffect, useRef } from 'react';

const PEG_COLOR = { A: '#f38ba8', B: '#a6e3a1', C: '#89b4fa' };

export default function LogPanel({ moves, step }) {
  const containerRef = useRef(null);
  const executedMoves = step >= 0 ? moves.slice(0, step + 1) : [];

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [step]);

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>이동 기록</h3>
      <div ref={containerRef} style={styles.logBox}>
        {executedMoves.length === 0 ? (
          <p style={styles.empty}>아직 이동 기록이 없습니다</p>
        ) : (
          executedMoves.map((move, i) => (
            <div
              key={i}
              style={{
                ...styles.entry,
                background: i === step ? '#2a2a3e' : '#1e1e2e',
                borderColor: i === step ? '#cba6f7' : '#313244',
              }}
            >
              <span style={styles.index}>#{i + 1}</span>
              <span style={{ ...styles.disk, color: '#f9e2af' }}>
                원판 {move.disk}
              </span>
              <span style={{ color: PEG_COLOR[move.from], fontWeight: 700 }}>
                {move.from}
              </span>
              <span style={styles.arrow}>→</span>
              <span style={{ color: PEG_COLOR[move.to], fontWeight: 700 }}>
                {move.to}
              </span>
            </div>
          ))
        )}
      </div>
      {executedMoves.length > 0 && (
        <p style={styles.count}>
          총 {executedMoves.length} / {moves.length} 회 이동
        </p>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: '16px 20px',
    background: '#1e1e2e',
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  title: {
    margin: 0,
    fontSize: '14px',
    fontWeight: 700,
    color: '#a6adc8',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  },
  logBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    maxHeight: '260px',
    overflowY: 'auto',
    paddingRight: '4px',
  },
  entry: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '7px 12px',
    borderRadius: '8px',
    border: '1px solid',
    fontSize: '13px',
    transition: 'all 0.2s ease',
  },
  index: {
    color: '#585b70',
    fontSize: '11px',
    minWidth: '28px',
  },
  disk: {
    flex: 1,
    fontWeight: 600,
  },
  arrow: {
    color: '#6c7086',
  },
  empty: {
    color: '#585b70',
    fontSize: '13px',
    textAlign: 'center',
    margin: '20px 0',
  },
  count: {
    margin: 0,
    fontSize: '12px',
    color: '#6c7086',
    textAlign: 'right',
  },
};
