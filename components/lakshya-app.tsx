'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, Bookmark, Check, ChevronDown, Compass,
  Download, Heart, Menu, Plus, Scale, Share2, ShieldCheck,
  Sparkles, X,
} from 'lucide-react'
import {
  baseQuestions, careerFields, eligibleProgrammes, getAdaptiveSet,
  nextQuestion, programmeCategoryLabel, programmes, scoreAssessment, strengthsLabels, type Programme,
} from '@/lib/lakshya-engine'
import { createExplorationReportPdf } from '@/lib/report-pdf'
import { getStudentReportFilename } from '@/lib/student-report-filename'

type Profile = {
  fullName: string
  email: string
  countryCode: string
  phone: string
  institution: string
  level: string
  stream: string
  subject: string
  degree: string
  specialisation: string
  exploreFields: string[]
}
type View = 'home' | 'registration' | 'assessment' | 'report' | 'download'

const initialProfile: Profile = {
  fullName: '', email: '', countryCode: '+91', phone: '', institution: '', level: '', stream: '', subject: '',
  degree: '', specialisation: '', exploreFields: [],
}
const subjectOptions: Record<string, string[]> = {
  Science: ['PCMC', 'PCMB'],
  Commerce: ['Commerce'],
  Arts: ['Arts'],
  Diploma: ['Engineering'],
}
const interestOptions: Record<string, string[]> = {
  PCMC: ['Engineering', 'Architecture', 'Pharmacy', 'B.Sc.', 'BBA', 'B.Com'],
  PCMB: ['Medical', 'Dental', 'Nursing', 'Engineering', 'Pharmacy', 'Agriculture', 'Biotechnology', 'B.Sc.'],
  Commerce: ['B.Com', 'BBA', 'BCA', 'BA', 'CA', 'CS', 'CMA'],
  Arts: ['BA', 'B.Com', 'BBA', 'BCA', 'CA'],
  Engineering: ['Engineering'],

}
const programmeReferences = [
  { label: 'Kishkinda University — Curriculum & syllabi', url: 'https://www.kishkindauniversity.edu.in/academics/curriculum-and-syllabi' },
  { label: 'BITM Autonomous College — Programmes', url: 'https://www.bitm.edu.in/programs' },
]
const scaleLabels = ['Not for me', 'Not really', 'Maybe', 'I’d like it', 'I’d love it']
const strengthLabels = ['Need a lot of improvement', 'Still learning', 'Fairly comfortable', 'Good', 'One of my strengths']

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return <label className="field"><span>{label}{required && <span className="required"> *</span>}</span>{children}</label>
}

function SelectField({ label, required, value, onChange, options, placeholder }: { label: string; required?: boolean; value: string; onChange: (value: string) => void; options: string[]; placeholder: string }) {
  return <Field label={label} required={required}><span className="select-control"><select required={required} value={value} onChange={(event) => onChange(event.target.value)}><option value="">{placeholder}</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></span></Field>
}

function MultiSelectDropdown({ label, selected, options, placeholder, onToggle, helperText, searchable = false, selectedNoun = 'programmes' }: { label: string; selected: string[]; options: { value: string; label: string; group?: string }[]; placeholder: string; onToggle: (value: string) => void; helperText?: string; searchable?: boolean; selectedNoun?: string }) {
  const [search, setSearch] = useState('')
  const selectedOptions = options.filter((option) => selected.includes(option.value))
  const visibleOptions = searchable ? options.filter((option) => `${option.label} ${option.group || ''}`.toLowerCase().includes(search.trim().toLowerCase())) : options
  return <div className="field multi-select-field"><span>{label}</span><details name="profile-options" className="multi-select-dropdown"><summary><span className="multi-select-summary-copy">{selectedOptions.length ? <><strong>{selectedOptions.length} {selectedNoun} selected</strong><small>{selectedOptions.slice(0, 2).map((option) => option.label).join(' · ')}{selectedOptions.length > 2 ? ` +${selectedOptions.length - 2} more` : ''}</small></> : <><strong>{placeholder}</strong><small>Select one or more options</small></>}</span><ChevronDown size={16} aria-hidden="true" /></summary><div className="multi-select-menu">{searchable && <input className="multi-select-search" type="search" aria-label={`Search ${label.toLowerCase()}`} placeholder={`Search ${label.toLowerCase()}`} value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.nativeEvent.isComposing && event.keyCode !== 229) event.preventDefault() }} />}<div className="multi-select-options" role="group" aria-label={label}>{visibleOptions.map((option) => <label className="multi-select-option" key={option.value}><input type="checkbox" checked={selected.includes(option.value)} onChange={() => onToggle(option.value)} /><span className="multi-select-option-copy"><span>{option.label}</span>{option.group && <small>{option.group}</small>}</span></label>)}{visibleOptions.length === 0 && <span className="field-hint multi-select-empty">No matching programmes.</span>}</div></div></details>{helperText && <span className="field-hint">{helperText}</span>}{selectedOptions.length > 0 && <div className="multi-select-selected" aria-label={`Selected ${selectedNoun}`}>{selectedOptions.map((option) => <span key={option.value}>{option.label}</span>)}</div>}</div>
}

