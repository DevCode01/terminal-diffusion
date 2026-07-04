#!/usr/bin/env node

/**
 * terminal-diffusion — Gray-Scott Reaction-Diffusion Simulator
 *
 * A classic reaction-diffusion system (Gray-Scott model) rendered
 * in the terminal using ANSI colours.  Two chemicals U and V diffuse
 * and react on a grid, creating intricate organic patterns:
 * spots, stripes, maze-like worms, and travelling waves.
 *
 * No dependencies — 100 % Node.js stdlib.
 */

// ─── Gray-Scott parameters ─────────────────────────────────────────────
const COLS = 80;           // terminal width  (characters)
const ROWS = 30;           // terminal height (characters)
const ITERS = 600;         // simulation steps
const DU = 0.16;           // diffusion rate of U
const DV = 0.08;           // diffusion rate of V
const FEED = 0.035;        // feed  rate (try 0.025 – 0.060)
const KILL = 0.065;        // kill  rate (try 0.050 – 0.080)

// ─── Grids ──────────────────────────────────────────────────────────────
let gridU = new Float64Array(ROWS * COLS);
let gridV = new Float64Array(ROWS * COLS);

// Initialise: U = 1 everywhere, V = 1 in a central square (the "seed")
for (let y = 0; y < ROWS; y++) {
  for (let x = 0; x < COLS; x++) {
    const idx = y * COLS + x;
    gridU[idx] = 1.0;
    gridV[idx] = 0.0;
  }
}
// Seed a block of V in the centre to kick-start the reaction
const seedX = Math.floor(COLS / 2) - 5;
const seedY = Math.floor(ROWS / 2) - 5;
for (let y = seedY; y < seedY + 10; y++) {
  for (let x = seedX; x < seedX + 10; x++) {
    gridV[y * COLS + x] = 1.0;
  }
}

// ─── Laplacian kernel helper ──────────────────────────────────────────
function laplacian(grid, x, y) {
  const idx = y * COLS + x;
  const l = x > 0               ? grid[idx - 1] : grid[idx + COLS - 1]; // wrap
  const r = x < COLS - 1        ? grid[idx + 1] : grid[idx - COLS + 1];
  const u = y > 0               ? grid[idx - COLS] : grid[(ROWS - 1) * COLS + x];
  const d = y < ROWS - 1        ? grid[idx + COLS] : grid[x];
  const c = grid[idx];
  // 4 neighbours (von Neumann) — simpler and faster than 9-point
  return l + r + u + d - 4 * c;
}

// ─── Simulation step ──────────────────────────────────────────────────
function step() {
  const nextU = new Float64Array(ROWS * COLS);
  const nextV = new Float64Array(ROWS * COLS);

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const idx = y * COLS + x;
      const u = gridU[idx];
      const v = gridV[idx];

      const lapU = laplacian(gridU, x, y);
      const lapV = laplacian(gridV, x, y);

      const reaction = u * v * v;

      nextU[idx] = u + DU * lapU - reaction + FEED * (1 - u);
      nextV[idx] = v + DV * lapV + reaction - (FEED + KILL) * v;
    }
  }

  gridU = nextU;
  gridV = nextV;
}

// ─── ANSI rendering ───────────────────────────────────────────────────
function render() {
  const palette = ' .:-=+*#%@';     // 10 levels
  const paletteLen = palette.length;
  let out = '\x1b[H';               // cursor home

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const v = gridV[y * COLS + x];
      // clamp V to [0, 1] and map to palette index
      const idx = Math.min(Math.floor(v * paletteLen), paletteLen - 1);
      const ch = palette[idx] || ' ';
      // Use ANSI 256-colour on the background based on V concentration
      const grey = Math.min(232 + Math.floor(v * 23), 255);
      out += `\x1b[48;5;${grey}m${ch}`;
    }
    out += '\x1b[0m\n';
  }
  return out;
}

// ─── Main loop ────────────────────────────────────────────────────────
function main() {
  // Hide cursor + clear
  process.stdout.write('\x1b[?25l\x1b[2J');

  for (let i = 0; i < ITERS; i++) {
    step();
    process.stdout.write(render());
    // Pause a tiny bit so the animation is visible (approx 20 fps)
    // On slow terminals, remove the sleep for raw speed.
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 30);
  }

  // Show cursor again + output info
  process.stdout.write('\x1b[?25h');
  console.log(`\n✓ Simulation terminée (${ITERS} itérations)`);
  console.log(`  Paramètres: Du=${DU} Dv=${DV} Feed=${FEED} Kill=${KILL}`);
}

main();
