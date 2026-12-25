// x position and width of each cover that lifts off a letter during the intro.
const LIDS = [[6, 192], [198, 192], [388, 192], [581, 193], [762, 202], [962, 144], [1106, 161]] as const

export function Wordmark() {
  return (
    <svg viewBox="0 120 1280 190" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <mask id="wordmark-mask">
          <rect width="1280" height="310" fill="#fff" />
          <text x="640" y="285" textAnchor="middle" fill="#000" fontFamily="Hanken, Arial, sans-serif" fontWeight="900" fontSize="128" letterSpacing="-8">Y&A DEVSTUDIO</text>
        </mask>
      </defs>
      <rect x="-4" y="116" width="1288" height="198" fill="#000" mask="url(#wordmark-mask)" fillRule="evenodd" />
      <g fill="#000">
        {LIDS.map(([x, width]) => (
          <rect key={x} className="lid" x={x} y="136" width={width} height="160" />
        ))}
      </g>
    </svg>
  )
}