function Header({ onStart, onExplore, onDownload, compact = false }: { onStart: () => void; onExplore: () => void; onDownload: () => void; compact?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className={`site-header ${compact ? 'site-header-compact' : ''}`}>
    <a href="#top" className="brand brand-logo-link" aria-label="Find Your Lakshya Open Day home"><Image src="/lakshya-open-day.png" alt="Lakshya Open Day" width={156} height={48} priority className="brand-logo" /></a>
    <button className="mobile-menu" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Menu size={20} /></button>
    <nav className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation">
      <button type="button" onClick={onExplore}>Explore paths</button><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a><button type="button" onClick={() => { setMenuOpen(false); onDownload() }}>Download your report</button>
      <button className="button button-small" type="button" onClick={onStart}>Find my Lakshya <ArrowRight size={15} /></button>
    </nav>
  </header>
}

function SponsorLockup() {
  return <div className="sponsor-lockup"><span>Brought to you by</span><Image src="/kishkinda-footer.jpeg" alt="Kishkinda University" width={58} height={48} /><Image src="/bitm-footer.jpeg" alt="BITM Engineering, Technology and Management" width={100} height={48} /></div>
}

function Home({ onStart, onExplore, onDownload }: { onStart: () => void; onExplore: () => void; onDownload: () => void }) {
  return <>
    <section className="hero-section" id="top">
      <Header onStart={onStart} onExplore={onExplore} onDownload={onDownload} />
      <div className="hero-layout wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> A little clarity can open a lot of doors</div>
          <h1>Your future has<br />many <em>possibilities.</em><br />Let&apos;s find yours.</h1>
          <p className="hero-text">Confused about what comes after 12th or Diploma? Explore career possibilities, understand your interests and discover the educational paths that could take you where you want to go.</p>
          <div className="hero-actions"><button className="button" onClick={onStart}>Find my Lakshya <ArrowRight size={17} /></button><button className="text-button" onClick={onExplore}>Explore career options <ArrowDown size={15} /></button></div>
          <div className="hero-note"><span className="note-avatar"><Sparkles size={15} /></span><span>You don&apos;t need to have it all figured out.<br /><b>We&apos;ll explore it together.</b></span></div>
        </div>
        <div className="hero-visual">
          <div className="photo-frame"><Image src="/students-exploring.png" alt="Students exploring ideas together at a campus table" fill priority sizes="(max-width: 800px) 100vw, 48vw" /></div>
          <div className="photo-caption"><span className="caption-mark">↗</span><span>Start with what makes you<br /><b>curious.</b></span></div>
          <div className="visual-tag"><span className="tag-check"><Check size={14} /></span><span>More than one<br />path can fit you.</span></div>
          <div className="visual-index">EXPLORE / 01</div>
        </div>
      </div>
      <div className="hero-bottom wrap"><span>MADE FOR YOUR NEXT CHAPTER</span><span className="hero-bottom-line" /><span>AFTER SCHOOL · AFTER DIPLOMA · AFTER YOUR DEGREE</span></div>
    </section>
    <section className="fields-section" id="career-fields">
      <div className="wrap">
        <div className="section-topline"><span>THE MAP IS BIGGER THAN YOU THINK</span><span>01 — 03</span></div>
        <div className="fields-heading"><div><p className="kicker">A world of directions</p><h2>Many interests.<br /><em>Many ways forward.</em></h2></div><p className="section-description">You don&apos;t need to know what every course leads to. Start with what catches your attention; we&apos;ll help you understand the possibilities.</p></div>
        <div className="field-grid">{careerFields.map((field, index) => <button key={field.title} className="field-card" onClick={onExplore}><span className="field-number">0{index + 1}</span><span className="field-icon">{field.icon}</span><span className="field-title">{field.title}</span><span className="field-note">{field.note}</span><span className="field-arrow"><ArrowRight size={16} /></span></button>)}</div>
      </div>
    </section>
    <section className="how-section" id="how-it-works"><div className="wrap how-layout"><div><p className="kicker">A direction, not a decision</p><h2>Explore without<br />being boxed in.</h2><p className="section-description">Your answers help us understand what interests you—not decide your future for you.</p><button className="button button-light" onClick={onStart}>Start exploring <ArrowRight size={17} /></button></div><div className="how-steps"><article><span>01</span><div><h3>See what&apos;s open to you</h3><p>Explore routes that fit your current subjects, with eligibility caveats made clear.</p></div></article><article><span>02</span><div><h3>Follow your curiosity</h3><p>Answer thoughtful questions. Follow-ups adapt to the paths you&apos;re considering.</p></div></article><article><span>03</span><div><h3>Take a next step</h3><p>Get explainable matches, a separate strengths snapshot and a report to keep.</p></div></article></div></div></section>
    <section className="promise-section" id="promise"><div className="wrap promise-inner"><ShieldCheck size={27} strokeWidth={1.6} /><div><p className="kicker">A note before we begin</p><h2>Your interests can change.<br />Your options can too.</h2><p>We&apos;ll never label you as one kind of student. Explore a few paths, compare them, and revisit your choices whenever you like.</p></div><span className="promise-stamp">YOUR<br />PACE<br />YOUR<br />PATH</span></div></section>
    <footer className="site-footer wrap"><a className="brand brand-logo-link footer-brand" href="#top" aria-label="Find Your Lakshya Open Day home"><Image src="/lakshya-open-day.png" alt="Lakshya Open Day" width={145} height={44} /></a><span>Discover your interests. Explore your possibilities.</span><SponsorLockup /><a href="#top">Back to top ↑</a></footer>
  </>
}

function ProgressHeader({ phase, onHome }: { phase: string; onHome: () => void }) {
  return <header className="journey-header"><a className="brand brand-logo-link" href="#top" aria-label="Find Your Lakshya Open Day home" onClick={(event) => { event.preventDefault(); onHome() }}><Image src="/lakshya-open-day.png" alt="Lakshya Open Day" width={145} height={44} /></a><span className="journey-label"><span className="journey-live" /> YOUR EXPLORATION <span>/</span> {phase}</span><button className="icon-button" aria-label="Return to home" onClick={onHome}><X size={18} /></button></header>
}

function DownloadReport({ onCancel, onFound }: { onCancel: () => void; onFound: (row: Record<string, unknown>) => void }) {
  const [countryCode, setCountryCode] = useState('+91')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 7 || digits.length > 20) {
      setError('Enter a valid mobile number used for your assessment.')
      return
    }
    setLoading(true)
    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ countryCode, phone: digits }),
      })
      const payload = await response.json().catch(() => null) as { report?: Record<string, unknown>; error?: string } | null
      if (!response.ok || !payload?.report) throw new Error(payload?.error || 'No report was found for this mobile number.')
      onFound(payload.report)
    } catch (lookupError) {
      setError(lookupError instanceof Error ? lookupError.message : 'We could not find your report.')
    } finally {
      setLoading(false)
    }
  }

  return <main className="journey-page"><ProgressHeader phase="DOWNLOAD REPORT" onHome={onCancel} /><div className="download-shell"><aside className="download-aside"><p className="kicker">Already started with us?</p><h1>Find the report that belongs <em>to you.</em></h1><p>Enter the mobile number you used during your assessment. We&apos;ll securely look up the latest saved report on this device.</p><div className="download-trust"><ShieldCheck size={18} /><span><b>Private and secure</b><small>Your details are used only to find your saved assessment.</small></span></div></aside><form className="download-card" onSubmit={submit}><div className="download-card-heading"><span className="download-icon"><Download size={20} /></span><div><p className="kicker">YOUR SAVED REPORT</p><h2>Download it again</h2></div></div><Field label="Mobile number" required><div className="phone-row"><select aria-label="Country calling code" value={countryCode} onChange={(event) => setCountryCode(event.target.value)}><option value="+91">IN +91</option><option value="+1">US +1</option><option value="+44">UK +44</option><option value="+61">AU +61</option></select><input type="tel" inputMode="tel" autoComplete="tel-national" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Enter mobile number" required /></div></Field>{error && <p className="form-error" role="alert">{error}</p>}<button className="button download-submit" type="submit" disabled={loading}>{loading ? 'Looking for your report…' : 'Find my report'} <ArrowRight size={16} /></button><button className="button button-quiet" type="button" onClick={onCancel}><ArrowLeft size={16} /> Back to home</button></form></div></main>
}

