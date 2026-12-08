// Íconezinhos animados desenhados à mão em SVG — sem imagem raster.
// Cenas inspiradas nas ilustrações enviadas: estocagem de caixas, esteirinha,
// painel de indicadores, fluxo de processo e cadeia com chip central.
const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Person({ x, y, arms }: { x: number, y: number, arms: string }) {
  return (
    <g {...line}>
      <circle cx={x} cy={y} r="6"/>
      <path d={`M${x} ${y + 6} L${x} ${y + 26}`}/>
      <path d={arms}/>
      <path d={`M${x} ${y + 26} L${x - 7} ${y + 44} M${x} ${y + 26} L${x + 7} ${y + 44}`}/>
    </g>
  )
}

function Box({ x, y, w = 30, h = 30, label }: { x: number, y: number, w?: number, h?: number, label?: string }) {
  return (
    <g {...line}>
      <rect x={x} y={y} width={w} height={h} rx="3"/>
      {label && <text x={x + w / 2} y={y + h / 2 + 3} fontSize="8" fontFamily="monospace" textAnchor="middle" fill="currentColor" stroke="none">{label}</text>}
    </g>
  )
}

function Gear({ cx, cy, r = 8, teeth = 8 }: { cx: number, cy: number, r?: number, teeth?: number }) {
  const d = Array.from({ length: teeth }, (_, index) => {
    const angle = (index * Math.PI * 2) / teeth
    return `M${(cx + Math.cos(angle) * r).toFixed(1)} ${(cy + Math.sin(angle) * r).toFixed(1)} L${(cx + Math.cos(angle) * (r + 4)).toFixed(1)} ${(cy + Math.sin(angle) * (r + 4)).toFixed(1)}`
  }).join(' ')
  return (
    <g {...line}>
      <circle cx={cx} cy={cy} r={r}/>
      <circle cx={cx} cy={cy} r={r / 3}/>
      <path d={d} strokeWidth="3"/>
    </g>
  )
}

function Sparkle({ x, y, s = 6 }: { x: number, y: number, s?: number }) {
  return <path {...line} d={`M${x} ${y - s} L${x + s / 3} ${y - s / 3} L${x + s} ${y} L${x + s / 3} ${y + s / 3} L${x} ${y + s} L${x - s / 3} ${y + s / 3} L${x - s} ${y} L${x - s / 3} ${y - s / 3} Z`}/>
}

function Chip({ x, y, w = 38, h = 32 }: { x: number, y: number, w?: number, h?: number }) {
  return (
    <g {...line}>
      <rect x={x} y={y} width={w} height={h} rx="4"/>
      <Sparkle x={x + w / 2} y={y + h / 2} s={5}/>
      <path d={`M${x + 8} ${y} v-5 M${x + w / 2} ${y} v-5 M${x + w - 8} ${y} v-5`}/>
      <path d={`M${x + 8} ${y + h} v5 M${x + w / 2} ${y + h} v5 M${x + w - 8} ${y + h} v5`}/>
      <path d={`M${x} ${y + 8} h-5 M${x} ${y + h / 2} h-5 M${x} ${y + h - 8} h-5`}/>
      <path d={`M${x + w} ${y + 8} h5 M${x + w} ${y + h / 2} h5 M${x + w} ${y + h - 8} h5`}/>
    </g>
  )
}

function Server({ x, y, w = 34 }: { x: number, y: number, w?: number }) {
  return (
    <g {...line}>
      <rect x={x} y={y} width={w} height="8" rx="2"/>
      <rect x={x} y={y + 10} width={w} height="8" rx="2"/>
      <rect x={x} y={y + 20} width={w} height="8" rx="2"/>
      <circle cx={x + 5} cy={y + 4} r="1"/>
      <circle cx={x + 5} cy={y + 14} r="1"/>
      <circle cx={x + 5} cy={y + 24} r="1"/>
    </g>
  )
}

function Database({ x, y }: { x: number, y: number }) {
  const w = 26
  return (
    <g {...line}>
      <ellipse cx={x + w / 2} cy={y + 4} rx={w / 2} ry="4"/>
      <path d={`M${x} ${y + 4} v12 a${w / 2} 4 0 0 0 ${w} 0 v-12`}/>
      <ellipse cx={x + w / 2} cy={y + 4} rx={w / 2} ry="4"/>
    </g>
  )
}

function Lightning({ x, y }: { x: number, y: number }) {
  return <path {...line} d={`M${x + 7} ${y} L${x - 2} ${y + 12} L${x + 4} ${y + 12} L${x - 1} ${y + 24} L${x + 10} ${y + 10} L${x + 4} ${y + 10} Z`}/>
}

function PaperPlane({ x, y }: { x: number, y: number }) {
  return (
    <g {...line}>
      <path d={`M${x} ${y} L${x + 20} ${y - 7} L${x + 7} ${y + 9} L${x + 5} ${y + 2} Z`}/>
      <path d={`M${x + 7} ${y + 9} L${x + 9} ${y + 16} L${x + 12} ${y + 9}`}/>
    </g>
  )
}

