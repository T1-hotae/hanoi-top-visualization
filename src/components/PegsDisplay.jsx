const DISK_COLORS = [
  '#f38ba8', // 1 - red
  '#fab387', // 2 - peach
  '#f9e2af', // 3 - yellow
  '#a6e3a1', // 4 - green
  '#94e2d5', // 5 - teal
  '#89dceb', // 6 - sky
  '#89b4fa', // 7 - blue
  '#cba6f7', // 8 - mauve
];

const PEG_NAMES = ['A', 'B', 'C'];
const MAX_DISKS = 8;
const DISK_HEIGHT = 28;
const PEG_WIDTH = 10;
const BASE_WIDTH = 220;
const MIN_DISK_WIDTH = 40;

function getDiskWidth(disk, n) {
  const ratio = disk / n;
  return MIN_DISK_WIDTH + ratio * (BASE_WIDTH - MIN_DISK_WIDTH - 40);
}

export default function PegsDisplay({ pegs, n, highlightMove }) {
  const pegHeight = (MAX_DISKS + 1) * DISK_HEIGHT + 20;

  return (
    <div style={styles.wrapper}>
      {PEG_NAMES.map((name) => {
        const stack = pegs[name];
        const isActive =
          highlightMove && (highlightMove.from === name || highlightMove.to === name);

        return (
          <div key={name} style={styles.pegContainer}>
            {/* 기둥 이름 */}
            <div style={{ ...styles.pegLabel, color: isActive ? '#89b4fa' : '#6c7086' }}>
              {name}
            </div>

            {/* 기둥 영역 */}
            <div style={{ ...styles.pegArea, height: `${pegHeight}px` }}>
              {/* 세로 막대 */}
              <div style={styles.pole} />

              {/* 원판들 (아래부터 쌓임) */}
              {stack.map((disk, idx) => {
                const width = getDiskWidth(disk, Math.max(n, 1));
                const bottom = idx * DISK_HEIGHT + 10;
                const color = DISK_COLORS[(disk - 1) % DISK_COLORS.length];
                const isMoving =
                  highlightMove &&
                  (highlightMove.from === name || highlightMove.to === name) &&
                  idx === stack.length - 1 &&
                  disk === highlightMove.disk;

                return (
                  <div
                    key={disk}
                    style={{
                      ...styles.disk,
                      width: `${width}px`,
                      height: `${DISK_HEIGHT - 4}px`,
                      bottom: `${bottom}px`,
                      background: color,
                      boxShadow: isMoving
                        ? `0 0 14px 4px ${color}`
                        : `0 2px 6px rgba(0,0,0,0.4)`,
                      border: isMoving ? `2px solid #fff` : `2px solid rgba(0,0,0,0.2)`,
                    }}
                  >
                    <span style={styles.diskLabel}>{disk}</span>
                  </div>
                );
              })}

              {/* 받침대 */}
              <div style={styles.base} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    gap: '40px',
    padding: '20px',
    background: '#1e1e2e',
    borderRadius: '12px',
  },
  pegContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    width: `${BASE_WIDTH}px`,
  },
  pegLabel: {
    fontSize: '22px',
    fontWeight: 700,
    transition: 'color 0.3s',
  },
  pegArea: {
    position: 'relative',
    width: '100%',
  },
  pole: {
    position: 'absolute',
    left: '50%',
    top: 0,
    transform: 'translateX(-50%)',
    width: `${PEG_WIDTH}px`,
    height: '100%',
    background: '#585b70',
    borderRadius: '5px',
    bottom: 0,
  },
  disk: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'bottom 0.4s ease, left 0.4s ease',
    cursor: 'default',
    userSelect: 'none',
  },
  diskLabel: {
    color: 'rgba(0,0,0,0.7)',
    fontWeight: 700,
    fontSize: '13px',
  },
  base: {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: `${BASE_WIDTH - 20}px`,
    height: '10px',
    background: '#585b70',
    borderRadius: '4px',
  },
};
