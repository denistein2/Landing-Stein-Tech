// Doodles de skills (base: ai-doodads). SVG inline para animar os grupos.
import type { ReactNode } from 'react'

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Robot({ x, arm, tool }: { x: number, arm: string, tool: ReactNode }) {
  return (
    <>
      <g className="skill-worker" transform={`translate(${x} 23)`}>
        <g className="skill-head">
          <rect x="0" y="0" width="42" height="29" rx="9"/>
          <path d="M21 0V-8"/>
          <circle cx="21" cy="-10" r="2"/>
          <rect x="7" y="7" width="28" height="15" rx="5"/>
          <g className="skill-eyes" fill="currentColor" stroke="none">
            <rect x="12" y="11" width="5" height="7" rx="2"/>
            <rect x="25" y="11" width="5" height="7" rx="2"/>
          </g>
          <path d="M-4 10v10 M46 10v10"/>
        </g>
        <g className="skill-body">
          <rect x="8" y="34" width="26" height="24" rx="6"/>
          <path d="M17 44h8 M21 40v8"/>
        </g>
        <g className="skill-legs">
          <path d="M13 58v12h-9 M29 58v12h9"/>
        </g>
        <g className="skill-arm-left">
          <path d="M8 38L-4 45l3 11"/>
          <circle cx="-1" cy="57" r="3"/>
        </g>
        <g className="skill-arm-right">
          <path d={arm}/>
        </g>
      </g>
      {tool}
    </>
  )
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg className="skill-doodle" viewBox="0 0 200 110" aria-hidden="true" focusable="false" {...stroke}>
      {children}
    </svg>
  )
}

export function AnalystDoodle() {
  return (
    <Frame>
      <Robot x={29} arm="M34 38l16 -13 11 5" tool={
        <>
          <g className="skill-tool-bob">
            <circle cx="101" cy="39" r="15"/>
            <circle cx="101" cy="39" r="11"/>
            <path d="M90 50L79 63"/>
          </g>
          <g className="skill-chart">
            <rect x="113" y="55" width="61" height="38" rx="5"/>
            <path d="M121 63v22h45 M127 79l10 -9 10 4 13 -11"/>
            <circle cx="160" cy="63" r="2"/>
          </g>
          <g className="skill-data">
            <path d="M131 23h25 M131 29h17 M131 35h21"/>
          </g>
        </>
      }/>
    </Frame>
  )
}

export function BuilderDoodle() {
  return (
    <Frame>
      <Robot x={35} arm="M34 38l14 -9 13 4" tool={
        <>
          <g className="skill-tool-bob">
            <rect x="96" y="43" width="27" height="22" rx="4"/>
            <path d="M103 50l-3 4 3 4 M116 50l3 4 -3 4 M111 49l-3 10"/>
          </g>
          <g className="skill-stack">
            <rect x="99" y="72" width="28" height="21" rx="3"/>
            <rect x="130" y="72" width="28" height="21" rx="3"/>
            <rect x="130" y="49" width="28" height="20" rx="3"/>
            <path d="M108 82h10 M139 82h10 M139 59h10"/>
          </g>
        </>
      }/>
    </Frame>
  )
}

export function EngineerDoodle() {
  return (
    <Frame>
      <Robot x={28} arm="M34 38l15 -4 10 -13" tool={
        <>
          <g className="skill-tool-bob">
            <path d="M88 44l21 -22 m-4 -5 4 5 6 -1 2 -6 M88 44l-3 5 4 4 5 -4"/>
          </g>
          <g className="skill-gear">
            <polygon points="152.00,57.00 156.69,60.91 155.78,64.73 149.82,66.08 148.18,68.76 149.68,74.68 146.69,77.23 141.08,74.82 138.18,76.02 135.91,81.69 132.00,82.00 128.87,76.75 125.82,76.02 120.65,79.28 117.31,77.23 117.86,71.14 115.82,68.76 109.72,68.35 108.22,64.73 112.25,60.13 112.00,57.00 107.31,53.09 108.22,49.27 114.18,47.92 115.82,45.24 114.32,39.32 117.31,36.77 122.92,39.18 125.82,37.98 128.09,32.31 132.00,32.00 135.13,37.25 138.18,37.98 143.35,34.72 146.69,36.77 146.14,42.86 148.18,45.24 154.28,45.65 155.78,49.27 151.75,53.87"/>
            <circle cx="132" cy="57" r="10"/>
            <circle cx="132" cy="57" r="4"/>
          </g>
          <g className="skill-sparks">
            <path d="M160 23v9 M155 27h10 M169 49h7"/>
          </g>
        </>
      }/>
    </Frame>
  )
}

export function OperatorDoodle() {
  return (
    <Frame>
      <Robot x={28} arm="M34 38l16 9 17 0" tool={
        <>
          <g className="skill-tool-bob">
            <rect x="101" y="18" width="72" height="51" rx="6"/>
            <path d="M107 27h60 M112 35l7 6 -7 6 M126 47h13 M137 69v10 M123 79h28"/>
            <circle cx="109" cy="23" r="1"/>
            <circle cx="114" cy="23" r="1"/>
          </g>
          <g className="skill-keyboard">
            <path d="M100 83h63l8 10H92z M106 87h48 M110 90h39"/>
          </g>
          <g className="skill-cursor">
            <path d="M143 47h6"/>
          </g>
        </>
      }/>
    </Frame>
  )
}

export function OrchestratorDoodle() {
  return (
    <Frame>
      <Robot x={25} arm="M34 38l16 -11 15 0" tool={
        <>
          <g className="skill-lines">
            <path d="M101 49h15V24h24 M116 49v27h24 M116 49h24"/>
            <circle cx="116" cy="49" r="3"/>
          </g>
          <g className="skill-node skill-node-1">
            <rect x="87" y="39" width="14" height="20" rx="3"/>
            <path d="M92 46h4 M92 51h4"/>
          </g>
          <g className="skill-node skill-node-2">
            <rect x="140" y="13" width="30" height="22" rx="3"/>
            <path d="M148 24h14"/>
          </g>
          <g className="skill-node skill-node-3">
            <rect x="140" y="40" width="30" height="22" rx="3"/>
            <path d="M148 51h14"/>
          </g>
          <g className="skill-node skill-node-4">
            <rect x="140" y="67" width="30" height="22" rx="3"/>
            <path d="M148 78h14"/>
          </g>
        </>
      }/>
    </Frame>
  )
}
