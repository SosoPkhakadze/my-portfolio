// A hand-plotted ridge profile with deterministic fractal relief and moonlight.
// Run node scripts/landscape.mjs with FFmpeg installed to regenerate the illustration.
import { spawnSync } from 'node:child_process'

const w = 2880,
  h = 1110,
  pixels = Buffer.alloc(w * h * 3)
let seed = 253914
function dice() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}
const noiseTable = Float32Array.from({ length: 1024 * 1024 }, () => dice() * 2 - 1)
const lerp = (a, b, t) => a + (b - a) * t
const smooth = (x) => x * x * (3 - 2 * x)
const clamp = (x) => Math.min(1, Math.max(0, x))
const bell = (x, c, a) => Math.exp(-((x - c) ** 2) / (a * a))
function noise(x, y = 0) {
  const i = Math.floor(x),
    j = Math.floor(y),
    dx = smooth(x - i),
    dy = smooth(y - j)
  const x1 = i & 1023,
    x2 = (i + 1) & 1023,
    y1 = (j & 1023) * 1024,
    y2 = ((j + 1) & 1023) * 1024
  return lerp(
    lerp(noiseTable[y1 + x1], noiseTable[y1 + x2], dx),
    lerp(noiseTable[y2 + x1], noiseTable[y2 + x2], dx),
    dy,
  )
}
function field(x, y, n = 6, a = 0.53) {
  let s = 0,
    k = 1
  for (let i = 0; i < n; i++) {
    s += noise(x, y) * k
    k *= a
    const t = x * 1.935 + y * 0.605
    y = y * 1.935 - x * 0.605
    x = t
  }
  return s
}
const blend = (a, b, t) => a.map((v, i) => lerp(v, b[i], clamp(t)))
function put(x, y, c) {
  const i = (y * w + x) * 3
  pixels[i] = c[0]
  pixels[i + 1] = c[1]
  pixels[i + 2] = c[2]
}
const get = (x, y) => {
  const i = (y * w + x) * 3
  return [pixels[i], pixels[i + 1], pixels[i + 2]]
}
for (let x = 0; x < w; x++)
  for (let y = 0; y < h; y++) {
    const u = x / w,
      v = y / h
    const l = bell(u, 0.749, 0.215),
      far = bell(u, 0.97, 0.13) + bell(u, -0.07, 0.16)
    const scattered = field(u * 5 + 33, v * 6 + 27, 6),
      vapour = field(u * 9 + 5, v * 32 + scattered * 0.86, 6)
    const valley = bell(v, 0.57, 0.239) * (l + 0.55 * far)
    const b = Math.max(0, 0.074 * scattered + 0.041 * vapour)
    let c = blend([8, 14, 24], [31, 52, 80], (v + 0.25 * scattered) * 0.88 + valley * 0.4)
    c = blend(c, [111, 157, 197], valley * (0.84 + 0.09 * vapour) + b * 0.18)
    c = blend(c, [211, 197, 178], bell(v, 0.678, 0.08) * (0.13 + 0.23 * l) * (0.8 + vapour * 0.27))
    // Veils of cirrus carry the reflected light over the eastern summits.
    const reflection = bell(u, 0.793, 0.225) * bell(v, 0.455, 0.221)
    const strands = field(6.5 * u + 9, 62 * v - 8 * u + scattered * 0.74, 5, 0.52)
    c = blend(
      c,
      [128, 172, 213],
      reflection * (0.18 + 0.09 * strands) + 0.027 * strands * bell(v, 0.44, 0.28),
    )
    c = blend(c, [246, 188, 148], (l * 0.95 + far * 0.25) * bell(v, 0.58, 0.093) * (0.43 + vapour * 0.1))
    put(x, y, c)
  }
