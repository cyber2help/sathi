'use client'

import { useMemo, useRef, useState } from 'react'
import { Activity, AlarmClock, ArrowDown, ArrowLeft, ArrowRight, AudioLines, Bell, BookOpen, Camera, Check, ChevronDown, CircleHelp, Clock3, ContactRound, Contrast, Eye, FileText, Globe2, HeartPulse, Home, Languages, LifeBuoy, MapPin, Menu, Mic, MicOff, Minus, MoreHorizontal, Navigation, Plus, Search, Send, Settings2, Shield, ShieldAlert, Sparkles, Type, Volume2, Waves, X } from 'lucide-react'

type Module = { id: number; title: string; description: string; icon: typeof Eye; group: 'Vision' | 'SilverCare' | 'Accessibility' | 'Shared platform'; status?: string }
const modules: Module[] = [
  { id: 1, title: 'AI Vision', description: 'Describe a camera view and identify everyday objects.', icon: Eye, group: 'Vision', status: 'Vision service not connected' },
  { id: 2, title: 'Smart Reader', description: 'Read documents, labels and signs aloud.', icon: BookOpen, group: 'Vision', status: 'OCR service not connected' },
  { id: 3, title: 'Currency reader', description: 'Identify Indian banknotes from an image.', icon: FileText, group: 'Vision', status: 'Recognition service not connected' },
  { id: 4, title: 'Item finder', description: 'Get help finding a personal belonging.', icon: Search, group: 'Vision', status: 'Vision service not connected' },
  { id: 5, title: 'Navigation', description: 'Route guidance and location sharing.', icon: Navigation, group: 'Vision', status: 'Maps and location not connected' },
  { id: 6, title: 'Voice assistant', description: 'Speak to SOUMEE AI across SATHI.', icon: AudioLines, group: 'SilverCare' },
  { id: 7, title: 'Medicine care', description: 'Medication schedules and acknowledgements.', icon: Clock3, group: 'SilverCare', status: 'Reminder service not connected' },
  { id: 8, title: 'Daily routine', description: 'Appointments, tasks and wellness reminders.', icon: AlarmClock, group: 'SilverCare', status: 'Reminder service not connected' },
  { id: 9, title: 'Family connect', description: 'Reach trusted contacts and share a voice message.', icon: ContactRound, group: 'SilverCare', status: 'Contacts and calling not connected' },
  { id: 10, title: 'Emergency SOS', description: 'Request help and share location with trusted contacts.', icon: ShieldAlert, group: 'SilverCare', status: 'SOS delivery service not connected' },
  { id: 11, title: 'Care circle', description: 'Consent-based caregiver check-ins and updates.', icon: HeartPulse, group: 'SilverCare', status: 'Care circle service not connected' },
  { id: 12, title: 'Safe mobility', description: 'Destination check-ins and mobility support.', icon: MapPin, group: 'SilverCare', status: 'Maps and location not connected' },
  { id: 13, title: 'Digital life helper', description: 'Understand everyday documents and information.', icon: FileText, group: 'SilverCare', status: 'OCR service not connected' },
  { id: 14, title: 'Speech to text', description: 'Turn your speech into readable words.', icon: Mic, group: 'Accessibility' },
  { id: 15, title: 'Text to speech', description: 'Read typed messages aloud.', icon: Volume2, group: 'Accessibility' },
  { id: 16, title: 'Live captions', description: 'Show speech as text where your device supports it.', icon: Waves, group: 'Accessibility' },
  { id: 17, title: 'Communication board', description: 'Quick phrases for accessible communication.', icon: Type, group: 'Accessibility' },
  { id: 18, title: 'Hands-free controls', description: 'Use supported application functions by voice.', icon: AudioLines, group: 'Accessibility' },
  { id: 19, title: 'Accessibility settings', description: 'Adjust text size, contrast and speech preferences.', icon: Contrast, group: 'Accessibility' },
  { id: 20, title: 'Multilingual AI', description: 'Use SOUMEE AI in Bengali, Hindi and English.', icon: Languages, group: 'Shared platform' },
  { id: 21, title: 'Unified voice assistant', description: 'One assistant connects the SATHI experience.', icon: AudioLines, group: 'Shared platform' },
  { id: 22, title: 'AI camera engine', description: 'Shared camera layer for vision and reading.', icon: Camera, group: 'Shared platform', status: 'Vision service not connected' },
  { id: 23, title: 'User profiles', description: 'Personal accessibility and language preferences.', icon: Settings2, group: 'Shared platform', status: 'Profile storage not connected' },
  { id: 24, title: 'Notifications', description: 'Reminders, alerts and caregiver updates.', icon: Bell, group: 'Shared platform', status: 'Notification service not connected' },
  { id: 25, title: 'Privacy and consent', description: 'Review access, sharing and safety boundaries.', icon: Shield, group: 'Shared platform' },
  { id: 26, title: 'Activity history', description: 'User-controlled records of actions and alerts.', icon: Activity, group: 'Shared platform', status: 'Activity storage not connected' },
]
const groups = ['Overview', 'Vision Mode', 'SilverCare', 'Accessibility', 'Shared platform']
const examples = ['Describe what is around me', 'Help me understand a medicine label', 'How can I make this text easier to read?']

