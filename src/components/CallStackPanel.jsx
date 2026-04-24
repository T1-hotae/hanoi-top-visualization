const CODE_LINES = [
  { text: 'def hanoi_tower(n, fr, tmp, to):', indent: 0, lineKey: null },
  { text: 'if (n == 1):', indent: 1, lineKey: null },
  { text: 'print(f"원판 1: {fr}-->{to}")', indent: 2, lineKey: 'base' },
  { text: 'else:', indent: 1, lineKey: null },
  { text: 'hanoi_tower(n-1, fr, to, tmp)', indent: 2, lineKey: 'first' },
  { text: 'print(f"원판 {n}: {fr}-->{to}")', indent: 2, lineKey: 'move' },
  { text: 'hanoi_tower(n-1, tmp, fr, to)', indent: 2, lineKey: 'second' },
];

const LINE_COLORS = {
  base: '#a6e3a1',
  first: '#89b4fa',
  move: '#f38ba8',
  second: '#cba6f7',
};

function getExecutingText(frame) {
  const { n, fr, tmp, to, line } = frame;
  switch (line) {
    case 'base':   return `print("원판 1: ${fr}→${to}")`;
    case 'first':  return `hanoi_tower(${n - 1}, ${fr}, ${to}, ${tmp})`;
    case 'move':   return `print("원판 ${n}: ${fr}→${to}")`;
    case 'second': return `hanoi_tower(${n - 1}, ${tmp}, ${fr}, ${to})`;
    default:       return '';
  }
}

function getStatusLabel(frame, isInner) {
  if (isInner) return '▶ 실행중';
  if (frame.line === 'first')  return '① 대기';
  if (frame.line === 'second') return '② 대기';
  return '';
}

export default function CallStackPanel({ callStack }) {
  const hasStack = callStack && callStack.length > 0;
  const innermostFrame = hasStack ? callStack[callStack.length - 1] : null;
  const activeLineKeys = hasStack ? new Set(callStack.map((f) => f.line)) : new Set();

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>재귀 코드 추적</h3>

      {/* 코드 블록 */}
      <div style={styles.codeBlock}>
        {CODE_LINES.map((cl, idx) => {
          const isExec    = hasStack && cl.lineKey && cl.lineKey === innermostFrame.line;
          const isWaiting = hasStack && cl.lineKey && activeLineKeys.has(cl.lineKey) && !isExec;
          const color = (isExec || isWaiting) ? LINE_COLORS[cl.lineKey] : null;

          return (
            <div
              key={idx}
              style={{
                ...styles.codeLine,
                paddingLeft: `${6 + cl.indent * 14}px`,
                background:  isExec    ? `${color}1a` : 'transparent',
                borderLeft:  isExec    ? `3px solid ${color}` : '3px solid transparent',
                color:       isExec    ? color
                           : isWaiting ? `${color}99`
                           : '#45475a',
                fontWeight:  isExec    ? 700 : 400,
              }}
            >
              {isExec && <span style={{ color, marginRight: 4 }}>▶</span>}
              {cl.text}
            </div>
          );
        })}
      </div>

      {/* 호출 스택 프레임 */}
      <div style={styles.stackHeader}>호출 스택</div>
      {!hasStack ? (
        <p style={styles.empty}>스텝을 진행하면 표시됩니다</p>
      ) : (
        <div style={styles.frameList}>
          {callStack.map((frame, idx) => {
            const isInner = idx === callStack.length - 1;
            const color   = LINE_COLORS[frame.line];
            return (
              <div
                key={idx}
                style={{
                  ...styles.frame,
                  borderColor: isInner ? color : '#313244',
                  background:  isInner ? `${color}0d` : '#181825',
                }}
              >
                <div style={styles.frameTop}>
                  <span style={{ color: '#585b70', fontSize: '10px', flexShrink: 0 }}>
                    depth {idx}
                  </span>
                  <code style={{ color: '#a6adc8', fontSize: '10px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    hanoi_tower({frame.n}, {frame.fr}, {frame.tmp}, {frame.to})
                  </code>
                </div>
                <div style={styles.frameBottom}>
                  <code style={{ color, fontSize: '10px', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {getExecutingText(frame)}
                  </code>
                  <span style={{ color: isInner ? color : '#585b70', fontSize: '9px', whiteSpace: 'nowrap', marginLeft: '6px' }}>
                    {getStatusLabel(frame, isInner)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: '14px 16px',
    background: '#1e1e2e',
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  title: {
    margin: 0,
    fontSize: '11px',
    fontWeight: 700,
    color: '#a6adc8',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  },
  codeBlock: {
    fontFamily: "'Consolas', 'Fira Code', monospace",
    fontSize: '11px',
    lineHeight: '1.75',
    background: '#181825',
    borderRadius: '8px',
    padding: '6px 4px',
  },
  codeLine: {
    display: 'flex',
    alignItems: 'center',
    borderRadius: '3px',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
  },
  stackHeader: {
    fontSize: '10px',
    fontWeight: 700,
    color: '#585b70',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  empty: {
    color: '#45475a',
    fontSize: '11px',
    margin: 0,
  },
  frameList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    maxHeight: '220px',
    overflowY: 'auto',
  },
  frame: {
    padding: '6px 8px',
    borderRadius: '7px',
    border: '1px solid',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    transition: 'border-color 0.2s, background 0.2s',
  },
  frameTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    overflow: 'hidden',
  },
  frameBottom: {
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
  },
};
