// QR Model 2, byte mode, error correction level L, versions 1–5.
const capacity = [[19, 7], [34, 10], [55, 15], [80, 20], [108, 26]];

function multiply(a, b) {
  let result = 0;
  while (b) {
    if (b & 1) result ^= a;
    a = (a << 1) ^ ((a & 128) ? 0x11d : 0);
    b >>>= 1;
  }
  return result;
}

function codewords(bytes, dataCount, parityCount) {
  const bits = [];
  const append = (value, length) => {
    for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1);
  };
  append(4, 4);
  append(bytes.length, 8);
  for (const byte of bytes) append(byte, 8);
  append(0, Math.min(4, dataCount * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  const values = [];
  for (let i = 0; i < bits.length; i += 8) values.push(bits.slice(i, i + 8).reduce((a, bit) => (a << 1) | bit, 0));
  for (let i = 0; values.length < dataCount; i++) values.push(i % 2 ? 0x11 : 0xec);

  let generator = [1];
  let root = 1;
  for (let i = 0; i < parityCount; i++) {
    const product = Array(generator.length + 1).fill(0);
    generator.forEach((coefficient, j) => {
      product[j] ^= coefficient;
      product[j + 1] ^= multiply(coefficient, root);
    });
    generator = product;
    root = multiply(root, 2);
  }
  const remainder = [...values, ...Array(parityCount).fill(0)];
  for (let i = 0; i < dataCount; i++) {
    const factor = remainder[i];
    for (let j = 1; j < generator.length; j++) remainder[i + j] ^= multiply(generator[j], factor);
  }
  return values.concat(remainder.slice(dataCount));
}

const masks = [
  (x, y) => (x + y) % 2 === 0,
  (_x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0,
  (x, y) => (x * y) % 2 + (x * y) % 3 === 0,
  (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0,
  (x, y) => ((x + y) % 2 + (x * y) % 3) % 2 === 0,
];

function place(values, size, mask) {
  const grid = Array.from({ length: size }, () => Array(size).fill(null));
  const set = (x, y, dark) => {
    if (x >= 0 && y >= 0 && x < size && y < size) grid[y][x] = Number(dark);
  };
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) {
      const distance = Math.max(Math.abs(x), Math.abs(y));
      set(cx + x, cy + y, distance !== 2 && distance !== 4);
    }
  }
  for (let i = 8; i < size - 8; i++) {
    set(i, 6, i % 2 === 0);
    set(6, i, i % 2 === 0);
  }
  if (size > 21) {
    for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) {
      set(size - 7 + x, size - 7 + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
    }
  }

  const format = 8 | mask;
  let check = format;
  for (let i = 0; i < 10; i++) check = (check << 1) ^ ((check >>> 9) * 0x537);
  const formatBits = ((format << 10) | check) ^ 0x5412;
  const bit = (i) => (formatBits >>> i) & 1;
  for (let i = 0; i <= 5; i++) set(8, i, bit(i));
  set(8, 7, bit(6));
  set(8, 8, bit(7));
  set(7, 8, bit(8));
  for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
  for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
  for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
  set(8, size - 8, true);

  let index = 0;
  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right = 5;
    const up = ((right + 1) & 2) === 0;
    for (let row = 0; row < size; row++) {
      const y = up ? size - 1 - row : row;
      for (const x of [right, right - 1]) {
        if (grid[y][x] !== null) continue;
        const data = index < values.length * 8 ? (values[index >>> 3] >>> (7 - (index & 7))) & 1 : 0;
        set(x, y, data ^ Number(masks[mask](x, y)));
        index++;
      }
    }
  }
  return grid;
}

function penalty(grid) {
  const size = grid.length;
  let points = 0;
  let dark = 0;
  function line(values) {
    const runs = values.join('').match(/0+|1+/g);
    for (const run of runs) if (run.length >= 5) points += run.length - 2;
    points += 40 * (values.join('').match(/10111010000|00001011101/g)?.length ?? 0);
  }
  for (let y = 0; y < size; y++) {
    line(grid[y]);
    line(grid.map((row) => row[y]));
    for (let x = 0; x < size; x++) {
      const value = grid[y][x];
      dark += value;
      if (y && x && value === grid[y][x - 1] && value === grid[y - 1][x] && value === grid[y - 1][x - 1]) points += 3;
    }
  }
  return points + 10 * Math.floor(Math.abs((dark * 100) / (size * size) - 50) / 5);
}

export function qrMatrix(text) {
  const bytes = new TextEncoder().encode(text);
  const choice = capacity.findIndex(([data]) => bytes.length <= data - 2);
  if (choice < 0) return null;
  const values = codewords(bytes, ...capacity[choice]);
  const size = 21 + choice * 4;
  const alternatives = masks.map((_, index) => {
    const grid = place(values, size, index);
    return { grid, score: penalty(grid) };
  });
  return alternatives.sort((a, b) => a.score - b.score)[0].grid;
}

export function drawQr(canvas, url) {
  const matrix = qrMatrix(url);
  if (!matrix) return false;
  const scale = 8;
  canvas.width = canvas.height = (matrix.length + 8) * scale;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#16251e';
  matrix.forEach((row, y) => row.forEach((dark, x) => {
    if (dark) ctx.fillRect((x + 4) * scale, (y + 4) * scale, scale, scale);
  }));
  return true;
}
