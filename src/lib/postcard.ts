import { NIGHT_SCENE, type SceneId } from '@/data/scenes'

// Draws the guest's postcard on a canvas, in the browser. The colours are fixed: it is a picture of
// a paper card, so it does not follow the day and night palette of the page.

export const CARD_WIDTH = 1900
export const CARD_HEIGHT = 1090

const LEFT = 120
const PAPER = '#fff7e7'
const INK = '#0f3532'

export async function loadCardPicture(scene: SceneId): Promise<HTMLImageElement> {
  const image = new Image()
  image.src = `/images/scenes/${scene}-1920.webp`
  await image.decode()
  return image
}

// The message on at most two lines. A word that does not fit starts the second line; if that one is
// too long, the canvas squeezes it (the maxWidth of fillText).
export function splitMessage(message: string, fits: (line: string) => boolean): [string, string] {
  const words = message.trim().split(/\s+/)
  let count = words.length
  while (count > 0 && !fits(words.slice(0, count).join(' '))) count--
  return [words.slice(0, count).join(' '), words.slice(count).join(' ')]
}

type Card = {
  picture: Promise<HTMLImageElement>
  scene: SceneId
  place: string
  stops: readonly string[]
  message: string
}

export async function paintPostcard({ picture, scene, place, stops, message }: Card): Promise<Blob> {
  const image = await picture

  // next/font gives the families their names, so they are read from the page.
  const page = getComputedStyle(document.documentElement)
  const body = `${page.getPropertyValue('--font-dm-sans')}, sans-serif`
  const script = `${page.getPropertyValue('--font-caveat')}, cursive`
  // The text is passed too: letters such as ć and ł are in a separate font file.
  // allSettled: next/font's fallback needs Arial, and load() fails on a device without it (Android,
  // Linux). The canvas then simply uses the next font in the list.
  await Promise.allSettled([
    document.fonts.load(`600 67px ${script}`, message),
    document.fonts.load(`700 106px ${script}`, place),
    document.fonts.load(`600 38px ${body}`, stops.join('')),
    document.fonts.load(`700 32px ${body}`),
  ])

  const canvas = document.createElement('canvas')
  canvas.width = CARD_WIDTH
  canvas.height = CARD_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('No canvas')

  const night = scene === NIGHT_SCENE
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)
  ctx.drawImage(image, 44, 44, 1812, 774)

  // On the empty side of the illustration: the brand, the place and the stops.
  const ink = night ? '#fff4d7' : '#073634'
  ctx.fillStyle = ink
  ctx.font = `700 32px ${body}`
  ctx.fillText('N O R B I L    /    M O N T E N E G R O', LEFT, 165, 490)
  ctx.font = `700 106px ${script}`
  ctx.fillText(place, LEFT - 8, 310, 604)

  ctx.fillStyle = night ? '#ffb82c' : '#d44119'
  ctx.beginPath()
  ctx.moveTo(LEFT, 346)
  ctx.quadraticCurveTo(316, 320, 486, 334)
  ctx.lineTo(285, 341)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = ink
  ctx.font = `600 38px ${body}`
  stops.forEach((stop, index) => {
    const y = 445 + index * 65
    ctx.fillText(stop, LEFT + 42, y, 380)
    ctx.beginPath()
    ctx.arc(LEFT + 9, y - 12, 8, 0, Math.PI * 2)
    ctx.fill()
  })

  // On the paper under it: what the guest wrote.
  ctx.fillStyle = INK
  ctx.font = `600 67px ${script}`
  const [first, second] = splitMessage(message, (line) => ctx.measureText(line).width < 1570)
  if (first && second) {
    ctx.fillText(first, 88, 916, 1700)
    ctx.fillText(second, 88, 995, 1700)
  } else {
    ctx.fillText(first || second, 88, 955, 1700)
  }
  ctx.lineWidth = 3
  ctx.strokeStyle = '#e3d6c1'
  ctx.beginPath()
  ctx.moveTo(88, 1028)
  ctx.lineTo(1812, 1028)
  ctx.stroke()

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('No picture'))), 'image/jpeg', 0.95)
  })
}
