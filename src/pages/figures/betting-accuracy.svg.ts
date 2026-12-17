// Wang et al., CISS 2025, Table I. https://doi.org/10.1109/CISS64860.2025.10944687
// Participant and hemisphere, bet accuracy (%), card accuracy (%).
const results = [
  ['P06 L', 77, 75],
  ['P07 R', 83, 77],
  ['P10 R', 76, 80],
  ['P12 R', 90, 80],
  ['P13 L', 81, 76],
  ['P15 R', 75, 76],
  ['P16 L', 84, 76],
  ['P16 R', 98, 78],
  ['P17 L', 81, 82],
  ['P18 L', 81, 80],
  ['P21 L', 79, 77],
] as const;

const x = (percent: number) => 82 + (percent - 70) * 12;

export function GET() {
  const ticks = [70, 80, 90, 100].map(value => `
    <g transform="translate(${x(value)} 0)">
      <path d="M0 91V384" stroke="#294463" stroke-dasharray="3 4"/>
      <text y="81" text-anchor="middle">${value}%</text>
    </g>`).join('');

  const rows = results.map(([id, bet, card], index) => `
    <g transform="translate(0 ${104 + 27 * index})">
      <title>${id} — bet ${bet}%, card ${card}%</title>
      <text y="5">${id}</text>
      <path d="M82 0H442" stroke="#213955"/>
      <path d="M${x(card)} 0H${x(bet)}" stroke="#90a8c7" stroke-width="2"/>
      <use href="#card" x="${x(card)}"/>
      <use href="#bet" x="${x(bet)}"/>
    </g>`).join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 494 422" width="988" height="844" font-family="monospace" font-size="16" fill="#bbcce1" role="img" aria-labelledby="title description">
    <title id="title">Bet and card prediction accuracy by participant and hemisphere</title>
    <desc id="description">The largest difference was in P16's right hemisphere. Bet prediction reached 98% accuracy and card prediction reached 78%. Data from Wang et al., CISS 2025, Table I.</desc>
    <defs>
      <circle id="bet" r="5" fill="#68ace5"/>
      <path id="card" d="M0 -6L6 0 0 6 -6 0Z" fill="#f1c400"/>
    </defs>
    <rect width="494" height="422" fill="#0a1b33"/>
    <g transform="translate(20 10)">
      <text y="28" fill="#f4f8ff" font-size="18" font-weight="bold">Prediction accuracy</text>
      <use href="#bet" x="270" y="22"/><text x="283" y="28">Bet</text>
      <use href="#card" x="363" y="22"/><text x="376" y="28">Card</text>
      <path d="M0 48H454" stroke="#294463"/>
      ${ticks}
      ${rows}
    </g>
  </svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
