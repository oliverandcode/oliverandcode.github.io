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
//    size    = 'worker' | 'short' | 'long' 
//              Controls CSS class. 
//              Pieces are color-coded by size. 
//              Worker piece is its own color.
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
        { id:'p1',     emoji:'🗜️', type:'v',      col:5, row:0, len:2, size: 'short'  }, // short vertical, top right
        { id:'p2',     emoji:'🧱', type:'v',      col:2, row:1, len:2, size: 'short'  }, // short vertical, in front of worker
        { id:'p3',     emoji:'⚙️', type:'v',      col:4, row:1, len:2, size: 'short'  }, // short vertical
        { id:'p4',     emoji:'🔨', type:'v',      col:3, row:2, len:2, size: 'short'  }, // short vertical
        { id:'p5',     emoji:'🔩', type:'v',      col:5, row:2, len:2, size: 'short'  }, // short vertical, blocking exit
        { id:'p6',     emoji:'🧰', type:'v',      col:4, row:3, len:2, size: 'short'  }, // short vertical
        { id:'p7',     emoji:'🚜', type:'h',      col:2, row:0, len:3, size: 'long'   }, // long  horizontal
        { id:'p8',     emoji:'🔧', type:'h',      col:0, row:1, len:2, size: 'short'  }, // short horizontal, next to worker
        { id:'p9',     emoji:'🏗️', type:'h',      col:0, row:3, len:3, size: 'long'   }, // long  horizontal, next to worker
        { id:'p10',    emoji:'🪚', type:'h',      col:0, row:4, len:2, size: 'short'  }, // short horizontal
        { id:'p11',    emoji:'🚜', type:'h',      col:1, row:5, len:3, size: 'long'   }, // long  horizontal
      ]
    },
    {
      name: "Rush Hour",
      difficulty: "medium",
      pieces: [
        { id:'worker', emoji:'👷', type:'worker', col:1, row:2, len:2, size: 'worker' },
        { id:'p1',     emoji:'🚜', type:'v',      col:0, row:0, len:3, size: 'long'   }, // long  vertical, behind worker
        { id:'p2',     emoji:'🧱', type:'v',      col:2, row:0, len:2, size: 'short'  }, // short vertical, above worker
        { id:'p3',     emoji:'⚙️', type:'v',      col:3, row:2, len:2, size: 'short'  }, // short vertical, in front of worker
        { id:'p4',     emoji:'🔨', type:'v',      col:4, row:1, len:2, size: 'short'  }, // short vertical
        { id:'p5',     emoji:'🦺', type:'v',      col:5, row:2, len:2, size: 'short'  }, // short vertical, blocking exit
        { id:'p6',     emoji:'🗜️', type:'h',      col:3, row:0, len:2, size: 'short'  }, // short horizontal, up top
        { id:'p7',     emoji:'🔩', type:'h',      col:0, row:3, len:2, size: 'short'  }, // short horizontal, next to worker
        { id:'p8',     emoji:'🔧', type:'h',      col:1, row:4, len:2, size: 'short'  }, // short horizontal
        { id:'p9',     emoji:'🏗️', type:'h',      col:3, row:4, len:3, size: 'long'   }, // long  horizontal
        { id:'p10',    emoji:'🚜', type:'h',      col:0, row:5, len:3, size: 'long'   }, // long  horizontal, bottom row
        { id:'p11',    emoji:'🪚', type:'h',      col:3, row:5, len:2, size: 'short'  }, // short horizontal, bottom row
      ]
    },
    {
      name: "Foreman's Nightmare",
      difficulty: "hard",
      pieces: [
        { id:'worker', emoji:'👷', type:'worker', col:1, row:2, len:2, size: 'worker' },
        { id:'p1',     emoji:'🚜', type:'v',      col:0, row:3, len:3, size: 'long'   }, // long  vertical, bottom left
        { id:'p2',     emoji:'🦺', type:'v',      col:1, row:4, len:2, size: 'short'  }, // short vertical
        { id:'p3',     emoji:'⚙️', type:'v',      col:2, row:4, len:2, size: 'short'  }, // short vertical
        { id:'p4',     emoji:'🔨', type:'v',      col:3, row:1, len:2, size: 'short'  }, // short vertical, in front of worker
        { id:'p5',     emoji:'🏗️', type:'v',      col:4, row:2, len:3, size: 'long'   }, // long  vertical
        { id:'p6',     emoji:'🧱', type:'v',      col:5, row:2, len:2, size: 'short'  }, // short vertical, blocking exit
        { id:'p7',     emoji:'🧰', type:'v',      col:5, row:4, len:2, size: 'short'  }, // short vertical
        { id:'p8',     emoji:'🚜', type:'h',      col:0, row:0, len:3, size: 'long'   }, // long  horizontal, top left
        { id:'p9',     emoji:'🗜️', type:'h',      col:3, row:0, len:2, size: 'short'  }, // short horizontal, top row
        { id:'p10',    emoji:'🏗️', type:'h',      col:0, row:1, len:3, size: 'long'   }, // long  horizontal, next to worker
        { id:'p11',    emoji:'🪚', type:'h',      col:1, row:3, len:2, size: 'short'  }, // short horizontal, next to worker
        { id:'p12',    emoji:'🔧', type:'h',      col:3, row:5, len:2, size: 'short'  }, // short horizontal, bottom row
      ]
    }
  ];

  const CELL        = 60;
  const GRID_LIMIT  = 6;
  // const EXIT_ROW = 2;  // the worker must exit from this row // NOTE: unused

  let state  = [];        // current piece positions {id, col, row, ...}
  // let puzzle = null;   // NOTE: unused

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
      if (piece.type === 'v') { cells.push({ c: piece.col, r: piece.row + i }); }
      else                    { cells.push({ c: piece.col + i, r: piece.row }); }
    }
    return cells;
  }

  // Build a 2D grid of piece IDs, optionally excluding one piece
  // (the one currently being dragged). Used for collision detection.
  function buildGrid(exceptId) {
    const grid = Array.from({ length: GRID_LIMIT }, () => Array(GRID_LIMIT).fill(null));
    state.forEach(piece => {
      if (piece.id === exceptId) { return; }
      occupiedCells(piece).forEach(({ c: col, r: row }) => {
        if (row >= 0 && row < GRID_LIMIT && col >= 0 && col < GRID_LIMIT) { grid[row][col] = piece.id; }
      });
    });
    return grid;
  }

  // Compute the allowed [lo, hi] range for a piece given the current grid.
  // Single source of truth — used by both onMove and onEnd.
  function getAllowedRange(piece, grid) {
    const isVertical = (piece.type == 'v');
    const position   = isVertical ? piece.row : piece.col;
    let   lo         = 0;
    let   hi         = GRID_LIMIT - piece.len;

    if (isVertical) {
      for (let row = position - 1; row >= 0; row--) {
        if (grid[row][piece.col]) { lo = row + 1; break; }
      }
      for (let row = position + 1; row < GRID_LIMIT; row++) {
        if (grid[row][piece.col]) { hi = row - piece.len; break; }
      }
    } else {
      for (let col = position - 1; col >= 0; col--) {
        if (grid[piece.row][col]) { lo = col + 1; break; }
      }
      for (let col = position + 1; col < GRID_LIMIT; col++) {
        if (grid[piece.row][col]) { hi = col - piece.len; break; }
      }
    }

    return { lo, hi };
  }

  function isWon() {
    const worker = state.find(piece => piece.id === 'worker');
    // Worker exits when its right edge reaches column GRID_LIMIT
    return worker.col + worker.len >= GRID_LIMIT;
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
    const isVertical = (piece.type == 'v');
    let startMouse, startPosition, grid;

    // NOTE: snappedPosition is updated every onMove and committed in onEnd.
    // We never re-derive position from pixels — that's what caused overlaps in the previous iteration.
    let snappedPosition;

    function onStart(e) {
      e.preventDefault();
      const point     = e.touches ? e.touches[0] : e;
      startMouse      = isVertical ? point.clientY : point.clientX;
      startPosition   = isVertical ? piece.row : piece.col;
      snappedPosition = startPosition;
      grid            = buildGrid(piece.id);

      document.addEventListener('mousemove',  onMove);
      document.addEventListener('touchmove',  onMove, { passive: false });
      document.addEventListener('mouseup',    onEnd);
      document.addEventListener('touchend',   onEnd);
    }

    function onMove(e) {
      e.preventDefault();
      const point = e.touches ? e.touches[0] : e;
      const delta = ((isVertical ? point.clientY : point.clientX) - startMouse) / CELL;
      const raw   = startPosition + delta;

      const { lo, hi } = getAllowedRange(piece, grid);
      snappedPosition  = Math.round(clamp(raw, lo, hi));

      if (isVertical) { el.style.top  = (snappedPosition * CELL) + 'px'; }
      else            { el.style.left = (snappedPosition * CELL) + 'px'; }
    }

    function onEnd() {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('mouseup',   onEnd);
      document.removeEventListener('touchend',  onEnd);

      // Commit the last snapped position — already validated by getAllowedRange.
      if (isVertical) { piece.row = snappedPosition; }
      else            { piece.col = snappedPosition; }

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

  function loadPuzzle(puzzle) {
    // Deep copy piece positions into state
    state = puzzle.pieces.map(pc => Object.assign({}, pc));
    statusEl.textContent = puzzle.name + ' (difficulty: ' + puzzle.difficulty + ')';
    statusEl.className = 'game-status';
    render();
  }

  function newPuzzle() {
    const puzzle = PUZZLES[Math.floor(Math.random() * PUZZLES.length)];
    loadPuzzle(puzzle);
  }

  // ── Hint ─────────────────────────────────────────────

  // TODO: BUG: These hints are not actually helpful at this time!
  // They just tell you which piece is very obviously in your way.

  function hint() {
    const worker   = state.find(piece => piece.id === 'worker');
    // Find the first blocker to the right of the worker
    const grid     = buildGrid('worker');
    let blockerCol = GRID_LIMIT;

    for (let c = worker.col + worker.len; c < GRID_LIMIT; c++) {
      if (grid[worker.row][c]) { blockerCol = c; break; }
    }
    if (blockerCol === GRID_LIMIT) {
      statusEl.textContent = 'Hint: Slide the 👷 all the way right to escape!';
    } else {
      const blockerId = grid[worker.row][blockerCol];
      const blocker   = state.find(piece => piece.id === blockerId);
      statusEl.textContent = `Hint: Move the ${blocker.emoji} out of row ${worker.row + 1} first.`;
    }
    statusEl.className = 'game-status hint';
  }

  // ── Init ─────────────────────────────────────────────

  resetBtn.addEventListener('click', newPuzzle);
  hintBtn.addEventListener('click', hint);

  newPuzzle();

}());