function Robot({ x, y }: { x: number, y: number }) {
  return (
    <g {...line}>
      <rect x={x} y={y} width="16" height="14" rx="3"/>
      <circle cx={x + 5} cy={y + 7} r="1.5"/>
      <circle cx={x + 11} cy={y + 7} r="1.5"/>
      <path d={`M${x + 5} ${y + 11} Q${x + 8} ${y + 13} ${x + 11} ${y + 11}`}/>
      <path d={`M${x + 4} ${y} v-4 M${x + 12} ${y} v-4`}/>
      <circle cx={x + 4} cy={y - 5} r="1.5"/>
      <circle cx={x + 12} cy={y - 5} r="1.5"/>
    </g>
  )
}

/** Dois bonequinhos empilhando caixas: a caixa "+1" sobe e encaixa na pilha. */
export function EstocagemDoodle() {
  return (
    <svg className="doodle illustration-float" viewBox="0 0 360 160" aria-hidden="true" focusable="false">
      <path {...line} d="M8 148 H352" strokeDasharray="2 6"/>
      {/* pilha fixa */}
      <Box x={24} y={118}/>
      <Box x={58} y={118}/>
      <Box x={92} y={118}/>
      <g className="doodle-stack-slot">
        <Box x={42} y={88}/>
      </g>
      {/* caixa que sobe e encaixa */}
      <g className="doodle-stack-box">
        <Box x={42} y={118} label="+1"/>
      </g>
      {/* bonequinho esquerdo empurrando */}
      <Person x={18} y={100} arms="M18 110 L38 104 M20 116 L40 112"/>
      {/* bonequinho direito */}
      <Person x={300} y={100} arms="M300 110 L282 112 M300 116 L280 120"/>
      {/* caixa IA */}
      <Box x={268} y={118} label="IA"/>
      {/* ícones soltos */}
      <Sparkle x={170} y={36} s={6}/>
      <Gear cx={212} cy={56} r={8}/>
      <path {...line} d="M140 28 l8 8 m0 -8 l-8 8" opacity=".7"/>
      <path {...line} d="M330 40 v10 m-5 -5 h10" opacity=".7"/>
    </svg>
  )
}

/** Bonequinho empurrando caixas num carrinho e uma caixa andando na esteirinha. */
export function EsteiraDoodle() {
  return (
    <svg className="doodle illustration-float" viewBox="0 0 360 160" aria-hidden="true" focusable="false">
      <path {...line} d="M8 148 H352" strokeDasharray="2 6"/>
      {/* carrinho com caixas */}
      <g {...line}>
        <rect x={28} y={104} width="34" height="8" rx="2"/>
        <circle cx={34} cy={116} r="4"/>
        <circle cx={56} cy={116} r="4"/>
        <rect x={32} y={88} width="12" height="14"/>
        <rect x={46} y={88} width="12" height="14"/>
        <rect x={38} y={74} width="12" height="12"/>
      </g>
      <Person x={22} y={102} arms="M22 112 L44 110"/>
      {/* esteirinha */}
      <g {...line} opacity=".85">
        <path d="M116 130 H214"/>
        <path className="doodle-belt-flow" d="M120 134 H210" strokeDasharray="2 6"/>
        <path d="M125 130 v4 M137 130 v4 M149 130 v4 M161 130 v4 M173 130 v4 M185 130 v4 M197 130 v4 M209 130 v4"/>
      </g>
      {/* bonequinho em cima da esteira */}
      <Person x={146} y={86} arms="M149 96 L166 90 M151 102 L168 98"/>
      {/* caixa andando na esteira */}
      <g className="doodle-conveyor-box">
        <Box x={156} y={104} w={28} h={24} label="box"/>
      </g>
      {/* ícones no topo: banco, engrenagem, raio, servidor */}
      <Database x={146} y={28}/>
      <Gear cx={192} cy={40} r={8}/>
      <Lightning x={226} y={28}/>
      <Server x={248} y={34}/>
      <path {...line} d="M172 40 H182 M202 40 H216 M238 40 H244" opacity=".6"/>
      {/* bonequinho direito empurrando o servidor */}
      <Person x={310} y={100} arms="M310 110 L292 112"/>
      <Server x={262} y={118}/>
    </svg>
  )
}

