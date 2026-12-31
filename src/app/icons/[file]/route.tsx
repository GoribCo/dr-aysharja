import { ImageResponse } from 'next/og'
import { APP_ICON_SIZES, getBrandColor } from '@/lib/site/app-icon'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return APP_ICON_SIZES.map(size => ({ file: `icon-${size}.png` }))
}

/** A white medical cross on the doctor's brand color, sized to survive round and square masks. */
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const size = Number((await params).file.match(/\d+/)?.[0])
  const bar = (width: number, height: number) => <div style={{
    position: 'absolute', background: 'white', borderRadius: size * .03,
    width: size * width, height: size * height, left: size * (1 - width) / 2, top: size * (1 - height) / 2,
  }} />
  return new ImageResponse(<div style={{ display: 'flex', width: '100%', height: '100%', background: getBrandColor() }}>
    {bar(.5, .18)}{bar(.18, .5)}
  </div>, { width: size, height: size })
}