function ridge(knots, rough, offset) {
  let j = 0
  return Array.from({ length: w }, (_, x) => {
    const t = x / w
    while (knots[j + 1][0] < t) j++
    const [a, low] = knots[j],
      [b, high] = knots[j + 1]
    const line = lerp(low, high, (t - a) / (b - a))
    return Math.round(
      h * line +
        rough * (field(t * 23 + offset, 14, 9, 0.635) * 15 + field(t * 105 + offset, 98, 6, 0.61) * 4),
    )
  })
}
const peaks = [
  [
    [0, 0.54],
    [0.1, 0.65],
    [0.24, 0.698],
    [0.36, 0.64],
    [0.447, 0.687],
    [0.499, 0.55],
    [0.517, 0.574],
    [0.543, 0.528],
    [0.584, 0.556],
    [0.624, 0.391],
    [0.631, 0.4],
    [0.65, 0.469],
    [0.67, 0.433],
    [0.704, 0.38],
    [0.757, 0.448],
    [0.784, 0.403],
    [0.814, 0.524],
    [0.853, 0.48],
    [0.93, 0.61],
    [0.97, 0.5],
    [1, 0.45],
  ],
  [
    [0, 0.596],
    [0.05, 0.66],
    [0.08, 0.646],
    [0.25, 0.73],
    [0.31, 0.712],
    [0.397, 0.75],
    [0.441, 0.686],
    [0.475, 0.651],
    [0.508, 0.618],
    [0.525, 0.632],
    [0.563, 0.561],
    [0.588, 0.525],
    [0.61, 0.564],
    [0.628, 0.501],
    [0.639, 0.501],
    [0.659, 0.431],
    [0.673, 0.419],
    [0.68, 0.379],
    [0.687, 0.384],
    [0.698, 0.323],
    [0.705, 0.354],
    [0.713, 0.333],
    [0.719, 0.349],
    [0.736, 0.439],
    [0.75, 0.416],
    [0.773, 0.505],
    [0.79, 0.541],
    [0.818, 0.506],
    [0.857, 0.584],
    [0.877, 0.551],
    [0.896, 0.589],
    [0.934, 0.456],
    [0.966, 0.484],
    [0.98, 0.459],
    [1, 0.519],
  ],
  [
    [0, 0.67],
    [0.08, 0.75],
    [0.14, 0.729],
    [0.3, 0.84],
    [0.382, 0.755],
    [0.45, 0.727],
    [0.502, 0.698],
    [0.549, 0.59],
    [0.588, 0.664],
    [0.626, 0.694],
    [0.694, 0.572],
    [0.71, 0.538],
    [0.776, 0.638],
    [0.81, 0.619],
    [0.87, 0.541],
    [0.903, 0.576],
    [0.938, 0.55],
    [0.966, 0.492],
    [1, 0.44],
  ],
  [
    [0, 0.725],
    [0.12, 0.84],
    [0.256, 0.816],
    [0.36, 0.87],
    [0.49, 0.75],
    [0.528, 0.724],
    [0.556, 0.726],
    [0.623, 0.645],
    [0.671, 0.713],
    [0.704, 0.68],
    [0.759, 0.653],
    [0.796, 0.64],
    [0.834, 0.61],
    [0.89, 0.679],
    [1, 0.534],
  ],
  [
    [0, 0.76],
    [0.136, 0.84],
    [0.28, 0.885],
    [0.46, 0.861],
    [0.52, 0.822],
    [0.57, 0.788],
    [0.641, 0.73],
    [0.7, 0.781],
    [0.752, 0.741],
    [0.78, 0.716],
    [0.812, 0.692],
    [0.838, 0.701],
    [0.878, 0.735],
    [0.913, 0.711],
    [0.963, 0.66],
    [1, 0.595],
  ],
  [
    [0, 0.824],
    [0.1, 0.885],
    [0.208, 0.865],
    [0.271, 0.89],
    [0.35, 0.932],
    [0.48, 0.844],
    [0.587, 0.858],
    [0.69, 0.799],
    [0.748, 0.825],
    [0.831, 0.839],
    [0.883, 0.818],
    [0.942, 0.732],
    [1, 0.688],
  ],
]
const tones = [
  [
    [60, 85, 118],
    [136, 170, 199],
    [72, 100, 130],
  ],
  [
    [24, 43, 71],
    [203, 218, 238],
    [66, 98, 131],
  ],
  [
    [16, 30, 50],
    [119, 145, 173],
    [56, 83, 111],
  ],
  [
    [13, 25, 41],
    [39, 60, 84],
    [41, 63, 89],
  ],
  [
    [10, 19, 32],
    [24, 44, 65],
    [28, 46, 65],
  ],
  [
    [8, 15, 25],
    [19, 28, 42],
    [12, 21, 32],
  ],
]

