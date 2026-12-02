import { ArrowRight, Check, Copy, Sparkles } from 'lucide-react'
import { type ScaleStep } from '@/lib/scale'

type PreviewProps = { steps: ScaleStep[]; text: string; heading: string; body: string; copy: (text: string, message: string) => void }

export function TypeScale({ steps, text, heading, body, copy }: PreviewProps) {
  return <section className="scale-list" aria-label="Generated type scale">{steps.map((step, i) => <div className="scale-row" key={step.key}>
    <div className="step-meta"><div className="step-title"><span className="step-index">{String(i + 1).padStart(2, '0')}</span><strong>{step.name}</strong></div><div className="step-details">{step.px}px <span>/</span> {step.rem}rem <span>·</span> {step.lineHeight} lh</div>{step.px < 14 && <span className="size-warning">{'Small text (<14px)'}</span>}</div>
    <div className="sample" style={{ fontFamily: `'${i < 5 ? heading : body}', sans-serif`, fontSize: step.fluid, lineHeight: step.lineHeight, fontWeight: i < 5 ? 600 : 400 }}>{text || 'Your preview text goes here.'}</div>
    <button className="copy-icon" title={`Copy ${step.name} CSS`} aria-label={`Copy ${step.name} CSS`} onClick={() => copy(`font-family: '${i < 5 ? heading : body}', sans-serif;\nfont-size: ${step.fluid};\nline-height: ${step.lineHeight};`, `${step.name} CSS copied`)}><Copy size={15}/></button>
  </div>)}</section>
}

export function MockupPreview({ steps, heading, body }: PreviewProps) {
  const step = (key: string) => steps.find((item) => item.key === key)!
  return <section className="mockup" style={{ fontFamily: `'${body}', sans-serif` }} aria-label="SaaS landing page preview">
    <div className="mockup-nav"><div className="mockup-logo"><span>◈</span> layers</div><div className="mockup-links"><span>Product</span><span>Solutions</span><span>Resources</span></div><button>Get started <ArrowRight size={14}/></button></div>
    <div className="mockup-body"><div className="mockup-hero"><div className="mockup-tag"><Sparkles size={13}/> YOUR WORK, IN SYNC</div><h2 style={{ fontFamily: `'${heading}', sans-serif`, fontSize: step('display').fluid, lineHeight: step('display').lineHeight }}>Make space for your best work.</h2><p style={{ fontSize: step('body-lg').fluid, lineHeight: step('body-lg').lineHeight }}>A calmer way to bring your team, ideas, and projects together. Everything you need to move from thinking to doing.</p><div className="mockup-actions"><button>Start building <ArrowRight size={15}/></button><span>Explore the platform ↗</span></div><div className="mockup-proof"><div className="avatar-stack"><i>J</i><i>M</i><i>A</i></div><span>Join 2,000+ teams making space for more.</span></div></div>
      <div className="pricing-card"><div className="pricing-top"><div><div className="pricing-label">A LITTLE MORE ROOM</div><h3 style={{ fontFamily: `'${heading}', sans-serif`, fontSize: step('h3').fluid, lineHeight: step('h3').lineHeight }}>Pro plan</h3></div><span>POPULAR</span></div><p>For teams ready to do their best work together.</p><div className="price" style={{ fontFamily: `'${heading}', sans-serif`, fontSize: step('h1').fluid, lineHeight: step('h1').lineHeight }}>$24 <small>/ month</small></div><button>Get started <ArrowRight size={15}/></button><div className="pricing-divider"/><div className="pricing-includes">EVERYTHING YOU NEED</div>{['Unlimited projects', 'Collaborative workspace', 'Advanced insights', 'Priority support'].map(item => <div className="pricing-feature" key={item}><Check size={15}/>{item}</div>)}</div>
    </div>
  </section>
}

export function ExportTokens({ css, tailwind, copy }: { css: string; tailwind: string; copy: (text: string, message: string) => void }) {
  return <section className="export-panel"><div className="export-intro"><div><h2>Ready to put it to work?</h2><p>Copy your generated tokens into your project and keep your system in sync.</p></div><button className="primary-button" onClick={() => copy(`${css}\n\n${tailwind}`, 'All tokens copied')}><Copy size={15}/> Copy all</button></div><div className="code-grid"><div className="code-card"><div className="code-header"><div><span className="code-dot"/> CSS CUSTOM PROPERTIES</div><button onClick={() => copy(css, 'CSS tokens copied')} aria-label="Copy CSS tokens"><Copy size={15}/></button></div><pre><code>{css}</code></pre></div><div className="code-card"><div className="code-header"><div><span className="code-dot"/> TAILWIND CONFIG</div><button onClick={() => copy(tailwind, 'Tailwind config copied')} aria-label="Copy Tailwind config"><Copy size={15}/></button></div><pre><code>{tailwind}</code></pre></div></div><p className="export-note">Fluid type scales between 320px and 1440px. Spacing is based on your selected base size.</p></section>
}
