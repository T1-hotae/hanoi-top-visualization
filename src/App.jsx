import { useState, useEffect, useRef, useCallback } from 'react';
import { generateMoves, buildInitialPegs, applyMove, revertMove } from './utils/hanoi';
import InputPanel from './components/InputPanel';
import MoveDisplay from './components/MoveDisplay';
import PegsDisplay from './components/PegsDisplay';
import Controls from './components/Controls';
import CallStackPanel from './components/CallStackPanel';
import RulesPanel from './components/RulesPanel';
import LogPanel from './components/LogPanel';

export default function App() {
  const [n, setN] = useState(4);
  const [started, setStarted] = useState(false);
  const [moves, setMoves] = useState([]);
  const [sim, setSim] = useState({ step: -1, pegs: { A: [], B: [], C: [] } });
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(700);
  const timerRef = useRef(null);

  const { step, pegs } = sim;
  const currentMove = step >= 0 ? moves[step] : null;
  const canNext = started && step < moves.length - 1;
  const canPrev = started && step >= 0;

  useEffect(() => {
    setStarted(false);
    setMoves([]);
    setSim({ step: -1, pegs: buildInitialPegs(n) });
    setIsPlaying(false);
  }, [n]);

  const handleStart = useCallback(() => {
    const newMoves = generateMoves(n);
    setMoves(newMoves);
    setSim({ step: -1, pegs: buildInitialPegs(n) });
    setStarted(true);
    setIsPlaying(false);
  }, [n]);

  const stepForward = useCallback(() => {
    setSim((prev) => {
      if (prev.step >= moves.length - 1) return prev;
      const move = moves[prev.step + 1];
      return { step: prev.step + 1, pegs: applyMove(prev.pegs, move) };
    });
  }, [moves]);

  const stepBackward = useCallback(() => {
    setSim((prev) => {
      if (prev.step < 0) return prev;
      const move = moves[prev.step];
      return { step: prev.step - 1, pegs: revertMove(prev.pegs, move) };
    });
  }, [moves]);

  // 자동재생
  useEffect(() => {
    if (!isPlaying) {
      clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setSim((prev) => {
        if (prev.step >= moves.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        const move = moves[prev.step + 1];
        return { step: prev.step + 1, pegs: applyMove(prev.pegs, move) };
      });
    }, speed);
    return () => clearInterval(timerRef.current);
  }, [isPlaying, speed, moves]);

  const togglePlay = () => {
    if (step >= moves.length - 1) {
      setSim({ step: -1, pegs: buildInitialPegs(n) });
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const displayPegs = started ? pegs : buildInitialPegs(n);

  return (
    <div style={styles.page}>
      <RulesPanel />
      <h1 style={styles.title}>하노이 탑 시각화</h1>
      <p style={styles.subtitle}>원판 개수를 입력하고 단계별로 이동 과정을 확인하세요</p>

      <div style={styles.outer}>
        {/* 왼쪽: 메인 시뮬레이션 */}
        <div style={styles.main}>
          <InputPanel n={n} onNChange={setN} onStart={handleStart} />

          {started && (
            <MoveDisplay move={currentMove} step={step} total={moves.length} />
          )}

          <PegsDisplay pegs={displayPegs} n={n} highlightMove={currentMove} />

          {!started && (
            <p style={styles.hint}>↑ 시작 버튼을 눌러 시뮬레이션을 시작하세요</p>
          )}

          {started && (
            <Controls
              onPrev={stepBackward}
              onNext={stepForward}
              onAutoPlay={togglePlay}
              isPlaying={isPlaying}
              speed={speed}
              onSpeedChange={setSpeed}
              canPrev={canPrev}
              canNext={canNext}
              started={started}
            />
          )}

        </div>

        {/* 오른쪽: 코드 추적 + 이동 기록 */}
        <div style={styles.side}>
          <CallStackPanel callStack={currentMove?.callStack ?? null} />
          <LogPanel moves={moves} step={step} />
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#181825',
    color: '#cdd6f4',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '32px 16px',
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },
  title: {
    fontSize: '28px',
    fontWeight: 800,
    color: '#cba6f7',
    margin: '0 0 6px',
  },
  subtitle: {
    color: '#6c7086',
    fontSize: '14px',
    margin: '0 0 28px',
  },
  outer: {
    display: 'flex',
    gap: '20px',
    width: '100%',
    maxWidth: '1280px',
    alignItems: 'flex-start',
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    flex: 1,
    minWidth: 0,
  },
  side: {
    width: '320px',
    flexShrink: 0,
    position: 'sticky',
    top: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  hint: {
    color: '#6c7086',
    fontSize: '13px',
    textAlign: 'center',
    margin: 0,
  },
};
