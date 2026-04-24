const RULES = [
  { id: 1, text: '한 번에 하나의 원판만 옮길 수 있다' },
  { id: 2, text: '맨 위에 있는 원판만 옮길 수 있다' },
  { id: 3, text: '작은 원판 위에 큰 원판을 올릴 수 없다' },
  { id: 4, text: '중간 기둥을 임시로 사용할 수 있다' },
];

export default function RulesPanel() {
  return (
    <div style={styles.container}>
      <h3 style={styles.title}>규칙</h3>
      <div style={styles.list}>
        {RULES.map((rule) => (
          <div key={rule.id} style={styles.item}>
            <span style={styles.num}>{rule.id}</span>
            <span style={styles.text}>{rule.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: 'fixed',
    top: '16px',
    right: '16px',
    zIndex: 100,
    padding: '12px 16px',
    background: '#1e1e2e',
    borderRadius: '12px',
    border: '1px solid #313244',
    width: '210px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
  },
  title: {
    margin: '0 0 8px',
    fontSize: '11px',
    fontWeight: 700,
    color: '#585b70',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  num: {
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    background: '#313244',
    color: '#585b70',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '10px',
    fontWeight: 700,
    flexShrink: 0,
  },
  text: {
    fontSize: '12px',
    color: '#585b70',
    lineHeight: 1.4,
  },
};
