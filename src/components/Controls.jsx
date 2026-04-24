export default function Controls({
  onPrev,
  onNext,
  onAutoPlay,
  isPlaying,
  speed,
  onSpeedChange,
  canPrev,
  canNext,
  started,
}) {
  if (!started) return null;

  return (
    <div style={styles.container}>
      <div style={styles.row}>
        <button
          onClick={onPrev}
          onMouseDown={(e) => e.preventDefault()}
          disabled={!canPrev || isPlaying}
          style={{ ...styles.btn, ...styles.secondary, opacity: !canPrev || isPlaying ? 0.4 : 1 }}
        >
          ← 이전
        </button>

        <button
          onClick={onAutoPlay}
          onMouseDown={(e) => e.preventDefault()}
          style={{ ...styles.btn, ...styles.play }}
        >
          {isPlaying ? '⏸ 일시정지' : '▶ 자동재생'}
        </button>

        <button
          onClick={onNext}
          onMouseDown={(e) => e.preventDefault()}
          disabled={!canNext || isPlaying}
          style={{ ...styles.btn, ...styles.secondary, opacity: !canNext || isPlaying ? 0.4 : 1 }}
        >
          다음 →
        </button>
      </div>

      <div style={styles.speedRow}>
        <span style={styles.speedLabel}>속도</span>
        {[
          { label: '느림', value: 1200 },
          { label: '보통', value: 700 },
          { label: '빠름', value: 300 },
        ].map(({ label, value }) => (
          <button
            key={value}
            onClick={() => onSpeedChange(value)}
            style={{
              ...styles.speedBtn,
              background: speed === value ? '#89b4fa' : '#313244',
              color: speed === value ? '#1e1e2e' : '#cdd6f4',
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    padding: '16px 24px',
    background: '#1e1e2e',
    borderRadius: '12px',
  },
  row: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  btn: {
    padding: '9px 22px',
    borderRadius: '8px',
    border: 'none',
    fontWeight: 700,
    fontSize: '14px',
    cursor: 'pointer',
  },
  secondary: {
    background: '#313244',
    color: '#cdd6f4',
  },
  play: {
    background: '#a6e3a1',
    color: '#1e1e2e',
    minWidth: '120px',
  },
  speedRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  speedLabel: {
    color: '#6c7086',
    fontSize: '13px',
    marginRight: '4px',
  },
  speedBtn: {
    padding: '4px 14px',
    borderRadius: '6px',
    border: 'none',
    fontWeight: 600,
    fontSize: '13px',
    cursor: 'pointer',
  },
};
