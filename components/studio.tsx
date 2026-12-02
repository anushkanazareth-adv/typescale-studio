'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRight, Check, Code2, LayoutTemplate, Type } from 'lucide-react'
import { Controls } from '@/components/controls'
import { ExportTokens, MockupPreview, TypeScale } from '@/components/preview-panels'
import { makeScale, makeTokens, pairings, ratios } from '@/lib/scale'

const defaultText = 'Good design is as little design as possible.'
type Tab = 'scale' | 'mockup' | 'export'

export function Studio() {
  const [base, setBase] = useState(16)
  const [ratio, setRatio] = useState(1.25)
  const [pairing, setPairing] = useState(0)
  const [text, setText] = useState(defaultText)
  const [dark, setDark] = useState(false)
  const [tab, setTab] = useState<Tab>('scale')
  const [notice, setNotice] = useState('')
  const steps = useMemo(() => makeScale(base, ratio), [base, ratio])
  const fonts = pairings[pairing]
  const tokens = useMemo(() => makeTokens(steps, base, fonts.heading, fonts.body), [steps, base, fonts])
  const reset = () => { setBase(16); setRatio(1.25); setPairing(0); setText(defaultText); setDark(false) }
  const copy = async (content: string, message: string) => {
    try {
      await navigator.clipboard.writeText(content)
      setNotice(message)
    } catch {
      setNotice('Could not copy. Please select and copy the text manually.')
    }
    window.setTimeout(() => setNotice(''), 3000)
  }
  const currentRatio = ratios.find((item) => item.value === ratio)!
  const tabs = [{ id: 'scale' as const, label: 'Type Scale', icon: Type }, { id: 'mockup' as const, label: 'UI Mockup Preview', icon: LayoutTemplate }, { id: 'export' as const, label: 'Export Tokens', icon: Code2 }]
  return <div className="app-shell"><Controls {...{ base, setBase, ratio, setRatio, pairing, setPairing, text, setText, dark, setDark, reset }}/><main className="main-area"><header className="topbar"><div className="breadcrumb">WORKSPACE <span>/</span> <strong>TYPE SCALE</strong></div><div className="topbar-right"><span className="status-dot"/> ALL CHANGES LIVE <span className="topbar-separator"/><span>DESIGN TOOLKIT</span><ArrowUpRight size={14}/></div></header>
    <div className="main-content"><div className="page-heading"><div><div className="eyebrow"><span className="mini-square"/> THE FOUNDATION OF GOOD DESIGN</div><h1>Type scale <span>studio.</span></h1><p>A little rhythm goes a long way. Build a type system that feels just right.</p></div><div className="heading-aside"><span>TYPE SYSTEM</span><strong>01 <i>/</i> 03</strong></div></div>
      <div className="tabs" aria-label="Preview sections">{tabs.map(({id, label, icon: Icon}) => <button key={id} onClick={() => setTab(id)} className={tab === id ? 'active' : ''} aria-pressed={tab === id}><Icon size={16}/>{label}{id === 'export' && <ArrowUpRight className="tab-arrow" size={13}/>}</button>)}</div>
      <div className={`preview-canvas ${dark ? 'canvas-dark' : ''}`}><div className="canvas-header"><div><div className="canvas-kicker"><span/> LIVE PREVIEW</div><h2>{tab === 'scale' ? 'Your type scale' : tab === 'mockup' ? 'Your scale in context' : 'Your design tokens'}</h2><p>{tab === 'scale' ? 'A harmonious hierarchy, from the big picture to the fine print.' : tab === 'mockup' ? 'See your typography come to life in a real interface.' : 'A little structure, ready for your next project.'}</p></div><div className="canvas-meta"><span>BASE <strong>{base}PX</strong></span><span>RATIO <strong>{currentRatio.value.toFixed(3)}</strong></span></div></div>
        {tab === 'scale' && <TypeScale {...{ steps, text, heading: fonts.heading, body: fonts.body, copy }}/>} {tab === 'mockup' && <MockupPreview {...{ steps, text, heading: fonts.heading, body: fonts.body, copy }}/>} {tab === 'export' && <ExportTokens {...tokens} copy={copy}/>}
        <div className="canvas-footer"><span><span className="footer-dot"/> LIVE, AS YOU DESIGN</span><span>BUILT ON A {currentRatio.name.toUpperCase()} SCALE</span></div>
      </div><div className="bottom-note"><span>GOOD DESIGN STARTS WITH A GOOD FOUNDATION.</span><span>MADE FOR THE DETAILS <span>✳</span></span></div>
    </div></main><div className="toast" role="status" aria-live="polite" data-visible={!!notice}>{notice && <><Check size={15}/> {notice}</>}</div></div>
}
