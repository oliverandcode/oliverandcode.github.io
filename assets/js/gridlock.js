// =====================================================
//  GRIDLOCK: CONSTRUCTION SITE ESCAPE
//  A sliding-block puzzle. The worker (👷, 1×2 horizontal)
//  must reach the right exit on row 2 (0-indexed).
//
//  Grid: 6×6. Cell size: 60px. Board: 360×360px.
//  Pieces are dragged (mouse + touch) along their axis.
//
//  PUZZLE FORMAT  (used in PUZZLES array below):
//  Each piece: { id, emoji, type:'h'|'v'|'worker',
//                col, row, len, size }
//    col/row = top-left cell (0-indexed)
//    len     = number of cells (h=wide, v=tall)
//    size    = 'worker' | 'short' | 'long' (controls CSS class)
// =====================================================

(function () {

  // ── Puzzle definitions ───────────────────────────────
  // Add more puzzles here — they'll be picked at random.
  const PUZZLES = [
    {
      name: "Easy Street",
      difficulty: "easy",
      pieces: [
        { id:'worker', emoji:'👷', type:'worker', col:0, row:2, len:2, size: 'worker' },
        { id:'p1',     emoji:'🗜️', type:'v',      col:5, row:0, len:2, size: 'short' }, // short vertical piece at top right
        { id:'p2',     emoji:'🧱', type:'v',      col:2, row:1, len:2, size: 'short' }, // short vertical piece in front of worker
        { id:'p3',     emoji:'⚙️', type:'v',      col:4, row:1, len:2, size: 'short' }, // short vertical piece
        { id:'p4',     emoji:'🔨', type:'v',      col:3, row:2, len:2, size: 'short' }, // short vertical piece
        { id:'p5',     emoji:'🔩', type:'v',      col:5, row:2, len:2, size: 'short' }, // short vertical piece blocking exit
        { id:'p6',     emoji:'🧰', type:'v',      col:4, row:3, len:2, size: 'short' }, // short vertical piece
        { id:'p7',     emoji:'🚜', type:'h',      col:2, row:0, len:3, size: 'long' }, // long horizontal piece
        { id:'p8',     emoji:'🔧', type:'h',      col:0, row:1, len:2, size: 'short' }, // short horizontal piece next to worker
        { id:'p9',     emoji:'🏗️', type:'h',      col:0, row:3, len:3, size: 'long' }, // long horizontal piece next to worker
        { id:'p10',    emoji:'🪚', type:'h',      col:0, row:4, len:2, size: 'short' }, // short horizontal piece
        { id:'p11',    emoji:'🚜', type:'h',      col:1, row:5, len:3, size: 'long' }, // long horizontal piece
      ]
    },
    {
      name: "Rush Hour",
      difficulty: "medium",
      pieces: [
        { id:'worker', emoji:'👷', type:'worker', col:1, row:2, len:2, size: 'worker' },
        { id:'p1',     emoji:'🚜', type:'v',      col:0, row:0, len:3, size: 'long' }, // long vertical piece behind worker
        { id:'p2',     emoji:'🧱', type:'v',      col:2, row:0, len:2, size: 'short' }, // short vertical piece above worker
        { id:'p3',     emoji:'⚙️', type:'v',      col:3, row:2, len:2, size: 'short' }, // short vertical piece in front of worker
        { id:'p4',     emoji:'🔨', type:'v',      col:4, row:1, len:2, size: 'short' }, // short vertical piece
        { id:'p5',     emoji:'🦺', type:'v',      col:5, row:2, len:2, size: 'short' }, // short vertical piece blocking exit
        { id:'p6',     emoji:'🗜️', type:'h',      col:3, row:0, len:2, size: 'short' }, // short horizontal piece up top
        { id:'p7',     emoji:'🔩', type:'h',      col:0, row:3, len:2, size: 'short' }, // short horizontal piece next to worker
        { id:'p8',     emoji:'🔧', type:'h',      col:1, row:4, len:2, size: 'short' }, // short horizontal piece
        { id:'p9',     emoji:'🏗️', type:'h',      col:3, row:4, len:3, size: 'long' }, // long horizontal piece
        { id:'p10',    emoji:'🚜', type:'h',      col:0, row:5, len:3, size: 'long' }, // long horizontal piece bottom row
        { id:'p11',    emoji:'🪚', type:'h',      col:3, row:5, len:2, size: 'short' }, // short horizontal piece bottom row
      ]
    },
    {
      name: "Foreman's Nightmare",
      difficulty: "hard",
      pieces: [
        { id:'worker', emoji:'👷', type:'worker', col:1, row:2, len:2, size: 'worker' },
        { id:'p1',     emoji:'🚜', type:'v',      col:0, row:3, len:3, size: 'long' }, // long vertical piece bottom left
        { id:'p2',     emoji:'🦺', type:'v',      col:1, row:4, len:2, size: 'short' }, // short vertical piece
        { id:'p3',     emoji:'⚙️', type:'v',      col:2, row:4, len:2, size: 'short' }, // short vertical piece
        { id:'p4',     emoji:'🔨', type:'v',      col:3, row:1, len:2, size: 'short' }, // short vertical piece in front of worker
        { id:'p5',     emoji:'🏗️', type:'v',      col:4, row:2, len:3, size: 'long' }, // long vertical piece
        { id:'p6',     emoji:'🧱', type:'v',      col:5, row:2, len:2, size: 'short' }, // short vertical piece blocking exit
        { id:'p7',     emoji:'🧰', type:'v',      col:5, row:4, len:2, size: 'short' }, // short vertical piece
        { id:'p8',     emoji:'🚜', type:'h',      col:0, row:0, len:3, size: 'long' }, // long horizontal piece top left
        { id:'p9',     emoji:'🗜️', type:'h',      col:3, row:0, len:2, size: 'short' }, // short horizontal piece top row
        { id:'p10',    emoji:'🏗️', type:'h',      col:0, row:1, len:3, size: 'long' }, // long horizontal piece next to worker
        { id:'p11',    emoji:'🪚', type:'h',      col:1, row:3, len:2, size: 'short' }, // short horizontal piece next to worker
        { id:'p12',    emoji:'🔧', type:'h',      col:3, row:5, len:2, size: 'short' }, // short horizontal piece bottom row
      ]
    }
  ];

  const CELL  = 60;
  const EXIT_COL  = 6;
  // const EXIT_ROW = 2;   // the worker must exit from this row // NOTE: unused

  let state  = [];      // current piece positions {id, col, row, ...}
  let puzzle = null;

  const board    = document.getElementById('gl-board');
  const statusEl = document.getElementById('gl-status');
  const resetBtn = document.getElementById('gl-reset');
  const hintBtn  = document.getElementById('gl-hint');

  if (!board) return;

  // ── Helpers ──────────────────────────────────────────

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function occupiedCells(piece) {
    const cells = [];
    for (let i = 0; i < piece.len; i++) {
      if (piece.type === 'v') cells.push({ c: piece.col, r: piece.row + i });
      else                    cells.push({ c: piece.col + i, r: piece.row });
    }
    return cells;
  }

  // Build a 2D grid of piece IDs, optionally excluding one piece
  // (the one currently being dragged). Used for collision detection.
  function buildGrid(exceptId) {
    const g = Array.from({ length: EXIT_COL }, () => Array(EXIT_COL).fill(null));
    state.forEach(p => {
      if (p.id === exceptId) return;
      occupiedCells(p).forEach(({ c, r }) => {
        if (r >= 0 && r < EXIT_COL && c >= 0 && c < EXIT_COL) g[r][c] = p.id;
      });
    });
    return g;
  }

  // Compute the allowed [lo, hi] range for a piece given the current grid.
  // Single source of truth — used by both onMove and onEnd.
  function getAllowedRange(piece, grid) {
    const isH = piece.type !== 'v';
    const pos = isH ? piece.col : piece.row;
    let lo = 0;
    let hi = EXIT_COL - piece.len;

    if (isH) {
      for (let c = pos - 1; c >= 0; c--) {
        if (grid[piece.row][c]) { lo = c + 1; break; }
      }
      for (let c = pos + 1; c < EXIT_COL; c++) {
        if (grid[piece.row][c]) { hi = c - piece.len; break; }
      }
    } else {
      for (let r = pos - 1; r >= 0; r--) {
        if (grid[r][piece.col]) { lo = r + 1; break; }
      }
      for (let r = pos + 1; r < EXIT_COL; r++) {
        if (grid[r][piece.col]) { hi = r - piece.len; break; }
      }
    }

    return { lo, hi };
  }

  function isWon() {
    const worker = state.find(p => p.id === 'worker');
    // Worker exits when its right edge reaches column GRID
    return worker.col + worker.len >= EXIT_COL;
  }

  // ── Rendering ────────────────────────────────────────

  function render() {
    board.innerHTML = '';
    state.forEach(piece => {
      const el       = document.createElement('div');
      el.className   = 'gl-piece piece--' + piece.size;
      el.dataset.id  = piece.id;
      el.style.left  = (piece.col * CELL) + 'px';
      el.style.top   = (piece.row * CELL) + 'px';
      el.style.width = (piece.type === 'v' ? CELL : piece.len * CELL) + 'px';
      el.style.height= (piece.type === 'v' ? piece.len * CELL : CELL) + 'px';
      el.textContent = piece.emoji;
      el.style.fontSize = piece.len > 1 ? '22px' : '20px';
      attachDrag(el, piece);
      board.appendChild(el);
    });
  }

  // ── Drag logic ────────────────────────────────────────

  function attachDrag(el, piece) {
    const isH = piece.type !== 'v';
    let startMouse, startPos, grid;

    // snappedPos is updated every onMove and committed in onEnd.
    // We never re-derive position from pixels — that's what caused overlaps.
    let snappedPos;

    function onStart(e) {
      e.preventDefault();
      const pt   = e.touches ? e.touches[0] : e;
      startMouse = isH ? pt.clientX : pt.clientY;
      startPos   = isH ? piece.col  : piece.row;
      snappedPos = startPos;
      grid       = buildGrid(piece.id);

      document.addEventListener('mousemove', onMove);
      document.addEventListener('touchmove', onMove, { passive: false });
      document.addEventListener('mouseup',   onEnd);
      document.addEventListener('touchend',  onEnd);
    }

    function onMove(e) {
      e.preventDefault();
      const pt    = e.touches ? e.touches[0] : e;
      const delta = ((isH ? pt.clientX : pt.clientY) - startMouse) / CELL;
      const raw   = startPos + delta;

      const { lo, hi } = getAllowedRange(piece, grid);
      snappedPos = Math.round(clamp(raw, lo, hi));

      if (isH) el.style.left = (snappedPos * CELL) + 'px';
      else     el.style.top  = (snappedPos * CELL) + 'px';
    }

    function onEnd() {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('mouseup',   onEnd);
      document.removeEventListener('touchend',  onEnd);

      // Commit the last snapped position — already validated by getAllowedRange.
      if (isH) piece.col = snappedPos;
      else     piece.row = snappedPos;

      render();

      if (isWon()) {
        statusEl.textContent = '🎉 The worker escaped! Great job!';
        statusEl.className   = 'game-status win';
      }
    }

    el.addEventListener('mousedown',  onStart);
    el.addEventListener('touchstart', onStart, { passive: false });
  }

  // ── Puzzle setup ─────────────────────────────────────

  function loadPuzzle(p) {
    puzzle = p;
    // Deep copy piece positions into state
    state = p.pieces.map(pc => Object.assign({}, pc));
    statusEl.textContent = p.name + ' (difficulty: ' + p.difficulty + ')';
    statusEl.className = 'game-status';
    render();
  }

  function newPuzzle() {
    const p = PUZZLES[Math.floor(Math.random() * PUZZLES.length)];
    loadPuzzle(p);
  }

  // ── Hint ─────────────────────────────────────────────

  // TODO: BUG: These hints are not actually helpful at this time!
  // They just tell you which piece is very obviously in your way.

  function hint() {
    const worker = state.find(p => p.id === 'worker');
    // Find the first blocker to the right of the worker
    const grid   = buildGrid('worker');
    let blockerCol = EXIT_COL;
    for (let c = worker.col + worker.len; c < EXIT_COL; c++) {
      if (grid[worker.row][c]) { blockerCol = c; break; }
    }
    if (blockerCol === EXIT_COL) {
      statusEl.textContent = 'Hint: Slide the 👷 all the way right to escape!';
    } else {
      const blockerId = grid[worker.row][blockerCol];
      const blocker   = state.find(p => p.id === blockerId);
      statusEl.textContent = `Hint: Move the ${blocker.emoji} out of row ${worker.row + 1} first.`;
    }
    statusEl.className = 'game-status hint';
  }

  // ── Init ─────────────────────────────────────────────

  resetBtn.addEventListener('click', newPuzzle);
  hintBtn.addEventListener('click', hint);

  newPuzzle();

}());
