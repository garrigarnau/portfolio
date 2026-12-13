// Pixel Arnau, matching the figurine: curly brown hair, grey quarter-zip, light blue collar, chinos, loafers.
// Drawn as SVG rects so it renders on the server and scales crisply.

const PAL: Record<string, string> = {
  H: '#6b4a32', h: '#8d6748', S: '#ecbf9f', s: '#d6a283', E: '#2a2320', M: '#b35a4a',
  C: '#a9c8ec', G: '#6c7078', g: '#54575e', Z: '#cfd3d8', P: '#dcc9a3', p: '#c3ae86', B: '#7a4a2c',
}

const ROWS = [
  '..hHhHhHh...', '.HhHHhHHhH..', '.HHhHHHHhHH.', '.HHSSSSSSHH.', '..SESSSSES..', '..SSSsSSSS..',
  '...SSMMSS...', '....SsSS....', '..CCGZZGCC..', '.GGGGZZGGGG.', 'GGGGGZGGGGGG', 'GGGGGGGGGGGG',
  'SGGGGGGGGGGS', 'SgGGGGGGGGgS', '..gggggggg..', '..PPPPPPPP..', '..PPP..PPP..', '..PPP..PPP..',
  '..PPp..pPP..', '..PPP..PPP..', '..BBB..BBB..', '.BBBB..BBBB.',
]

export default function Sprite({ className, title = 'Pixel Arnau' }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox={`0 0 12 ${ROWS.length}`} shapeRendering="crispEdges" role="img" aria-label={title}>
      {ROWS.flatMap((row, y) =>
        [...row].map((ch, x) => (PAL[ch] ? <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={PAL[ch]} /> : null)),
      )}
    </svg>
  )
}