function ProfileForm({ profile, setProfile, selectedProgrammes, setSelectedProgrammes, onSubmit, onCancel }: { profile: Profile; setProfile: React.Dispatch<React.SetStateAction<Profile>>; selectedProgrammes: string[]; setSelectedProgrammes: (ids: string[]) => void; onSubmit: (ids: string[]) => void; onCancel: () => void }) {
  const [step, setStep] = useState(1)
  const [error, setError] = useState('')
  const update = (key: keyof Profile, value: string | boolean | string[]) => setProfile((current) => ({ ...current, [key]: value }))
  const availableProgrammes = eligibleProgrammes(profile)
  const updateEducation = (key: 'stream' | 'subject', value: string) => {
    const nextProfile = { ...profile, [key]: value, exploreFields: [], ...(key === 'stream' ? { subject: '' } : {}) }
    setProfile(nextProfile)
    const eligibleIds = new Set(eligibleProgrammes(nextProfile).map((programme) => programme.id))
    setSelectedProgrammes(selectedProgrammes.filter((id) => eligibleIds.has(id)))
  }
  const validateStep = () => {
    setError('')
    if (step === 1) {
      const emailIsValid = !profile.email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())
      if (!profile.fullName.trim() || !emailIsValid || profile.phone.replace(/\D/g, '').length < 7 || !profile.institution.trim()) {
        setError('Please complete your name, phone number and school or college. Add a valid email if you want to receive a report by email.')
        return false
      }
    } else if (!profile.level || !profile.stream || !profile.subject || profile.exploreFields.length === 0) {
      setError('Complete your education details and choose at least one area of interest before starting the assessment.')
      return false
    }
    return true
  }
  const goNext = () => { if (validateStep()) setStep(2) }
  return <main className="journey-page"><ProgressHeader phase="YOUR PROFILE" onHome={onCancel} /><div className="form-shell"><div className="form-aside"><p className="kicker">First, a little about you</p><h1>Let&apos;s find a path that starts <em>where you are.</em></h1><p>We need a few details to show options that make sense for your current education. Your choices are for exploration—not a promise or final decision.</p><div className="form-step-list"><div className={step === 1 ? 'step-active' : 'step-done'}><span>{step > 1 ? <Check size={14} /> : '01'}</span><b>About you</b></div><div className={step === 2 ? 'step-active' : ''}><span>02</span><b>Your education</b></div></div><div className="privacy-note"><ShieldCheck size={17} /><span>No account or sign-in needed. Your profile and progress are saved for your report.</span></div></div><form className="profile-form" onSubmit={(event) => { event.preventDefault(); if (step === 1) goNext(); else if (validateStep()) onSubmit([]) }}>
    <div className="form-progress"><span>STEP 0{step} OF 02</span><span>{step === 1 ? 'The basics' : 'Where you are now'}</span></div>
    {step === 1 ? <div className="form-content"><h2>Let&apos;s get to know you.</h2><p className="form-subtitle">We&apos;ll only use these details for your profile and report.</p><Field label="Full name" required><input autoComplete="name" value={profile.fullName} onChange={(event) => update('fullName', event.target.value)} placeholder="Your name" required /></Field><Field label="Email address (optional)"><input type="email" autoComplete="email" value={profile.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" /></Field><Field label="Phone number" required><div className="phone-row"><select aria-label="Country calling code" value={profile.countryCode} onChange={(event) => update('countryCode', event.target.value)}><option value="+91">IN +91</option><option value="+1">US +1</option><option value="+44">UK +44</option><option value="+61">AU +61</option></select><input type="tel" autoComplete="tel-national" value={profile.phone} onChange={(event) => update('phone', event.target.value)} placeholder="Phone number" required /></div></Field><Field label="Current school / college / institution" required><input value={profile.institution} onChange={(event) => update('institution', event.target.value)} placeholder="Where you study" required /></Field></div> : <div className="form-content"><h2>Tell us where you are.</h2><p className="form-subtitle">Choose your current study combination, then tell us which broad directions you&apos;re interested in. We&apos;ll recommend programmes within those areas.</p><SelectField label="Current educational level" required value={profile.level} onChange={(value) => update('level', value)} options={['11th Standard', '12th Standard', 'Diploma']} placeholder="Choose your current level" /><SelectField label="Stream" required value={profile.stream} onChange={(value) => updateEducation('stream', value)} options={['Science', 'Commerce', 'Arts', 'Diploma']} placeholder="Choose your stream" />{profile.stream && <SelectField label={profile.stream === 'Science' ? 'Subject combination' : 'Current study area'} required value={profile.subject} onChange={(value) => updateEducation('subject', value)} options={subjectOptions[profile.stream] || []} placeholder={profile.stream === 'Diploma' ? 'Engineering' : 'Choose your subjects'} />}{profile.subject && <MultiSelectDropdown label="Which areas interest you?" selected={profile.exploreFields} options={(interestOptions[profile.subject] || []).map((label) => ({ value: label, label }))} placeholder="Choose areas to explore" selectedNoun="areas" onToggle={(value) => setProfile((current) => ({ ...current, exploreFields: current.exploreFields.includes(value) ? current.exploreFields.filter((item) => item !== value) : [...current.exploreFields, value] }))} helperText="Pick one or more. You choose the direction; recommendations will be based on your interests." />}<div className="education-guidance-note"><Sparkles size={16} /><span>We won&apos;t choose a branch for you. Your report will suggest relevant programmes based on the directions you select and your assessment answers.</span></div></div>}
    {error && <p className="form-error" role="alert">{error}</p>}<div className="form-actions">{step === 2 && <button className="button button-quiet" type="button" onClick={() => { setError(''); setStep(1) }}><ArrowLeft size={16} /> Back</button>}<button className="button" type="submit">{step === 1 ? 'Continue to education' : 'Start my assessment'} <ArrowRight size={16} /></button></div><p className="form-privacy">By continuing, you agree to use this guidance as a starting point. Admission rules always need to be confirmed with the institution.</p>
  </form></div></main>
}

function ProgrammeCard({ programme, selected, favourite, onSelect, onFavourite, onDetails }: { programme: Programme; selected: boolean; favourite: boolean; onSelect: () => void; onFavourite: () => void; onDetails: () => void }) {
  return <article className={`programme-card ${selected ? 'programme-selected' : ''}`}><div className="programme-card-top"><span className="programme-group">{programme.group}</span><button className={`save-button ${favourite ? 'saved' : ''}`} type="button" aria-label={favourite ? `Remove ${programme.name} from favourites` : `Favourite ${programme.name}`} onClick={onFavourite}><Heart size={17} fill={favourite ? 'currentColor' : 'none'} /></button></div><h3>{programme.name}</h3><p>{programme.description}</p><div className="programme-details"><div><b>What you learn</b><span>{programme.learn}</span></div><div><b>What the work can involve</b><span>{programme.work}</span></div><div><b>Possible directions</b><span>{programme.careers.join(' · ')}</span></div></div><div className="eligibility-note"><ShieldCheck size={15} /><span><b>Eligibility:</b> {programme.eligibility}</span></div><div className="programme-actions"><button className="text-button" type="button" onClick={onDetails}>More about this route <ArrowRight size={14} /></button><button className={`select-programme ${selected ? 'selected' : ''}`} type="button" onClick={onSelect}>{selected ? <><Check size={15} /> Exploring</> : <><Plus size={15} /> Explore this</>}</button></div></article>
}

function Possibilities({ profile, selected, setSelected, favourites, setFavourites, onStartAssessment, onBack }: { profile: Profile; selected: string[]; setSelected: (ids: string[]) => void; favourites: string[]; setFavourites: (ids: string[]) => void; onStartAssessment: () => void; onBack: () => void }) {
  const [compare, setCompare] = useState(false)
  const [detail, setDetail] = useState<Programme | null>(null)
  const available = eligibleProgrammes(profile)
  const groups = [...new Set(available.map((item) => item.group))]
  const toggle = (id: string) => setSelected(selected.includes(id) ? selected.filter((value) => value !== id) : [...selected, id])
  const toggleFavourite = (id: string) => setFavourites(favourites.includes(id) ? favourites.filter((value) => value !== id) : [...favourites, id])
  return <main className="explore-page"><ProgressHeader phase="YOUR POSSIBILITIES" onHome={onBack} /><section className="explore-intro wrap"><button className="back-link" type="button" onClick={onBack}><ArrowLeft size={15} /> Edit my profile</button><div className="section-topline"><span>YOUR STARTING POINT</span><span>STEP 02 / 04</span></div><div className="possibility-heading"><div><p className="kicker">{profile.level} · {profile.subject}</p><h1>Start with the<br />paths <em>you chose.</em></h1><p className="section-description">These pathways reflect your subject combination and programme choices. Explore the options, then we&apos;ll ask focused questions before suggesting career directions.</p></div><div className="option-count"><strong>{available.length.toString().padStart(2, '0')}</strong><span>pathways to explore<br />from your current studies</span></div></div><div className="explore-controls"><div className="selection-count"><span className="selection-mark"><Check size={15} /></span><span><b>{selected.length} paths selected</b><small>You can explore more than one</small></span></div><div className="control-buttons"><button className="button button-outline" type="button" disabled={selected.length < 2} onClick={() => setCompare(!compare)}><Scale size={16} /> Compare {selected.length >= 2 && `(${selected.length})`}</button><button className="button" type="button" disabled={selected.length === 0} onClick={onStartAssessment}>Continue to questions <ArrowRight size={16} /></button></div></div>
    {compare && <div className="compare-panel"><div className="compare-head"><div><span className="kicker">SIDE BY SIDE</span><h2>Compare your choices.</h2></div><button type="button" className="icon-button" aria-label="Close comparison" onClick={() => setCompare(false)}><X size={18} /></button></div><div className="compare-table" style={{ '--compare-columns': selected.length } as React.CSSProperties}><div className="compare-row compare-labels"><span>Programme</span>{selected.map((id) => <b key={id}>{programmes.find((p) => p.id === id)?.name}</b>)}</div>{(['learn', 'work', 'careers', 'eligibility'] as const).map((key) => <div className="compare-row" key={key}><span>{key === 'learn' ? 'What you learn' : key === 'work' ? 'Day-to-day work' : key === 'careers' ? 'Possible futures' : 'Entry notes'}</span>{selected.map((id) => { const p = programmes.find((item) => item.id === id)!; return <span key={id}>{key === 'careers' ? p.careers.join(', ') : p[key]}</span> })}</div>)}</div></div>}
    {available.length === 0 && <div className="empty-pathways"><h2>No listed pathways for this subject combination yet.</h2><p>Try editing your profile or speak with a school counsellor about recognised routes for your subjects.</p><button className="button button-outline" onClick={onBack}>Edit my profile</button></div>}<div className="group-list">{groups.map((group) => <section className="programme-group-section" key={group}><div className="group-heading"><h2>{group}</h2><span>{available.filter((item) => item.group === group).length} pathways</span></div><div className="programme-grid">{available.filter((item) => item.group === group).map((item) => <ProgrammeCard key={item.id} programme={item} selected={selected.includes(item.id)} favourite={favourites.includes(item.id)} onSelect={() => toggle(item.id)} onFavourite={() => toggleFavourite(item.id)} onDetails={() => setDetail(item)} />)}</div></section>)}</div>
    <div className="assessment-banner"><span className="banner-icon"><Sparkles size={21} /></span><div><h2>Curious about more than one?</h2><p>That&apos;s a good place to start. Our follow-up questions will help you explore what draws you to each path.</p></div><button className="button" disabled={selected.length === 0} onClick={onStartAssessment}>Explore my interests <ArrowRight size={16} /></button></div>
  </section>{detail && <div className="modal-backdrop" role="presentation" onClick={() => setDetail(null)}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={(event) => event.stopPropagation()}><button className="icon-button modal-close" aria-label="Close details" onClick={() => setDetail(null)}><X size={19} /></button><span className="programme-group">{detail.group}</span><h2 id="detail-title">{detail.name}</h2><p className="modal-lede">{detail.description}</p><div className="detail-block"><h3>What you&apos;ll learn</h3><p>{detail.learn}</p></div><div className="detail-block"><h3>What the work can involve</h3><p>{detail.work}</p></div><div className="detail-block"><h3>Where it could lead</h3><p>{detail.careers.join(' · ')}</p></div><div className="eligibility-note"><ShieldCheck size={16} /><span><b>Check your eligibility:</b> {detail.eligibility}</span></div><button className="button modal-action" onClick={() => { toggle(detail.id); setDetail(null) }}>{selected.includes(detail.id) ? 'Remove from my explorations' : 'Add to my explorations'} <ArrowRight size={16} /></button></section></div>}</main>
}

function Assessment({ profile, selected, answers, setAnswers, onFinish, onBack, save, recordId }: { profile: Profile; selected: string[]; answers: Record<string, number | string>; setAnswers: (value: Record<string, number | string>) => void; onFinish: () => void; onBack: () => void; save: (answers: Record<string, number | string>, selected: string[]) => Promise<void>; recordId: string | null }) {
  const [whyOpen, setWhyOpen] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [saved, setSaved] = useState(true)
  const programmeSeed = recordId || 'assessment'
  const assessmentQuestions = [...baseQuestions, ...getAdaptiveSet(profile, [], {})]
  const [currentQuestionId, setCurrentQuestionId] = useState(() => nextQuestion({}, profile, [], programmeSeed)?.id || 'q1')
  const question = assessmentQuestions.find((item) => item.id === currentQuestionId) || null
  const answeredTotal = Object.keys(answers).length
  const adaptiveTotal = getAdaptiveSet(profile, [], {}).length
  const expected = baseQuestions.length + adaptiveTotal
  const progress = Math.min(100, Math.round((answeredTotal / Math.max(expected, 26)) * 100))
  const current = question?.programmeId ? 'PROGRAMME EXPLORATION' : question?.section === 'scenarios' ? 'SCENARIO' : question?.section === 'strengths' ? 'STRENGTHS' : question?.section === 'followup' ? 'A CLOSER LOOK' : 'INTERESTS'
  const choose = async (value: number | string) => {
    const updated = { ...answers, [question!.id]: value }
    setAnswers(updated)
    setSaved(false)
    try { await save(updated, selected); setSaved(true) } catch { setSaved(false) }
  }
  const advance = () => {
    if (!question || answers[question.id] === undefined) return
    const upcoming = nextQuestion(answers, profile, [], programmeSeed)
    if (upcoming) setCurrentQuestionId(upcoming.id)
    else { setReviewOpen(true); window.scrollTo(0, 0) }
    setWhyOpen(false)
  }
  if (reviewOpen) return <main className="assessment-page"><ProgressHeader phase="YOUR DISCOVERY" onHome={onBack} /><div className="assessment-shell"><aside className="assessment-aside"><p className="kicker">Before your report</p><h1>Take one last<br />look at your <em>answers.</em></h1><p>Change anything that no longer feels right. Your answers describe what you want to explore—not what you must become.</p><div className="assessment-status"><span className="status-symbol"><Check size={18} /></span><span><b>All questions answered</b><small>{answeredTotal} responses saved</small></span></div></aside><section className="question-panel answer-review-panel"><div><span className="question-spark">REVIEW YOUR RESPONSES</span><h2>Would you like to change anything?</h2><p className="review-intro">Your answers focus on your interests, real-life preferences and strengths. Course and branch recommendations appear in your report.</p></div><div className="answer-review-list">{assessmentQuestions.filter((item) => answers[item.id] !== undefined).map((item, index) => { const response = item.kind === 'choice' ? item.options?.[Number(answers[item.id])]?.label : `${answers[item.id]} / 5`; return <article className="answer-review-item" key={item.id}><div><span>{String(index + 1).padStart(2, '0')} · {item.programmeName || item.section}</span><h3>{item.text}</h3><p>{response}</p></div><button className="text-button" type="button" aria-label={`Change answer: ${item.text}`} onClick={() => { setCurrentQuestionId(item.id); setReviewOpen(false); window.scrollTo(0, 0) }}>Change</button></article> })}</div><div className="question-footer"><span>You can still edit after opening your report.</span><button className="button" type="button" onClick={onFinish}>See my report <ArrowRight size={16} /></button></div></section></div></main>
  if (!question) return <div className="assessment-page"><ProgressHeader phase="YOUR DISCOVERY" onHome={onBack} /><div className="assessment-empty"><Sparkles size={28} /><p>You&apos;ve explored every question in this set.</p><button className="button" onClick={onFinish}>See my report <ArrowRight size={16} /></button></div></div>
  const selectedOption = question.kind === 'choice' ? Number(answers[question.id]) : Number(answers[question.id]) - 1
  return <main className="assessment-page"><ProgressHeader phase="YOUR DISCOVERY" onHome={onBack} /><div className="assessment-shell"><aside className="assessment-aside"><button className="back-link" onClick={onBack}><ArrowLeft size={15} /> Back to my choices</button><p className="kicker">A conversation with yourself</p><h1>Let&apos;s follow<br />your <em>curiosity.</em></h1><p>There are no right or wrong answers. Choose what genuinely sounds interesting—not what you think you should choose. We’ll explore your interests, real-life preferences and strengths before suggesting eligible courses and branches.</p><div className="assessment-status"><span className="status-symbol"><Compass size={19} /></span><span><b>{saved ? 'Your progress is saved' : 'Saving your progress…'}</b><small>{answeredTotal} answers so far</small></span></div><div className="assessment-mini-list"><span className={current === 'INTERESTS' ? 'mini-active' : ''}>01 &nbsp; Interest signals</span><span className={current === 'SCENARIO' ? 'mini-active' : ''}>02 &nbsp; Real-life choices</span><span className={current === 'STRENGTHS' ? 'mini-active' : ''}>03 &nbsp; Strengths snapshot</span></div></aside><section className="question-panel"><div className="question-top"><span>{current} <i>·</i> {String(Math.max(1, assessmentQuestions.findIndex((item) => item.id === currentQuestionId) + 1)).padStart(2, '0')}</span><button className="why-button" onClick={() => setWhyOpen(!whyOpen)} aria-expanded={whyOpen}>Why this question? <ChevronDown size={14} /></button></div><div className="progress-track" role="progressbar" aria-label="Assessment progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${Math.max(progress, 3)}%` }} /></div>{whyOpen && <div className="why-callout"><Sparkles size={16} /><span>{question.explanation}</span></div>}<div className="question-body"><span className="question-spark">{question.programmeName ? `EXPLORING ${question.programmeName.toUpperCase()}` : question.section === 'strengths' ? 'SECTION 3 — DISCOVER YOUR STRENGTHS' : question.section === 'followup' ? 'A CLOSER LOOK AT YOUR PATHS' : question.section === 'scenarios' ? 'SECTION 2 — WHAT WOULD YOU DO?' : 'SECTION 1 — WHAT INTERESTS YOU?'}</span><h2>{question.text}</h2>{question.kind === 'scale' ? <div className="answer-scale" role="radiogroup" aria-label={question.section === 'strengths' ? 'Rate your comfort' : 'Rate your interest'}>{[1, 2, 3, 4, 5].map((value) => { const labels = question.section === 'strengths' ? strengthLabels : scaleLabels; return <button key={value} type="button" role="radio" aria-checked={Number(answers[question.id]) === value} className={Number(answers[question.id]) === value ? 'scale-choice scale-selected' : 'scale-choice'} onClick={() => choose(value)}><span>{value}</span><small>{labels[value - 1]}</small></button> })}</div> : <div className="scenario-options" role="radiogroup" aria-label="Choose a response">{question.options?.map((option, index) => <button key={option.label} type="button" role="radio" aria-checked={selectedOption === index} className={selectedOption === index ? 'scenario-choice scenario-selected' : 'scenario-choice'} onClick={() => choose(index)}><span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option.label}</span><span className="option-check">{selectedOption === index && <Check size={16} />}</span></button>)}</div>}</div><div className="question-footer"><span>{question.section === 'strengths' ? 'Your strengths stay separate from interest matches.' : 'Take your time. Your first instinct is enough.'}</span><button className="button" onClick={advance} disabled={answers[question.id] === undefined}>Continue <ArrowRight size={16} /></button></div></section></div></main>
}

function Report({ profile, answers, selected, onBack, onExplore, recordId }: { profile: Profile; answers: Record<string, number | string>; selected: string[]; onBack: () => void; onExplore: () => void; recordId: string | null }) {
  const result = useMemo(() => scoreAssessment(answers, selected, profile, recordId || [...selected].sort().join('|')), [answers, selected, profile, recordId])
  const recommendations = result.ranked.slice(0, 5).map((item) => {
    const insight = result.programmeInsights.find((entry) => entry.programmeId === item.id)
    const highestCount = insight ? Math.max(...insight.activities.map((activity) => activity.count)) : 0
    const leadingActivities = insight?.activities.filter((activity) => activity.count === highestCount && highestCount > 0) || []
    return {
      ...item,
      answeredCount: insight?.answeredCount || 0,
      activities: insight?.activities || [],
      preferenceCount: highestCount,
      confidence: insight ? 'Activity choices recorded' : 'No activity question set',
      reasons: [...item.reasons, ...leadingActivities.map((activity) => `You chose “${activity.label}” ${activity.count} of ${insight!.answeredCount} times.`)],
    }
  })
  const shareText = [
    `FIND YOUR LAKSHYA — exploration report for ${profile.fullName}`,
    `Education: ${profile.level} · ${profile.subject}`,
    'Disclaimer: This report reflects your stated interests only. It is not a validated aptitude assessment, an admission offer, or a guarantee of eligibility or outcomes. Confirm current requirements with each institution.',
    '', 'Recommended first pathway to explore:', ...(recommendations[0] ? [`${recommendations[0].name} — ${recommendations[0].match}% interest alignment estimate`] : []),

    '', 'Top eligible pathways ranked by answer alignment:', ...recommendations.map((item, index) => `${index + 1}. ${item.name} (${item.category}) — ${item.match}% estimate${item.reasons.length ? `; ${item.reasons.join(' ')}` : ''}\n   Career directions: ${item.careers.join(', ')}`),
    '', 'Programme references:', ...programmeReferences.map((reference) => `${reference.label}: ${reference.url}`),
    '', 'These estimates are exploratory signals, not validated aptitude, admission, or job-success scores. Please compare courses and eligibility with a counsellor or institution.',
  ].join('\n')
  const whatsappNumber = `${profile.countryCode}${profile.phone}`.replace(/\D/g, '')
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(shareText)}`
  const reportFileName = getStudentReportFilename(profile.fullName)
  const downloadBlob = (blob: Blob) => {
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = reportFileName
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const download = async () => downloadBlob(await createExplorationReportPdf({ profile, answers, selected, recordId }))
  return <main className="report-page"><ProgressHeader phase="YOUR REPORT" onHome={onBack} /><div className="report-shell"><header className="report-heading"><div><button className="back-link" onClick={onBack}><ArrowLeft size={15} /> Back to my questions</button><p className="kicker">YOUR EXPLORATION REPORT</p><h1>{profile.fullName.split(' ')[0]}, here are paths <em>your answers surfaced.</em></h1><p className="section-description">See the eligible programmes that best align with your answers, what they involve, and where they could lead. These are possibilities—not predictions.</p></div><div className="report-actions"><a className="button button-outline" href={whatsappHref} target="_blank" rel="noopener noreferrer"><Share2 size={16} /> WhatsApp message</a><button className="button button-outline" type="button" onClick={() => void download()}><Download size={16} /> Download PDF</button></div></header>
    <div className="report-disclaimer report-opening-disclaimer"><ShieldCheck size={17} /><p><b>Important disclaimer:</b> This report reflects your stated interests and preferences only. It is not a validated aptitude assessment, an admission offer, or a guarantee of eligibility or outcomes. Confirm current course requirements with each institution.</p></div>
    {result.programmeInsights.length > 0 && <section className="programme-insights-section"><div className="recommendation-heading"><div><p className="kicker">YOUR SELECTED PROGRAMMES</p><h2>Activities you <em>leaned toward.</em></h2></div></div><p className="recommendation-intro">Each row shows the number of times you chose that activity within the selected pathway. Counts describe preferences only; no validated career-fit scoring key was supplied.</p><div className="programme-insight-grid">{result.programmeInsights.map((insight) => <article className="programme-insight-card" key={insight.programmeId}><span className="programme-group">{insight.programmeName}</span><p>{insight.answeredCount} activity choices recorded</p><ul>{insight.activities.map((activity) => <li key={activity.label}><span>{activity.label}</span><b>{activity.count}×</b></li>)}</ul></article>)}</div></section>}
    <section className="recommendation-section"><div className="recommendation-heading"><div><p className="kicker">ELIGIBLE PATHWAYS</p><h2>Career directions <em>to explore.</em></h2></div><button className="text-button" onClick={onExplore}>Change my choices <ArrowRight size={15} /></button></div><p className="recommendation-intro">These top options are ranked from your interest and scenario answers. Your dropdown selections shape follow-up questions and add a small preference nudge, but they do not hide other eligible paths.</p><div className="recommendation-list">{recommendations.map((item, index) => <article className="recommendation-card" key={item.id}><div className="recommendation-number">0{index + 1}</div><div className="recommendation-main"><span className="programme-group">{item.category}</span><h3>{item.name}</h3><p>{item.description}</p><div className="career-direction-list"><b>Career directions to investigate</b><span>{item.careers.join(' · ')}</span></div><ul>{item.reasons.map((reason) => <li key={reason}><Check size={14} />{reason}</li>)}</ul><div className="eligibility-note"><ShieldCheck size={15} /><span><b>Eligibility to verify:</b> {item.eligibility}</span></div></div><div className="match-score"><strong>{item.match}%</strong><span>interest alignment estimate</span></div></article>)}</div></section>
    <section className="programme-references-section"><div><p className="kicker">CHECK THE CURRENT CATALOGUE</p><h2>Go straight to the <em>college sources.</em></h2><p>Pathway suggestions are based on the programme catalogue and the interests you shared. Availability, approvals and entry requirements can vary by institution, so confirm current details with admissions before applying.</p></div><div className="programme-reference-links">{programmeReferences.map((reference) => <a key={reference.url} href={reference.url} target="_blank" rel="noopener noreferrer">{reference.label}<ArrowRight size={15} /></a>)}</div></section>
    <section className="strengths-section"><div className="strength-heading"><span className="strength-icon"><Sparkles size={19} /></span><div><p className="kicker">A SEPARATE SNAPSHOT</p><h2>Your strengths, <em>as you see them.</em></h2><p>These self-ratings are separate from your pathway activity choices and do not determine career options.</p></div></div><div className="strength-list">{strengthsLabels.map((label) => <div className="strength-item" key={label}><span>{label}</span><div className="strength-dots" aria-label={`${result.strengths[label]} out of 5`}>{Array.from({ length: 5 }, (_, index) => <i key={index} className={index < result.strengths[label] ? 'dot-filled' : ''} />)}</div><b>{strengthLabels[Math.max(0, result.strengths[label] - 1)]}</b></div>)}</div></section>
    <section className="next-step-card"><div><span className="next-step-icon"><Compass size={21} /></span><p className="kicker">A GOOD NEXT STEP</p><h2>Explore one route<br />a little more deeply.</h2><p>Compare course subjects, ask a teacher or counsellor, and check the current eligibility details with the college.</p></div><div className="next-step-aside"><span>REMEMBER</span><b>Your next step does<br />not have to be forever.</b><button className="text-button" onClick={onExplore}>Back to my pathways <ArrowRight size={15} /></button></div></section>
    <div className="report-disclaimer"><ShieldCheck size={17} /><p>Career guidance is informational, not an admission decision. Entry requirements, exams, approvals and recognition change. Confirm current rules with the relevant institution and regulator before applying.{recordId && <span className="record-code">Report saved securely · reference {recordId.slice(0, 8)}</span>}</p></div><div className="report-sponsor-row"><SponsorLockup /></div><div className="report-footer-actions"><a className="button button-outline" href={whatsappHref} target="_blank" rel="noopener noreferrer"><Share2 size={16} /> WhatsApp message</a><button className="button button-outline" type="button" onClick={() => void download()}><Download size={16} /> Download PDF</button></div>
    </div></main>
}

export default function LakshyaApp() {
  const [view, setView] = useState<View>('home')
  const [profile, setProfile] = useState<Profile>(initialProfile)
  const [selected, setSelected] = useState<string[]>([])
  const [answers, setAnswers] = useState<Record<string, number | string>>({})
  const [recordId, setRecordId] = useState<string | null>(null)
  const [reportSource, setReportSource] = useState<'assessment' | 'download'>('assessment')
  const [storageError, setStorageError] = useState('')
  const [saving, setSaving] = useState(false)
  const begin = () => { setProfile(initialProfile); setSelected([]); setAnswers({}); setRecordId(null); setStorageError(''); setReportSource('assessment'); setView('registration'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const toHome = () => { setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const openDownload = () => { setReportSource('download'); setView('download'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const openFoundReport = (row: Record<string, unknown>) => {
    const savedProfile = row.profile && typeof row.profile === 'object' && !Array.isArray(row.profile) ? row.profile as Record<string, unknown> : {}
    const text = (value: unknown) => typeof value === 'string' ? value : ''
    const fullPhone = text(savedProfile.fullPhone)
    const countryCode = ['+91', '+1', '+44', '+61'].find((code) => fullPhone.startsWith(code)) || '+91'
    const phone = fullPhone.startsWith(countryCode) ? fullPhone.slice(countryCode.length) : text(savedProfile.phone)
    setProfile({
      fullName: text(savedProfile.fullName),
      email: text(savedProfile.email),
      countryCode,
      phone,
      institution: text(savedProfile.institution),
      level: text(savedProfile.level),
      stream: text(savedProfile.stream),
      subject: text(savedProfile.subject),
      degree: text(savedProfile.degree),
      specialisation: text(savedProfile.specialisation),
      exploreFields: Array.isArray(savedProfile.exploreFields) ? savedProfile.exploreFields.filter((item): item is string => typeof item === 'string') : [],
    })
    setAnswers(row.answers && typeof row.answers === 'object' && !Array.isArray(row.answers) ? row.answers as Record<string, number | string> : {})
    setSelected(Array.isArray(row.selected_programmes) ? row.selected_programmes.filter((item): item is string => typeof item === 'string') : [])
    setRecordId(typeof row.id === 'string' ? row.id : null)
    setReportSource('download')
    setView('report')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const saveAssessment = async (nextAnswers: Record<string, number | string>, nextSelected: string[], completed = false) => {
    if (!recordId) throw new Error('Assessment record missing')
    const response = await fetch(`/api/assessments/${recordId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers: nextAnswers, selectedProgrammes: nextSelected, completed }),
    })
    if (!response.ok) throw new Error('Assessment save failed')
  }
  const startExploration = async (nextSelected: string[]) => {
    setSaving(true)
    setStorageError('')
    setSelected(nextSelected)
    setAnswers({})
    try {
      const response = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, selectedProgrammes: nextSelected }),
      })
      const payload = await response.json().catch(() => null) as { id?: unknown } | null
      if (!response.ok || typeof payload?.id !== 'string') throw new Error('Profile save failed')
      setRecordId(payload.id)
      setView('assessment')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      setStorageError('We could not save your profile. Please try again.')
    } finally { setSaving(false) }
  }
  const completeAssessment = async () => {
    setView('report')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    try {
      if (!recordId) throw new Error('Assessment record missing')
      await saveAssessment(answers, selected, true)
    } catch {
      setStorageError('Your report is ready, but we could not save the completed assessment.')
    }
  }
  const updateSelected = (next: string[]) => {
    setSelected(next)
    if (recordId) void saveAssessment(answers, next).catch(() => setStorageError('We could not save a pathway change. Your current session is still available.'))
  }
  const homeProps = { onStart: begin, onDownload: openDownload, onExplore: () => document.getElementById('career-fields')?.scrollIntoView({ behavior: 'smooth' }) }
  return <div className="app-shell">
    {view === 'home' && <Home {...homeProps} />}
    {view === 'download' && <DownloadReport onCancel={toHome} onFound={openFoundReport} />}
    {view === 'registration' && <><ProfileForm profile={profile} setProfile={setProfile} selectedProgrammes={selected} setSelectedProgrammes={updateSelected} onCancel={toHome} onSubmit={(ids) => void startExploration(ids)} />{saving && <div className="loading-scrim"><div className="loading-card"><span className="loading-orbit"><Compass size={25} /></span><b>Finding your starting point…</b><span>Saving your profile securely</span></div></div>}{storageError && <div className="error-toast" role="alert"><span>{storageError}</span><button onClick={() => setStorageError('')} aria-label="Dismiss error"><X size={16} /></button></div>}</>}
    {view === 'assessment' && <Assessment profile={profile} selected={selected} answers={answers} setAnswers={setAnswers} onFinish={() => void completeAssessment()} onBack={() => setView('registration')} save={saveAssessment} recordId={recordId} />}
    {view === 'report' && <Report profile={profile} answers={answers} selected={selected} recordId={recordId} onBack={() => reportSource === 'download' ? openDownload() : setView('assessment')} onExplore={() => reportSource === 'download' ? openDownload() : setView('registration')} />}
  </div>
}
