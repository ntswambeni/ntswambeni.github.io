/**
 * Generates the paper-grain textures used on the first and last screens.
 *
 *   node scripts/make-grain.mjs
 *
 * Each texture is a small tileable PNG with sparse, irregular clusters of
 * pixels ("misshapen little squares"). CSS draws it enlarged with
 * `image-rendering: pixelated`, so every pixel becomes a crisp square.
 * The speck colours are tints of each theme's page colour, at low opacity,
 * so they blend into the background instead of sitting on top of it.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const SIZE = 128; // tile size in pixels (drawn at 3x → 384px)
const OUT = 'src/app/textures';

// Small seeded PRNG so the texture is the same on every run.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** tones: [r, g, b, alpha 0-255, weight] — speck colours and how often each is used */
function texture({ seed, density, tones }) {
  const rand = rng(seed);
  const px = new Uint8Array(SIZE * SIZE * 4); // transparent RGBA
  const total = tones.reduce((n, t) => n + t[4], 0);
  const pickTone = () => {
    let r = rand() * total;
    for (const t of tones) if ((r -= t[4]) <= 0) return t;
    return tones[0];
  };
  const blobs = Math.round(SIZE * SIZE * density);
  for (let i = 0; i < blobs; i++) {
    const [r, g, b, a] = pickTone();
    let x = Math.floor(rand() * SIZE);
    let y = Math.floor(rand() * SIZE);
    const cells = 1 + Math.floor(rand() * rand() * 4); // mostly 1–2 pixels, sometimes up to 4
    for (let c = 0; c < cells; c++) {
      const o = ((y % SIZE) * SIZE + (x % SIZE)) * 4;
      px[o] = r; px[o + 1] = g; px[o + 2] = b; px[o + 3] = a;
      // random step to a neighbouring pixel: wraps around, so the tile stays seamless
      const d = Math.floor(rand() * 4);
      x = (x + (d === 0 ? 1 : d === 1 ? SIZE - 1 : 0)) % SIZE;
      y = (y + (d === 2 ? 1 : d === 3 ? SIZE - 1 : 0)) % SIZE;
    }
  }
  return px;
}

// --- minimal PNG encoder (RGBA, 8 bit) -------------------------------------
const CRC = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function png(rgba) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(SIZE, 0);
  header.writeUInt32BE(SIZE, 4);
  header[8] = 8; // bit depth
  header[9] = 6; // RGBA
  const raw = Buffer.alloc((SIZE * 4 + 1) * SIZE);
  for (let y = 0; y < SIZE; y++) {
    raw[y * (SIZE * 4 + 1)] = 0; // filter: none
    Buffer.from(rgba.buffer, y * SIZE * 4, SIZE * 4).copy(raw, y * (SIZE * 4 + 1) + 1);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

mkdirSync(OUT, { recursive: true });

// Light paper (#fbfaf7): warm taupe specks, a few lighter "fibres".
writeFileSync(`${OUT}/grain-light.png`, png(texture({
  seed: 7,
  density: 0.075,
  tones: [
    [150, 135, 110, 38, 5],
    [120, 108, 90, 52, 3],
    [190, 178, 155, 46, 2],
  ],
})));

// Dark paper (#0d1424): pale blue-grey specks plus a few deeper shadows.
writeFileSync(`${OUT}/grain-dark.png`, png(texture({
  seed: 11,
  density: 0.075,
  tones: [
    [120, 140, 180, 30, 5],
    [160, 178, 210, 22, 2],
    [2, 6, 16, 70, 3],
  ],
})));

console.log(`grain textures written to ${OUT}/`);