/** Painel com gráficos, barras e engrenagem central, com bonequinhos operando. */
export function DashboardDoodle() {
  return (
    <svg className="doodle illustration-float" viewBox="0 0 360 160" aria-hidden="true" focusable="false">
      <path {...line} d="M8 148 H352" strokeDasharray="2 6"/>
      {/* tela do painel */}
      <g {...line}>
        <rect x={72} y={36} width="146" height="92" rx="6"/>
        <circle cx="84" cy="48" r="1.5"/>
        <circle cx="90" cy="48" r="1.5"/>
        <circle cx="96" cy="48" r="1.5"/>
        {/* linha do gráfico se desenhando */}
        <path className="doodle-chart-line" d="M84 104 L100 86 L114 94 L130 74 L146 82 L162 64 L178 70 L194 54" strokeDasharray="200" strokeDashoffset="200"/>
        {/* barras */}
        <rect x={200} y={78} width="8" height="18"/>
        <rect x={212} y={68} width="8" height="28"/>
        <rect x={224} y={58} width="8" height="38"/>
        {/* waveform */}
        <path d="M84 122 h8 l4 -8 l6 14 l5 -10 l4 4 h12"/>
        {/* engrenagem central com nós */}
        <g className="doodle-spin">
          <Gear cx={148} cy={118} r={5} teeth={6}/>
        </g>
        <path d="M148 113 v-6 M148 123 v6 M143 118 h-6 M153 118 h6"/>
        <circle cx={148} cy={100} r="2"/>
        <circle cx={132} cy={118} r="2"/>
        <circle cx={164} cy={118} r="2"/>
      </g>
      {/* bonequinho esquerdo apontando */}
      <Person x={46} y={96} arms="M49 106 L70 92"/>
      {/* bonequinho direito com medidor */}
      <Person x={300} y={100} arms="M300 110 L282 100"/>
      <g {...line}>
        <circle cx={266} cy={112} r="12"/>
        <path d="M266 112 L272 104"/>
        <path d="M258 102 a12 12 0 0 1 16 0" strokeDasharray="2 4"/>
      </g>
      {/* engrenagem pulsando à direita */}
      <g className="doodle-pulse">
        <Gear cx={322} cy={46} r={7} teeth={6}/>
      </g>
      <path {...line} d="M300 30 l4 4 m0 -4 l-4 4" opacity=".6"/>
    </svg>
  )
}

/** Fluxo: caixas → formas → chip com brilho → avião de papel. */
export function FluxoDoodle() {
  return (
    <svg className="doodle illustration-float" viewBox="0 0 360 160" aria-hidden="true" focusable="false">
      <path {...line} d="M8 148 H352" strokeDasharray="2 6"/>
      {/* pilha de caixas à esquerda */}
      <Box x={20} y={118}/>
      <Box x={52} y={118}/>
      <Box x={36} y={88}/>
      <Person x={16} y={100} arms="M19 110 L38 104"/>
      {/* bonequinho no centro com formas */}
      <Person x={108} y={96} arms="M111 106 L130 94"/>
      <g className="doodle-shape-flow" {...line} opacity=".85">
        <rect x={134} y={78} width="10" height="10"/>
        <path d="M150 88 L156 78 L162 88 Z"/>
        <circle cx="172" cy="83" r="5"/>
      </g>
      {/* fluxo para o chip */}
      <path {...line} d="M180 84 H194" strokeDasharray="3 3"/>
      <g className="doodle-chip">
        <Chip x={196} y={68} w={40} h={34}/>
      </g>
      <path {...line} d="M238 84 H252" strokeDasharray="3 3"/>
      {/* avião de papel e ícone de compartilhar */}
      <g className="doodle-plane">
        <PaperPlane x={268} y={80}/>
      </g>
      <g {...line}>
        <circle cx="306" cy="98" r="3"/>
        <circle cx="320" cy="90" r="3"/>
        <circle cx="320" cy="108" r="3"/>
        <path d="M309 96 L317 92 M309 100 L317 106"/>
      </g>
      <Person x={330} y={94} arms="M330 104 L312 98"/>
      <Sparkle x={190} y={28} s={5}/>
      <path {...line} d="M250 38 v8 m-4 -4 h8" opacity=".6"/>
    </svg>
  )
}

/** Cadeia: pilha → esteira → chip central → caixas → robô. */
export function CadeiaDoodle() {
  return (
    <svg className="doodle illustration-float" viewBox="0 0 360 160" aria-hidden="true" focusable="false">
      <path {...line} d="M8 148 H352" strokeDasharray="2 6"/>
      {/* bonequinho esquerdo empilhando */}
      <Person x={16} y={100} arms="M19 110 L38 104"/>
      <Box x={20} y={118}/>
      <Box x={52} y={118}/>
      <Box x={36} y={88}/>
      {/* esteira com caixa */}
      <g className="doodle-conveyor-box">
        <Box x={86} y={118} w={24} h={24}/>
      </g>
      <g {...line} opacity=".6">
        <path d="M78 142 H126" strokeDasharray="2 5"/>
        <path d="M86 142 v4 M98 142 v4 M110 142 v4 M122 142 v4"/>
      </g>
      {/* chip central */}
      <g className="doodle-chip">
        <Chip x={146} y={78} w={48} h={40}/>
      </g>
      {/* caixas saindo à direita */}
      <Box x={212} y={118} w={24} h={24}/>
      <Box x={244} y={118} w={24} h={24}/>
      {/* robô e braço */}
      <Robot x={290} y={112}/>
      <g {...line}>
        <path d="M316 92 L328 78 L340 84"/>
        <circle cx="328" cy="78" r="2"/>
      </g>
      <Person x={340} y={96} arms="M337 106 L320 100"/>
      <Sparkle x={170} y={28} s={6}/>
      <path {...line} d="M260 38 v8 m-4 -4 h8" opacity=".6"/>
    </svg>
  )
}
