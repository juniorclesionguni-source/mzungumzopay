// Generates icon-192.png and icon-512.png: "MP" initials on the brand green.
// Pure Node (zlib) PNG encoder so there are no extra dependencies.
import { deflateSync } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outDir = join(__dirname, '..', 'public')
mkdirSync(outDir, { recursive: true })

const BG = [0x1a, 0x6b, 0x45] // primary green
const FG = [0xff, 0xff, 0xff]

// 5x7 bitmap glyphs
const GLYPHS = {
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
}

function crc32(buf) {
  let c = ~0
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i]
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1))
  }
  return ~c >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const typeBuf = Buffer.from(type, 'ascii')
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([len, typeBuf, data, crcBuf])
}

function makePng(size) {
  // RGBA raw with filter byte per row
  const stride = size * 4
  const raw = Buffer.alloc((stride + 1) * size)
  const put = (x, y, rgb) => {
    const off = y * (stride + 1) + 1 + x * 4
    raw[off] = rgb[0]
    raw[off + 1] = rgb[1]
    raw[off + 2] = rgb[2]
    raw[off + 3] = 255
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) put(x, y, BG)

  // Layout "MP": two 5x7 glyphs with a gap, centered.
  const cell = Math.floor(size / 11) // pixel size of one glyph dot
  const glyphW = 5 * cell
  const gap = cell
  const totalW = glyphW * 2 + gap
  const startX = Math.floor((size - totalW) / 2)
  const startY = Math.floor((size - 7 * cell) / 2)
  const letters = ['M', 'P']
  letters.forEach((ch, idx) => {
    const rows = GLYPHS[ch]
    const ox = startX + idx * (glyphW + gap)
    for (let r = 0; r < 7; r++) {
      for (let cIdx = 0; cIdx < 5; cIdx++) {
        if (rows[r][cIdx] === '1') {
          for (let dy = 0; dy < cell; dy++)
            for (let dx = 0; dx < cell; dx++)
              put(ox + cIdx * cell + dx, startY + r * cell + dy, FG)
        }
      }
    }
  })

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // color type RGBA
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
  return png
}

for (const size of [192, 512]) {
  writeFileSync(join(outDir, `icon-${size}.png`), makePng(size))
  console.log(`wrote icon-${size}.png`)
}