// The middle ridge holds a tiny village, a winding track and a pair of stone towers.
function plot(x, y, c, a = 1) {
  x = Math.round(x)
  y = Math.round(y)
  if (x < 0 || x >= w || y < 0 || y >= h) return
  put(x, y, blend(get(x, y), c, a))
}
function shine(x, y, energy, sz) {
  const r = Math.ceil(7 * sz)
  for (let i = -r; i <= r; i++)
    for (let j = -r; j <= r; j++) {
      const d = (i * i + j * j) / (sz * sz)
      plot(
        x + i,
        y + j,
        [252, 158, 74],
        energy * (0.065 * Math.exp(-0.058 * d) + 0.36 * Math.exp(-0.47 * d)),
      )
      if (d < 3) plot(x + i, y + j, [255, 231, 165], energy * Math.exp(-1.1 * d))
    }
}
function pine(x, y, b, ink) {
  for (let i = 0; i < b; i++) {
    const radius = (0.8 + i * 0.158) * (0.63 + 0.4 * dice()),
      z = y - b + i
    plot(x, z, ink)
    for (let j = -radius; j < radius; j++) {
      if (Math.abs(j) < 1 || dice() > 0.25) plot(x + j, z + Math.abs(j) * 0.53 + dice() * 1.7, ink, 0.85)
    }
  }
}
function village(heights, n) {
  if (n === 3 || n === 4) {
    const scale = n === 4 ? 1 : 0.55
    for (let i = 0; i < 760; i++) {
      const x = Math.floor(w * (0.39 + 0.61 * dice()))
      pine(x, heights[x] + 4, (2 + 22 * dice() ** 3) * scale, n === 4 ? [10, 19, 32] : [17, 30, 48])
    }
    for (let g = 0; g < 14; g++) {
      const center = (n === 4 ? 0.54 : 0.46) + dice() * 0.45
      const spread = (0.012 + 0.04 * dice()) * scale
      const depth = dice() * 64 + 14
      const count = 6 + Math.round(42 * dice())
      for (let m = 0; m < count; m++) {
        const x = Math.round((center + (dice() + dice() - 1) * spread) * w)
        if (x < 1 || x >= w - 2) continue
        const y = Math.round(heights[x] + depth + (dice() + dice() - 1) * 26 * scale)
        shine(x, y, 0.18 + dice() ** 2 * 0.85, (0.78 + dice() * 1.5) * scale)
      }
    }
    if (n === 4) {
      for (let i = 0; i < 110; i++) {
        const t = dice(),
          x = Math.round((0.686 + 0.141 * t + 0.015 * Math.sin(t * 18)) * w)
        const y = Math.max(
          heights[x] + 2,
          Math.round(h * (0.806 - t * 0.088) + Math.sin(t * 21) * 4 + dice() * 6),
        )
        shine(x, y, 0.18 + dice() * 0.47, 0.6 + dice() * 0.83)
      }
      function house(at, width, height, tower = false) {
        const x = Math.floor(w * at),
          base = heights[x] + 7,
          top = base - height,
          slant = tower ? 0.085 : 0
        const cap = tower ? 3 : width * 0.22
        const cut = width * 0.3
        for (let j = -cap; j < height; j++) {
          const left = slant * (height - j)
          const edge = tower ? Math.max(0, left - (j < height * 0.19 ? 1.6 : 0)) : 0
          for (let i = Math.ceil(edge); i < width - edge; i++) {
            if (j < 0 && Math.abs(i - width * 0.46) > width * 0.58 * (1 + j / cap)) continue
            const rock = i < cut ? [11, 21, 34] : [17, 29, 44]
            plot(x + i, top + j, j < 2 ? [8, 17, 29] : rock)
          }
        }
        if (tower) for (let i = 0; i < 3; i++) plot(x + width * (0.34 + i * 0.174), top + 5, [8, 12, 25])
        for (let i = 0; i < 2; i++) {
          const xx = x + Math.floor(width * (i === 0 ? 0.44 : 0.71))
          shine(xx, base - 12, 1, 1.8)
          for (let q = 0; q < 3; q++) plot(xx, base - 13 + q, [255, 212, 129])
        }
        if (tower) shine(x + width * 0.58, top + height * 0.38, 1, 1.35)
      }
      house(0.78, 21, 18)
      house(0.793, 30, 23)
      house(0.803, 23, 58, true)
      house(0.81, 36, 22)
      house(0.821, 28, 80, true)
      house(0.829, 26, 28)
      house(0.84, 19, 18)
      house(0.85, 26, 22)
    }
  }
  if (n === 5)
    for (let i = 0; i < 1500; i++) {
      const x = Math.floor(dice() * (w - 1))
      const ht = 10 + (64 * bell(x / w, 0.998, 0.085) + 44 * bell(x / w, 0.01, 0.09) + 12) * dice() ** 1.7
      pine(x, heights[x] + 6, ht, [8, 15, 25])
    }
}