export default function SathiApp() {
  const [activeGroup, setActiveGroup] = useState('Overview')
  const [selected, setSelected] = useState<Module | null>(null)
  const [query, setQuery] = useState('')
  const [textSize, setTextSize] = useState(0)
  const [highContrast, setHighContrast] = useState(false)
  const [language, setLanguage] = useState('English')
  const [chat, setChat] = useState<{ role: 'user' | 'assistant'; text: string }[]>([])
  const [sending, setSending] = useState(false)
  const [listening, setListening] = useState(false)
  const [notice, setNotice] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const filteredModules = useMemo(() => modules.filter(item => {
    const groupMatches = activeGroup === 'Overview' || (activeGroup === 'Vision Mode' ? item.group === 'Vision' : activeGroup === item.group)
    return groupMatches && `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase())
  }), [activeGroup, query])

  async function askSoumee(value: string) {
    const text = value.trim()
    if (!text || sending) return
    setChat(current => [...current, { role: 'user', text }])
    setSending(true)
    try {
      const response = await fetch('/api/soumee', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text, language }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'SOUMEE AI is unavailable right now.')
      setChat(current => [...current, { role: 'assistant', text: data.text }])
    } catch (error) {
      setChat(current => [...current, { role: 'assistant', text: error instanceof Error ? error.message : 'SOUMEE AI could not respond. Please try again.' }])
    } finally { setSending(false) }
  }
  function startSpeechInput() {
    const SpeechRecognition = (window as Window & { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition || (window as Window & { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition
    if (!SpeechRecognition) { setNotice('Speech input is not supported in this browser. You can type to SOUMEE AI instead.'); return }
    const recognition = new SpeechRecognition()
    recognition.lang = language === 'Bengali' ? 'bn-BD' : language === 'Hindi' ? 'hi-IN' : 'en-IN'
    recognition.onresult = event => { const spoken = event.results[0]?.[0]?.transcript; if (spoken) { setListening(false); void askSoumee(spoken) } }
    recognition.onerror = () => { setListening(false); setNotice('Could not hear that. Check microphone permission or type instead.') }
    recognition.onend = () => setListening(false)
    recognition.start(); setListening(true); setNotice('')
  }
  function chooseModule(item: Module) {
    if (item.id === 19) { setActiveGroup('Accessibility'); document.getElementById('accessibility-controls')?.scrollIntoView({ behavior: 'smooth' }); return }
    if (item.id === 6 || item.id === 21) { document.getElementById('soumee-panel')?.scrollIntoView({ behavior: 'smooth' }); inputRef.current?.focus(); return }
    if (item.id === 14 || item.id === 18) { startSpeechInput(); return }
    if (item.id === 15) { const spoken = window.prompt('Type a message for SATHI to read aloud'); if (spoken) { if (!window.speechSynthesis) setNotice('Text-to-speech is not supported in this browser.'); else window.speechSynthesis.speak(new SpeechSynthesisUtterance(spoken)) } return }
    if (item.id === 17) { setNotice('Communication phrases: “I need help”, “Please wait”, “Yes”, “No”. Choose a phrase to use with someone nearby.'); setSelected(item); return }
    if (item.id === 16) { setNotice('Live captions depend on browser speech recognition support. Select Speech to text to try your microphone.'); setSelected(item); return }
    setSelected(item)
  }
  return (
    <main className={`sathi-shell ${highContrast ? 'contrast-mode' : ''}`} style={{ '--text-scale': `${1 + textSize * 0.1}` } as React.CSSProperties}>
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="SATHI home"><span className="brand-icon"><Activity size={23} strokeWidth={2.5}/></span><span>SATHI<small>POWERED BY SOUMEE AI</small></span></a>
        <button className="profile-card" onClick={() => setNotice('Profile settings are ready to configure. Secure profile storage is not connected yet.')}><span className="avatar">S</span><span className="profile-copy"><strong>Welcome, friend</strong><small>Personal space</small></span><ChevronDown size={15}/></button>
        <nav className="main-nav" aria-label="Main navigation"><span className="nav-label">YOUR SPACE</span>{groups.map((group, i) => <button key={group} onClick={() => { setActiveGroup(group); setQuery('') }} className={`nav-item ${activeGroup === group ? 'active' : ''}`}><span className="nav-icon">{i === 0 ? <Home size={17}/> : i === 1 ? <Eye size={17}/> : i === 2 ? <HeartPulse size={17}/> : i === 3 ? <AudioLines size={17}/> : <Sparkles size={17}/>}</span>{group}<ArrowRight size={14} className="nav-arrow"/></button>)}</nav>
        <div className="sidebar-bottom"><div className="privacy-note"><Shield size={17}/><div><strong>Your privacy matters</strong><span>You’re in control of what you share.</span></div></div><button className="nav-item" onClick={() => setNotice('Help: use the search box to find a module, or ask SOUMEE AI below.')}><CircleHelp size={17}/> Help & guidance</button><div className="side-footer">SATHI · designed for independence</div></div>
      </aside>
      <section className="main-content" id="home">
        <header className="topbar"><button className="mobile-brand" onClick={() => setActiveGroup('Overview')} aria-label="SATHI home">SATHI <span>× SOUMEE</span></button><div className="breadcrumb">Your space <ArrowRight size={13}/><strong>{activeGroup}</strong></div><div className="top-actions"><label className="language-select"><Globe2 size={15}/><select aria-label="Assistant language" value={language} onChange={e => setLanguage(e.target.value)}><option value="English">English</option><option value="Hindi">हिन्दी</option><option value="Bengali">বাংলা</option></select></label><button className="icon-button" aria-label="Notifications" onClick={() => setNotice('You’re all caught up. Notification storage is not connected yet.')}><Bell size={18}/><i/></button><button className="icon-button" aria-label="Accessibility settings" onClick={() => document.getElementById('accessibility-controls')?.scrollIntoView({ behavior: 'smooth' })}><Settings2 size={18}/></button></div></header>
        <div className="content-wrap">
          {notice && <div className="notice" role="status"><CircleHelp size={17}/><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Dismiss message"><X size={16}/></button></div>}
          <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot"/> YOUR DAY, YOUR WAY</div><h1>Good morning, friend<span>.</span></h1><p>Your companion for a more independent day.</p></div><div className="date-pill"><span className="date-day">SATURDAY</span><strong>28</strong><span>NOVEMBER 2026</span></div></section>
          <section className="hero-card"><div className="hero-grid"/><div className="hero-copy"><span className="hero-kicker"><Sparkles size={14}/> MEET YOUR COMPANION</span><h2>One voice.<br/><em>Every ability.</em></h2><p>Say hello to SOUMEE. Ask a question, find a tool, or just talk about what you need today.</p><button className="hero-button" onClick={() => { document.getElementById('soumee-panel')?.scrollIntoView({ behavior: 'smooth' }); inputRef.current?.focus() }}><AudioLines size={17}/> Talk to SOUMEE <ArrowRight size={15}/></button></div><div className="orb-scene" aria-hidden="true"><div className="orb-halo halo-one"/><div className="orb-halo halo-two"/><div className="orb"><div className="orb-glint"/><div className="orb-core"/></div><div className="orb-caption"><span className="live-dot"/> HERE WITH YOU</div></div><div className="hero-footnote"><Shield size={12}/> Thoughtful help, with you in control</div></section>
          <section className="quick-section"><div className="section-heading"><div><div className="section-kicker">PICK UP WHERE YOU NEED</div><h2>Quick access</h2></div><span className="quiet-label">YOUR MOST USED TOOLS</span></div><div className="quick-grid">{[{ name:'Read something', hint:'Camera · OCR service offline', icon:BookOpen, id:2 },{ name:'See my surroundings', hint:'Camera · vision service offline', icon:Eye,id:1 },{ name:'Speak to SOUMEE',hint:'Multilingual AI · ready',icon:AudioLines,id:6 },{ name:'Call for help',hint:'SOS delivery · not connected',icon:LifeBuoy,id:10 }].map(item => <button className="quick-card" key={item.name} onClick={() => chooseModule(modules[item.id-1])}><span className="quick-icon"><item.icon size={20}/></span><span className="quick-copy"><strong>{item.name}</strong><small>{item.hint}</small></span><ArrowRight className="quick-arrow" size={16}/></button>)}</div></section>
          <div className="work-grid"><section className="tools-section"><div className="section-heading"><div><div className="section-kicker">ALL IN ONE PLACE</div><h2>{activeGroup === 'Overview' ? 'Your tools' : activeGroup}</h2></div><span className="module-count">{filteredModules.length.toString().padStart(2,'0')} MODULES</span></div><div className="module-toolbar"><div className="search-field"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a tool…" aria-label="Find a tool"/><kbd>/</kbd></div><button className="filter-button" onClick={() => setActiveGroup('Overview')}><Menu size={15}/> All modules</button></div><div className="module-grid">{filteredModules.map(module => <ModuleCard key={module.id} module={module} onClick={() => chooseModule(module)}/>)}</div><div className="honesty-note"><span className="status-mark"/><span>Some modules need services to be connected before they can be used. We’ll always tell you what’s available.</span></div></section>
            <aside className="right-rail"><section className="soumee-panel" id="soumee-panel"><div className="panel-head"><span className="mini-orb"><Sparkles size={15}/></span><div><strong>SOUMEE AI</strong><small><i/> READY TO HELP</small></div><button onClick={() => setChat([])} aria-label="Clear conversation"><MoreHorizontal size={19}/></button></div><div className="chat-body" aria-live="polite"><div className="ai-message"><div className="ai-avatar"><Sparkles size={14}/></div><div><span className="message-name">SOUMEE <small>NOW</small></span><p>Hi, I’m here with you. What would make today a little easier?</p></div></div>{chat.map((message,i) => <div key={i} className={`chat-message ${message.role}`}>{message.role === 'assistant' && <div className="ai-avatar"><Sparkles size={14}/></div>}<p>{message.text}</p></div>)}{sending && <div className="chat-message assistant"><div className="ai-avatar"><Sparkles size={14}/></div><p className="thinking">SOUMEE is thinking<span>…</span></p></div>}</div><div className="suggestions">{chat.length === 0 && examples.map(example => <button key={example} onClick={() => void askSoumee(example)}>{example}<ArrowRight size={12}/></button>)}</div><form className="chat-form" onSubmit={e => { e.preventDefault(); const value = inputRef.current?.value || ''; if (inputRef.current) inputRef.current.value = ''; void askSoumee(value) }}><button type="button" className={`mic-button ${listening ? 'listening' : ''}`} onClick={startSpeechInput} aria-label={listening ? 'Listening' : 'Use voice input'}>{listening ? <MicOff size={17}/> : <Mic size={17}/>}</button><input ref={inputRef} placeholder="Ask me anything…" aria-label="Message SOUMEE AI"/><button className="send-button" type="submit" disabled={sending} aria-label="Send message"><Send size={16}/></button></form><div className="ai-disclaimer"><Shield size={12}/> AI can make mistakes. Check important information.</div></section>
              <section className="day-card"><div className="section-kicker">A GENTLE NUDGE</div><div className="day-title"><span className="sun-icon">✳</span><strong>Your pace is the right pace.</strong></div><p>Take a moment for water or a stretch when you feel ready.</p><button onClick={() => setNotice('Gentle activity reminders will be available once reminder storage is connected.')}>Set a gentle reminder <ArrowRight size={13}/></button></section>
              <section className="accessibility-card" id="accessibility-controls"><div className="accessibility-heading"><span className="quick-icon"><Settings2 size={17}/></span><div><strong>Make it yours</strong><small>Adjust your experience</small></div></div><div className="setting-row"><span>Text size</span><div className="size-controls"><button onClick={() => setTextSize(Math.max(0,textSize-1))} aria-label="Decrease text size"><Minus size={13}/></button><span>{textSize===0?'Default':textSize===1?'Large':'Larger'}</span><button onClick={() => setTextSize(Math.min(2,textSize+1))} aria-label="Increase text size"><Plus size={13}/></button></div></div><button className="setting-row contrast-toggle" onClick={() => setHighContrast(!highContrast)}><span>High contrast</span><span className={`toggle ${highContrast?'on':''}`} aria-pressed={highContrast}><i/></span></button><button className="setting-row" onClick={() => setNotice(`Assistant language: ${language}. Language preferences are active for this session.`)}><span>Language</span><span className="language-value">{language}<ArrowDown size={13}/></span></button></section>
              <section className="safety-card"><div className="safety-icon"><ShieldAlert size={18}/></div><div><strong>A note about safety</strong><p>SATHI is a companion, not a substitute for emergency services or professional medical advice.</p><button onClick={() => setSelected(modules[9])}>Learn about SOS <ArrowRight size={12}/></button></div></section></aside></div>
          <footer className="page-footer"><span>SATHI <i>×</i> SOUMEE AI</span><span>Built with care. Your choices come first.</span><button onClick={() => setSelected(modules[24])}><Shield size={12}/> Privacy & consent</button></footer>
        </div>
      </section>
      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><section className="module-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e => e.stopPropagation()}><button className="modal-close" aria-label="Close" onClick={() => setSelected(null)}><X size={18}/></button><span className="modal-icon"><selected.icon size={23}/></span><div className="section-kicker">MODULE {String(selected.id).padStart(2,'0')} · {selected.group.toUpperCase()}</div><h2 id="modal-title">{selected.title}</h2><p className="modal-description">{selected.description}</p>{selected.id===17 ? <div className="phrase-list">{['I need help','Please wait','Yes','No'].map(phrase=><button key={phrase} onClick={() => { if ('speechSynthesis' in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance(phrase)); setNotice(`Phrase selected: “${phrase}”. Use it to communicate with someone nearby.`) }}>{phrase}<Volume2 size={15}/></button>)}</div> : selected.id===25 ? <div className="consent-panel"><Shield size={18}/><p>Location and caregiver sharing are off unless you explicitly enable them. No sharing controls are active because secure profiles and consent storage are not connected.</p></div> : <div className="unavailable-box"><span className="unavailable-dot"/><div><strong>{selected.status || 'Service setup required'}</strong><p>This module is part of your SATHI workspace, but it is not connected to a live service yet. No result will be shown until the service confirms it.</p></div></div>}{selected.id===10 && <p className="critical-note"><ShieldAlert size={14}/> SOS is not operational in this build. This screen does not send an emergency request.</p>}<button className="modal-done" onClick={() => setSelected(null)}>Got it <Check size={15}/></button></section></div>}
    </main>
  )
}
type SpeechRecognitionLike = { lang: string; onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onerror: () => void; onend: () => void; start: () => void }
function ModuleCard({ module, onClick }: { module: Module; onClick: () => void }) { return <button className="module-card" onClick={onClick}><span className="module-icon"><module.icon size={18}/></span><span className="module-copy"><strong>{module.title}</strong><small>{module.status ? 'Setup needed' : 'Ready to explore'}</small></span><ArrowRight size={14} className="module-arrow"/></button> }
