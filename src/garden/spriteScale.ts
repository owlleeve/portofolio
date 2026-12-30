// Scale2x follows matching edge colours through corners, preserving the source palette.
function doublePixels(source: ImageData): ImageData {
  const { width, height } = source
  const pixels = new Uint32Array(source.data.buffer)
  const result = new ImageData(width * 2, height * 2)
  const out = new Uint32Array(result.data.buffer)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x
      const center = pixels[i]
      const top = y ? pixels[i - width] : center
      const bottom = y + 1 < height ? pixels[i + width] : center
      const left = x ? pixels[i - 1] : center
      const right = x + 1 < width ? pixels[i + 1] : center
      const j = y * 2 * result.width + x * 2
      const edge = top !== bottom && left !== right

      out[j] = edge && left === top ? left : center
      out[j + 1] = edge && right === top ? right : center
      out[j + result.width] = edge && left === bottom ? left : center
      out[j + result.width + 1] = edge && right === bottom ? right : center
    }
  }
  return result
}

const rendered = new Map<string, string>()

// Orbit, showcase and the detail dialog all reuse the same six small sprites.
export function displaySprite(img: HTMLImageElement) {
  const { naturalWidth: w, naturalHeight: h, src } = img
  if (!w || !h || Math.max(w, h) > 32) return
  const cached = rendered.get(src)
  if (cached) {
    img.src = cached
    return
  }

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.drawImage(img, 0, 0)
  let frame = ctx.getImageData(0, 0, w, h)
  while (Math.max(frame.width, frame.height) < 200) frame = doublePixels(frame)
  canvas.width = frame.width
  canvas.height = frame.height
  ctx.putImageData(frame, 0, 0)
  const url = canvas.toDataURL()
  rendered.set(src, url)
  img.src = url
}
