'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Activity, AlarmClock, ArrowDown, ArrowLeft, ArrowRight, AudioLines, Bell, BookOpen, Camera, Check, ChevronDown, CircleHelp, Clock3, ContactRound, Contrast, Eye, FileText, Globe2, HeartPulse, Home, Languages, LifeBuoy, MapPin, Menu, Mic, MicOff, Minus, MoreHorizontal, Navigation, Plus, Search, Send, Settings2, Shield, ShieldAlert, ShieldCheck, Sparkles, Type, Utensils, UsersRound, Volume2, Waves, X } from 'lucide-react'
import ElderCareDashboard from '@/components/elder-care-dashboard'

type Module = { id: number; title: string; description: string; icon: typeof Eye; group: 'Vision' | 'SilverCare' | 'Accessibility' | 'Shared platform'; status?: string }
const modules: Module[] = [
  { id: 1, title: 'AI Vision', description: 'Describe a camera view and identify everyday objects.', icon: Eye, group: 'Vision' },
  { id: 2, title: 'Smart Reader', description: 'Read documents, labels and signs aloud.', icon: BookOpen, group: 'Vision' },
  { id: 3, title: 'Currency reader', description: 'Get a cautious visual estimate of an Indian banknote.', icon: FileText, group: 'Vision' },
  { id: 4, title: 'Item finder', description: 'Get help finding a personal belonging.', icon: Search, group: 'Vision', status: 'Reference-item matching not connected' },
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
  { id: 22, title: 'AI camera engine', description: 'Shared camera analysis for vision, reading and banknote estimates.', icon: Camera, group: 'Shared platform' },
  { id: 23, title: 'User profiles', description: 'Personal accessibility and language preferences.', icon: Settings2, group: 'Shared platform', status: 'Profile storage not connected' },
  { id: 24, title: 'Notifications', description: 'Reminders, alerts and caregiver updates.', icon: Bell, group: 'Shared platform', status: 'Notification service not connected' },
  { id: 25, title: 'Privacy and consent', description: 'Review access, sharing and safety boundaries.', icon: Shield, group: 'Shared platform' },
  { id: 26, title: 'Activity history', description: 'User-controlled records of actions and alerts.', icon: Activity, group: 'Shared platform', status: 'Activity storage not connected' },
  { id: 27, title: 'Food delivery choices', description: 'Record meal preferences and review a delivery note.', icon: Utensils, group: 'SilverCare', status: 'Secure records and delivery partner not connected' },
  { id: 28, title: 'Nurse connection', description: 'Request a professional check-in with consent.', icon: HeartPulse, group: 'SilverCare', status: 'Care-provider network not connected' },
  { id: 29, title: 'Mutual companionship', description: 'Explore shared interests and agree together.', icon: UsersRound, group: 'SilverCare', status: 'Verified companion network not connected' },
  { id: 30, title: 'Doorstep safety', description: 'Use a careful checklist before opening the door.', icon: ShieldCheck, group: 'SilverCare', status: 'Door sensor and identity service not connected' },
]
const groups = ['Overview', 'Vision Mode', 'SilverCare', 'Accessibility', 'Shared platform']
const indianLanguages = ['Assamese', 'Bengali', 'Bodo', 'Dogri', 'Gujarati', 'Hindi', 'Kannada', 'Kashmiri', 'Konkani', 'Maithili', 'Malayalam', 'Manipuri', 'Marathi', 'Nepali', 'Odia', 'Punjabi', 'Sanskrit', 'Santali', 'Sindhi', 'Tamil', 'Telugu', 'Urdu', 'English']
const speechLocales: Record<string, string> = { Assamese:'as-IN', Bengali:'bn-IN', Bodo:'brx-IN', Dogri:'doi-IN', Gujarati:'gu-IN', Hindi:'hi-IN', Kannada:'kn-IN', Kashmiri:'ks-IN', Konkani:'kok-IN', Maithili:'mai-IN', Malayalam:'ml-IN', Manipuri:'mni-IN', Marathi:'mr-IN', Nepali:'ne-NP', Odia:'or-IN', Punjabi:'pa-IN', Sanskrit:'sa-IN', Santali:'sat-IN', Sindhi:'sd-IN', Tamil:'ta-IN', Telugu:'te-IN', Urdu:'ur-IN', English:'en-IN' }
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
  const [cameraOpen, setCameraOpen] = useState(false)
  const [cameraActive, setCameraActive] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [visionTask, setVisionTask] = useState<'surroundings' | 'reading' | 'currency'>('surroundings')
  const [capturedImage, setCapturedImage] = useState('')
  const [visionResult, setVisionResult] = useState('')
  const [visionBusy, setVisionBusy] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const cameraStreamRef = useRef<MediaStream | null>(null)
  const cameraOpenRef = useRef(false)
  const [cameraInputs, setCameraInputs] = useState<MediaDeviceInfo[]>([])
  const [cameraDeviceId, setCameraDeviceId] = useState('')
  const focusReturnRef = useRef<HTMLElement | null>(null)
  useEffect(() => () => { cameraStreamRef.current?.getTracks().forEach(track => track.stop()) }, [])
  useEffect(() => {
    if (!cameraOpen) return
    const handleEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') closeVision() }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [cameraOpen])
  const filteredModules = useMemo(() => modules.filter(item => {
    const groupMatches = activeGroup === 'Overview' || (activeGroup === 'Vision Mode' ? item.group === 'Vision' : activeGroup === item.group)
    return groupMatches && `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase())
  }), [activeGroup, query])

  function speakText(value: string) {
    if (!('speechSynthesis' in window)) { setNotice('Spoken output is not supported in this browser.'); return }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(value)
    utterance.lang = speechLocales[language] || 'en-IN'
    const voice = window.speechSynthesis.getVoices().find(item => item.lang.toLowerCase() === utterance.lang.toLowerCase())
    if (voice) utterance.voice = voice
    window.speechSynthesis.speak(utterance)
  }
  async function askSoumee(value: string, speakResponse = false) {
    const text = value.trim()
    if (!text || sending) return
    setChat(current => [...current, { role: 'user', text }])
    setSending(true)
    try {
      const response = await fetch('/api/soumee', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text, language }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'SOUMEE AI is unavailable right now.')
      setChat(current => [...current, { role: 'assistant', text: data.text }])
      if (speakResponse) speakText(data.text)
    } catch (error) {
      setChat(current => [...current, { role: 'assistant', text: error instanceof Error ? error.message : 'SOUMEE AI could not respond. Please try again.' }])
    } finally { setSending(false) }
  }
  function startSpeechInput() {
    const SpeechRecognition = (window as Window & { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition || (window as Window & { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition
    if (!SpeechRecognition) { setNotice('Speech input is not supported in this browser. You can type to SOUMEE AI instead.'); return }
    const recognition = new SpeechRecognition()
    recognition.lang = speechLocales[language] || 'en-IN'
    recognition.onresult = event => { const spoken = event.results[0]?.[0]?.transcript; if (spoken) { setListening(false); void askSoumee(spoken, true) } }
    recognition.onerror = () => { setListening(false); setNotice('Could not hear that. Check microphone permission or type instead.') }
    recognition.onend = () => setListening(false)
    recognition.start(); setListening(true); setNotice('')
  }
  function stopCamera() {
    cameraStreamRef.current?.getTracks().forEach(track => track.stop())
    cameraStreamRef.current = null
    setCameraActive(false)
  }
  async function startCamera(deviceId = cameraDeviceId) {
    stopCamera()
    if (!navigator.mediaDevices?.getUserMedia) { setCameraError('Live camera access is not available in this browser. Choose a photo below instead.'); return }
    try {
      const video = deviceId ? { deviceId: { exact: deviceId }, width: { ideal: 1280 }, height: { ideal: 960 } } : { facingMode: { ideal: 'environment' as const }, width: { ideal: 1280 }, height: { ideal: 960 } }
      const stream = await navigator.mediaDevices.getUserMedia({ video, audio: false })
      if (!cameraOpenRef.current) { stream.getTracks().forEach(track => track.stop()); return }
      cameraStreamRef.current = stream
      if (videoRef.current) videoRef.current.srcObject = stream
      const activeDeviceId = stream.getVideoTracks()[0]?.getSettings().deviceId || ''
      setCameraDeviceId(activeDeviceId)
      const devices = await navigator.mediaDevices.enumerateDevices()
      setCameraInputs(devices.filter(device => device.kind === 'videoinput'))
      setCameraError('')
      setCameraActive(true)
    } catch {
      setCameraError('Camera permission was not available. Allow camera access or choose a photo from your device.')
    }
  }
  function openVision(task: 'surroundings' | 'reading' | 'currency') {
    focusReturnRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    cameraOpenRef.current = true
    setVisionTask(task)
    setCapturedImage('')
    setVisionResult('')
    setCameraError('')
    setCameraOpen(true)
    void startCamera()
  }
  function capturePhoto() {
    const video = videoRef.current
    if (!video?.videoWidth || !video.videoHeight) { setCameraError('The camera is still starting. Please wait a moment and try again.'); return }
    const canvas = document.createElement('canvas')
    const width = Math.min(video.videoWidth, 1280)
    canvas.width = width
    canvas.height = Math.round(video.videoHeight * width / video.videoWidth)
    const context = canvas.getContext('2d')
    if (!context) { setCameraError('This browser could not capture the image. Please choose a photo instead.'); return }
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    setCapturedImage(canvas.toDataURL('image/jpeg', 0.84))
    setVisionResult('')
    stopCamera()
  }
  async function analyzeImage() {
    if (!capturedImage || visionBusy) return
    setVisionBusy(true)
    setVisionResult('')
    setCameraError('')
    try {
      const response = await fetch('/api/soumee', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: capturedImage, task: visionTask, language }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'SOUMEE could not analyze this image right now.')
      setVisionResult(data.text)
      speakText(data.text)
    } catch (error) {
      setCameraError(error instanceof Error ? error.message : 'SOUMEE could not analyze this image right now. Please try again.')
    } finally { setVisionBusy(false) }
  }
  function closeVision() {
    cameraOpenRef.current = false
    stopCamera()
    setCameraOpen(false)
    setVisionBusy(false)
    requestAnimationFrame(() => focusReturnRef.current?.focus())
  }
  function chooseModule(item: Module) {
    if (item.id === 1 || item.id === 22) { openVision('surroundings'); return }
    if (item.id === 2) { openVision('reading'); return }
    if (item.id === 3) { openVision('currency'); return }
    if (item.id === 19) { setActiveGroup('Accessibility'); document.getElementById('accessibility-controls')?.scrollIntoView({ behavior: 'smooth' }); return }
    if (item.id === 6 || item.id === 21) { document.getElementById('soumee-panel')?.scrollIntoView({ behavior: 'smooth' }); inputRef.current?.focus(); return }
    if (item.id === 14 || item.id === 18) { startSpeechInput(); return }
    if (item.id === 15) { const spoken = window.prompt('Type a message for SATHI to read aloud'); if (spoken) speakText(spoken); return }
    if (item.id === 17) { setNotice('Communication phrases: “I need help”, “Please wait”, “Yes”, “No”. Choose a phrase to use with someone nearby.'); setSelected(item); return }
    if (item.id === 16) { setNotice('Live captions depend on browser speech recognition support. Select Speech to text to try your microphone.'); setSelected(item); return }
    const careSections: Record<number, string> = { 27: 'care-meals', 28: 'care-company', 29: 'care-matching', 30: 'care-doorstep' }
    if (careSections[item.id]) { setActiveGroup('SilverCare'); requestAnimationFrame(() => document.getElementById(careSections[item.id])?.scrollIntoView({ behavior: 'smooth', block: 'center' })); return }
    setSelected(item)
  }
  return (
    <main className={`sathi-shell ${highContrast ? 'contrast-mode' : ''}`} style={{ '--text-scale': `${1 + textSize * 0.1}` } as React.CSSProperties}>
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="SATHI home"><span className="brand-icon" aria-hidden="true"><span className="brand-mark">S</span><Sparkles size={12}/></span><span>SATHI<small>POWERED BY SOUMEE AI</small></span></a>
        <button className="profile-card" onClick={() => setNotice('Profile settings are ready to configure. Secure profile storage is not connected yet.')}><span className="avatar">S</span><span className="profile-copy"><strong>Welcome, friend</strong><small>Personal space</small></span><ChevronDown size={15}/></button>
        <nav className="main-nav" aria-label="Main navigation"><span className="nav-label">YOUR SPACE</span>{groups.map((group, i) => <button key={group} onClick={() => { setActiveGroup(group); setQuery('') }} className={`nav-item ${activeGroup === group ? 'active' : ''}`}><span className="nav-icon">{i === 0 ? <Home size={17}/> : i === 1 ? <Eye size={17}/> : i === 2 ? <HeartPulse size={17}/> : i === 3 ? <AudioLines size={17}/> : <Sparkles size={17}/>}</span>{group}<ArrowRight size={14} className="nav-arrow"/></button>)}</nav>
        <div className="sidebar-bottom"><div className="privacy-note"><Shield size={17}/><div><strong>Your privacy matters</strong><span>You’re in control of what you share.</span></div></div><button className="nav-item" onClick={() => setNotice('Help: use the search box to find a module, or ask SOUMEE AI below.')}><CircleHelp size={17}/> Help & guidance</button><div className="side-footer">SATHI · designed for independence</div></div>
      </aside>
      <section className="main-content" id="home">
        <header className="topbar"><button className="mobile-brand" onClick={() => setActiveGroup('Overview')} aria-label="SATHI home">SATHI <span>× SOUMEE</span></button><div className="breadcrumb">Your space <ArrowRight size={13}/><strong>{activeGroup}</strong></div><div className="top-actions"><label className="language-select"><Globe2 size={15}/><select aria-label="Assistant language" value={language} onChange={e => setLanguage(e.target.value)}>{indianLanguages.map(option => <option key={option} value={option}>{option}</option>)}</select></label><button className="icon-button" aria-label="Notifications" onClick={() => setNotice('You’re all caught up. Notification storage is not connected yet.')}><Bell size={18}/><i/></button><button className="icon-button" aria-label="Accessibility settings" onClick={() => document.getElementById('accessibility-controls')?.scrollIntoView({ behavior: 'smooth' })}><Settings2 size={18}/></button></div></header>
        <div className="content-wrap">
          {notice && <div className="notice" role="status"><CircleHelp size={17}/><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Dismiss message"><X size={16}/></button></div>}
          <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot"/> YOUR DAY, YOUR WAY</div><h1>Good morning, friend<span>.</span></h1><p>Your companion for a more independent day.</p></div><div className="date-pill"><span className="date-day">SATURDAY</span><strong>28</strong><span>NOVEMBER 2026</span></div></section>
          <section className="hero-card"><div className="hero-grid"/><div className="hero-copy"><span className="hero-kicker"><Sparkles size={14}/> MEET YOUR COMPANION</span><h2>One voice.<br/><em>Every ability.</em></h2><p>Say hello to SOUMEE. Ask a question, find a tool, or just talk about what you need today.</p><button className="hero-button" onClick={() => { document.getElementById('soumee-panel')?.scrollIntoView({ behavior: 'smooth' }); inputRef.current?.focus() }}><AudioLines size={17}/> Talk to SOUMEE <ArrowRight size={15}/></button></div><div className="orb-scene" aria-hidden="true"><div className="orb-halo halo-one"/><div className="orb-halo halo-two"/><div className="orb"><div className="orb-glint"/><div className="orb-core"/></div><div className="orb-caption"><span className="live-dot"/> HERE WITH YOU</div></div><div className="hero-footnote"><Shield size={12}/> Thoughtful help, with you in control</div></section>
          <section className="quick-section"><div className="section-heading"><div><div className="section-kicker">PICK UP WHERE YOU NEED</div><h2>Quick access</h2></div><span className="quiet-label">YOUR MOST USED TOOLS</span></div><div className="quick-grid">{[{ name:'Read something', hint:'Camera · AI reads on request', icon:BookOpen, id:2 },{ name:'See my surroundings', hint:'Camera · spoken AI description', icon:Eye,id:1 },{ name:'Speak to SOUMEE',hint:'22 Indian languages · device support varies',icon:AudioLines,id:6 },{ name:'Call for help',hint:'SOS delivery · not connected',icon:LifeBuoy,id:10 }].map(item => <button className="quick-card" key={item.name} onClick={() => chooseModule(modules[item.id-1])}><span className="quick-icon"><item.icon size={20}/></span><span className="quick-copy"><strong>{item.name}</strong><small>{item.hint}</small></span><ArrowRight className="quick-arrow" size={16}/></button>)}</div></section>
          <ElderCareDashboard language={language} onTalkToSoumee={startSpeechInput} onOpenCamera={() => openVision('surroundings')} />
          <div className="work-grid"><section className="tools-section"><div className="section-heading"><div><div className="section-kicker">ALL IN ONE PLACE</div><h2>{activeGroup === 'Overview' ? 'Your tools' : activeGroup}</h2></div><span className="module-count">{filteredModules.length.toString().padStart(2,'0')} MODULES</span></div><div className="module-toolbar"><div className="search-field"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a tool…" aria-label="Find a tool"/><kbd>/</kbd></div><button className="filter-button" onClick={() => setActiveGroup('Overview')}><Menu size={15}/> All modules</button></div><div className="module-grid">{filteredModules.map(module => <ModuleCard key={module.id} module={module} onClick={() => chooseModule(module)}/>)}</div><div className="honesty-note"><span className="status-mark"/><span>Some modules need services to be connected before they can be used. We’ll always tell you what’s available.</span></div></section>
            <aside className="right-rail"><section className="soumee-panel" id="soumee-panel"><div className="panel-head"><span className="mini-orb"><Sparkles size={15}/></span><div><strong>SOUMEE AI</strong><small><i/> SOUMEE AI VIA GATEWAY</small></div><button onClick={() => setChat([])} aria-label="Clear conversation"><MoreHorizontal size={19}/></button></div><div className="chat-body" aria-live="polite"><div className="ai-message"><div className="ai-avatar"><Sparkles size={14}/></div><div><span className="message-name">SOUMEE <small>NOW</small></span><p>Hi, I’m here with you. What would make today a little easier?</p></div></div>{chat.map((message,i) => <div key={i} className={`chat-message ${message.role}`}>{message.role === 'assistant' && <div className="ai-avatar"><Sparkles size={14}/></div>}<p>{message.text}</p></div>)}{sending && <div className="chat-message assistant"><div className="ai-avatar"><Sparkles size={14}/></div><p className="thinking">SOUMEE is thinking<span>…</span></p></div>}</div><div className="suggestions">{chat.length === 0 && examples.map(example => <button key={example} onClick={() => void askSoumee(example)}>{example}<ArrowRight size={12}/></button>)}</div><form className="chat-form" onSubmit={e => { e.preventDefault(); const value = inputRef.current?.value || ''; if (inputRef.current) inputRef.current.value = ''; void askSoumee(value) }}><button type="button" className={`mic-button ${listening ? 'listening' : ''}`} onClick={startSpeechInput} aria-label={listening ? 'Listening' : 'Use voice input'}>{listening ? <MicOff size={17}/> : <Mic size={17}/>}</button><input ref={inputRef} placeholder="Ask me anything…" aria-label="Message SOUMEE AI"/><button className="send-button" type="submit" disabled={sending} aria-label="Send message"><Send size={16}/></button></form><div className="ai-disclaimer"><Shield size={12}/> AI can make mistakes. Check important information.</div></section>
              <section className="day-card"><div className="section-kicker">A GENTLE NUDGE</div><div className="day-title"><span className="sun-icon">✳</span><strong>Your pace is the right pace.</strong></div><p>Take a moment for water or a stretch when you feel ready.</p><button onClick={() => setNotice('Gentle activity reminders will be available once reminder storage is connected.')}>Set a gentle reminder <ArrowRight size={13}/></button></section>
              <section className="accessibility-card" id="accessibility-controls"><div className="accessibility-heading"><span className="quick-icon"><Settings2 size={17}/></span><div><strong>Make it yours</strong><small>Adjust your experience</small></div></div><div className="setting-row"><span>Text size</span><div className="size-controls"><button onClick={() => setTextSize(Math.max(0,textSize-1))} aria-label="Decrease text size"><Minus size={13}/></button><span>{textSize===0?'Default':textSize===1?'Large':'Larger'}</span><button onClick={() => setTextSize(Math.min(2,textSize+1))} aria-label="Increase text size"><Plus size={13}/></button></div></div><button className="setting-row contrast-toggle" onClick={() => setHighContrast(!highContrast)}><span>High contrast</span><span className={`toggle ${highContrast?'on':''}`} aria-pressed={highContrast}><i/></span></button><button className="setting-row" onClick={() => setNotice(`Assistant language: ${language}. Language preferences are active for this session.`)}><span>Language</span><span className="language-value">{language}<ArrowDown size={13}/></span></button></section>
              <section className="safety-card"><div className="safety-icon"><ShieldAlert size={18}/></div><div><strong>A note about safety</strong><p>SATHI is a companion, not a substitute for emergency services or professional medical advice.</p><button onClick={() => setSelected(modules[9])}>Learn about SOS <ArrowRight size={12}/></button></div></section></aside></div>
          <section className="team-section" id="about" aria-labelledby="team-title">
            <div className="team-heading"><div className="section-kicker">THE PEOPLE AND INTELLIGENCE BEHIND SATHI</div><h2 id="team-title">Meet Our Development Team</h2><p>Thoughtfully developed to support more independent everyday living.</p></div>
            <div className="team-grid">
              <article className="team-card"><div className="team-avatar" aria-hidden="true">HK</div><div><h3>Harsh Kumar</h3><p>Lead Developer</p></div><span className="team-index">01</span></article>
              <article className="team-card"><div className="team-avatar" aria-hidden="true">SM</div><div><h3>Soumee Maity</h3><p>Co-Developer</p></div><span className="team-index">02</span></article>
              <article className="team-card ai-team-card"><div className="team-avatar ai-team-avatar" aria-hidden="true"><Sparkles size={21}/></div><div><h3>SOUMEE AI</h3><p>Intelligent AI assistant powering the SATHI platform</p></div><span className="ai-status"><span/> AI ASSISTANT</span></article>
            </div>
          </section>
          <footer className="page-footer"><span>SATHI <i>×</i> SOUMEE AI</span><span>Developed by Harsh Kumar and Soumee Maity | Powered by SOUMEE AI</span><button onClick={() => setSelected(modules[24])}><Shield size={12}/> Privacy & consent</button></footer>
        </div>
      </section>
      {cameraOpen && <div className="vision-backdrop" onClick={closeVision}><section className="vision-dialog" role="dialog" aria-modal="true" aria-labelledby="vision-title" onKeyDown={event => { if (event.key !== 'Tab') return; const focusable = event.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'); const first = focusable[0]; const last = focusable[focusable.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() } }} onClick={event => event.stopPropagation()}><button className="modal-close" autoFocus aria-label="Close camera" onClick={closeVision}><X size={19}/></button><span className="vision-eyebrow"><Camera size={15}/> SOUMEE AI CAMERA</span><h2 id="vision-title">{visionTask === 'reading' ? 'Read text aloud' : visionTask === 'currency' ? 'Check a banknote' : 'Describe what is around you'}</h2><p className="vision-intro">Point your camera or choose a photo. Your image is sent to SOUMEE only when you tap Analyze.</p><label className="camera-source">Camera source<select value={cameraDeviceId} onChange={event => { setCameraDeviceId(event.target.value); void startCamera(event.target.value) }}><option value="">Default device camera</option>{cameraInputs.map((device, index) => <option key={device.deviceId || index} value={device.deviceId}>{device.label || `Camera ${index + 1}`}</option>)}</select><span>If your spectacle camera appears as a device camera here, you can select it. Wearables are not paired or controlled by SATHI itself.</span></label><div className="vision-image-frame">{capturedImage ? <img src={capturedImage} alt="Photo ready for SOUMEE image analysis"/> : <><video ref={videoRef} autoPlay playsInline muted className={cameraActive ? 'camera-video active' : 'camera-video'} aria-label="Live camera preview"/><div className={`camera-empty ${cameraActive ? 'hidden' : ''}`}><Camera size={28}/><span>{cameraError ? 'Camera unavailable' : 'Allow camera access or choose a photo'}</span></div>{cameraActive && <span className="camera-live-label">CAMERA PREVIEW</span>}</>}</div><div className="vision-privacy"><Shield size={15}/><span>Preview stays on your device until Analyze. Avoid sharing sensitive images. AI descriptions can be wrong.</span></div>{cameraError && <p className="vision-error" role="alert">{cameraError}</p>}<div className="vision-actions">{!capturedImage ? <><button className="vision-secondary" onClick={() => void startCamera()}><Camera size={17}/> {cameraActive ? 'Refresh camera' : 'Try camera'}</button><label className="vision-secondary upload-control" htmlFor="vision-upload"><FileText size={17}/> Choose photo</label><input id="vision-upload" className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" capture="environment" onChange={event => { const file = event.currentTarget.files?.[0]; if (!file) return; if (file.size > 2_500_000 || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { setCameraError('Choose a JPEG, PNG or WebP image smaller than 2.5 MB.'); event.currentTarget.value = ''; return } const reader = new FileReader(); reader.onload = () => { if (typeof reader.result === 'string') { setCapturedImage(reader.result); setCameraError(''); setVisionResult(''); stopCamera() } }; reader.readAsDataURL(file); event.currentTarget.value = '' }} />{cameraActive && <button className="vision-primary" onClick={capturePhoto}><Camera size={17}/> Capture photo</button>}</> : <><button className="vision-secondary" onClick={() => { setCapturedImage(''); setVisionResult(''); void startCamera() }}><Camera size={17}/> Retake</button><button className="vision-primary" onClick={() => void analyzeImage()} disabled={visionBusy}><Sparkles size={17}/>{visionBusy ? 'Analyzing…' : 'Analyze with SOUMEE'}</button></>}</div>{visionResult && <div className="vision-result" aria-live="polite"><strong>SOUMEE AI · UNVERIFIED</strong><p>{visionResult}</p><button onClick={() => { if ('speechSynthesis' in window) { const utterance = new SpeechSynthesisUtterance(visionResult); utterance.lang = language === 'Bengali' ? 'bn-BD' : language === 'Hindi' ? 'hi-IN' : 'en-IN'; window.speechSynthesis.speak(utterance) } else setCameraError('Speech is not supported in this browser. You can read the result above.') }}><Volume2 size={17}/> Read this aloud</button></div>}</section></div>}
      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><section className="module-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e => e.stopPropagation()}><button className="modal-close" aria-label="Close" onClick={() => setSelected(null)}><X size={18}/></button><span className="modal-icon"><selected.icon size={23}/></span><div className="section-kicker">MODULE {String(selected.id).padStart(2,'0')} · {selected.group.toUpperCase()}</div><h2 id="modal-title">{selected.title}</h2><p className="modal-description">{selected.description}</p>{selected.id===17 ? <div className="phrase-list">{['I need help','Please wait','Yes','No'].map(phrase=><button key={phrase} onClick={() => { if ('speechSynthesis' in window) speakText(phrase); setNotice(`Phrase selected: “${phrase}”. Use it to communicate with someone nearby.`) }}>{phrase}<Volume2 size={15}/></button>)}</div> : selected.id===25 ? <div className="consent-panel"><Shield size={18}/><p>Location and caregiver sharing are off unless you explicitly enable them. No sharing controls are active because secure profiles and consent storage are not connected.</p></div> : <div className="unavailable-box"><span className="unavailable-dot"/><div><strong>{selected.status || 'Service setup required'}</strong><p>This module is part of your SATHI workspace, but it is not connected to a live service yet. No result will be shown until the service confirms it.</p></div></div>}{selected.id===10 && <p className="critical-note"><ShieldAlert size={14}/> SOS is not operational in this build. This screen does not send an emergency request.</p>}<button className="modal-done" onClick={() => setSelected(null)}>Got it <Check size={15}/></button></section></div>}
    </main>
  )
}
type SpeechRecognitionLike = { lang: string; onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onerror: () => void; onend: () => void; start: () => void }
function ModuleCard({ module, onClick }: { module: Module; onClick: () => void }) { return <button className="module-card" onClick={onClick}><span className="module-icon"><module.icon size={18}/></span><span className="module-copy"><strong>{module.title}</strong><small>{module.status ? 'Setup needed' : 'Ready to explore'}</small></span><ArrowRight size={14} className="module-arrow"/></button> }