for (let n = 0; n < peaks.length; n++) {
  const heights = ridge(peaks[n], [0.88, 1, 0.68, 0.42, 0.23, 0.16][n], n * 58 + 12)
  const [shadow, snow, haze] = tones[n]
  for (let x = 0; x < w; x++) {
    const top = heights[x],
      a = heights[Math.max(0, x - 14)],
      b = heights[Math.min(w - 1, x + 14)]
    const facing = Math.min(1, Math.max(-1, (a - b) / 31))
    for (let y = top; y < h; y++) {
      const d = y - top,
        dy = d / h,
        u = x / w,
        v = y / h
      const crease = field(x / 133, n * 30 + y / 177, 4, 0.6)
      const k = x + (n === 1 ? 0.58 : 0.36) * d + crease * 17
      const strata = field(k / 21, y / 75, 5, 0.63)
      const face = field(k / 65, y / 155, 5, 0.57)
      const light = facing * 0.37 + 0.6 * face + 0.18 * strata + noise(k * 0.21, y * 0.14) * 0.13
      const elevation = clamp(1 - (v - 0.37) * 3.6)
      const frost = clamp(0.52 + elevation * 0.67 - dy * 3.5 + light - 0.62 + crease * 0.115)
      const crag = clamp(frost ** 2 * (0.39 + elevation * 0.55) + 0.12 * light + strata * 0.038)
      const mist = field(u * 10 + 100 + n * 14, v * 47 + 2, 4)
      const fog = clamp(
        (dy * 0.72 + Math.max(0, v - [0.56, 0.55, 0.62, 0.69, 0.75, 0.85][n]) * 0.92) * 2.9 + mist * 0.078,
      )
      const color = blend(blend(shadow, snow, crag), haze, fog)
      put(x, y, color)
    }
  }
  village(heights, n)
}
for (let x = 0; x < w; x++)
  for (let y = 0; y < h; y++) {
    const u = x / w,
      v = y / h
    const shading = 0.62 * bell(u, 0.29, 0.27) * bell(v, 0.57, 0.355)
    const c = blend(get(x, y), [9, 16, 26], shading)
    const g = (dice() + dice() - 1) * 5
    put(
      x,
      y,
      blend(
        c.map((z) => z + g),
        [10, 15, 22],
        smooth(clamp((v - 0.845) / 0.143)),
      ),
    )
  }
const f = spawnSync(
  'ffmpeg',
  [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    '-f',
    'rawvideo',
    '-pix_fmt',
    'rgb24',
    '-s',
    w + 'x' + h,
    '-i',
    '-',
    '-frames:v',
    '1',
    '-c:v',
    'libwebp',
    '-quality',
    '92',
    'src/assets/midnight.webp',
  ],
  { input: pixels },
)
if (f.status !== 0) throw new Error(f.stderr || f.error)
