import { ChevronDown, Moon, RotateCcw, Sun } from 'lucide-react'
import { pairings, ratios } from '@/lib/scale'

type Props = {
  base: number; setBase: (value: number) => void
  ratio: number; setRatio: (value: number) => void
  pairing: number; setPairing: (value: number) => void
  text: string; setText: (value: string) => void
  dark: boolean; setDark: (value: boolean) => void
  reset: () => void
}

export function Controls({ base, setBase, ratio, setRatio, pairing, setPairing, text, setText, dark, setDark, reset }: Props) {
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark">T<span>.</span></div><div><div className="brand-name">TypeScale <span>Studio</span></div><div className="brand-subtitle">A tool for thoughtful typography</div></div></div>
    <div className="sidebar-content">
      <div className="panel-heading"><div><div className="eyebrow">YOUR WORKSPACE</div><h2>Scale settings</h2></div><button className="icon-button reset" onClick={reset} aria-label="Reset settings" title="Reset settings"><RotateCcw size={15}/></button></div>
      <p className="panel-intro">Fine-tune your foundation. Every change updates your preview instantly.</p>
      <div className="control-group base-group"><div className="label-row"><label htmlFor="base-number">Base font size</label><div className="number-wrap"><input id="base-number" type="number" min="12" max="24" value={base} onChange={(e) => { const n = Number(e.target.value); if (e.target.value !== '') setBase(Math.min(24, Math.max(12, n))) }} /><span>px</span></div></div><input className="range" aria-label="Base font size slider" type="range" min="12" max="24" value={base} onChange={(e) => setBase(Number(e.target.value))} style={{ background: `linear-gradient(to right, #4f46e5 ${(base - 12) / 12 * 100}%, #e7e7eb ${(base - 12) / 12 * 100}%)` }}/><div className="range-labels"><span>12px</span><span>24px</span></div></div>
      <div className="control-group"><label htmlFor="ratio">Scale ratio</label><div className="select-wrap"><select id="ratio" value={ratio} onChange={(e) => setRatio(Number(e.target.value))}>{ratios.map((item) => <option value={item.value} key={item.name}>{item.name} ({item.value.toFixed(3)})</option>)}</select><ChevronDown size={16}/></div><p className="help">The harmony between each step.</p></div>
      <div className="control-group"><label htmlFor="pairing">Font pairing</label><div className="select-wrap"><select id="pairing" value={pairing} onChange={(e) => setPairing(Number(e.target.value))}>{pairings.map((item, index) => <option value={index} key={item.name}>{item.name} ({item.description})</option>)}</select><ChevronDown size={16}/></div><p className="help">Heading + body typeface</p></div>
      <div className="control-group"><div className="label-row"><label htmlFor="preview-text">Preview text</label><span className="optional">EDITABLE</span></div><textarea id="preview-text" rows={3} value={text} onChange={(e) => setText(e.target.value)} maxLength={160}/><p className="help">Make it yours with a line of your own.</p></div>
      <div className="control-group theme-group"><div><label>Preview theme</label><p className="help">Set the mood for your canvas.</p></div><div className="theme-toggle" aria-label="Preview theme"><button onClick={() => setDark(false)} className={!dark ? 'selected' : ''} aria-pressed={!dark} aria-label="Light preview"><Sun size={16}/></button><button onClick={() => setDark(true)} className={dark ? 'selected' : ''} aria-pressed={dark} aria-label="Dark preview"><Moon size={15}/></button></div></div>
    </div>
    <div className="sidebar-footer"><span className="footer-dot"/> Made for the details <span className="footer-version">V 1.0</span></div>
  </aside>
}
