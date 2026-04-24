export function generateMoves(n, from = 'A', tmp = 'B', to = 'C') {
  const moves = [];
  function recurse(diskCount, fr, tmp, to, stack) {
    if (diskCount === 1) {
      moves.push({
        disk: 1,
        from: fr,
        to,
        callStack: [...stack, { n: diskCount, fr, tmp, to, line: 'base' }],
      });
      return;
    }
    recurse(diskCount - 1, fr, to, tmp, [
      ...stack,
      { n: diskCount, fr, tmp, to, line: 'first' },
    ]);
    moves.push({
      disk: diskCount,
      from: fr,
      to,
      callStack: [...stack, { n: diskCount, fr, tmp, to, line: 'move' }],
    });
    recurse(diskCount - 1, tmp, fr, to, [
      ...stack,
      { n: diskCount, fr, tmp, to, line: 'second' },
    ]);
  }
  recurse(n, from, tmp, to, []);
  return moves;
}

export function buildInitialPegs(n) {
  const disks = [];
  for (let i = n; i >= 1; i--) disks.push(i);
  return { A: disks, B: [], C: [] };
}

export function applyMove(pegs, move) {
  const next = { A: [...pegs.A], B: [...pegs.B], C: [...pegs.C] };
  const disk = next[move.from].pop();
  next[move.to].push(disk);
  return next;
}

export function revertMove(pegs, move) {
  const next = { A: [...pegs.A], B: [...pegs.B], C: [...pegs.C] };
  const disk = next[move.to].pop();
  next[move.from].push(disk);
  return next;
}
