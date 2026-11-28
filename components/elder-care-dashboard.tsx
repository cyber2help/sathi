'use client'

import { useState } from 'react'
import { ArrowRight, BadgeCheck, CalendarDays, Check, Heart, HeartHandshake, Info, Phone, Shield, ShieldAlert, Utensils, UsersRound } from 'lucide-react'

const mealIdeas = ['Vegetable khichdi', 'Dal & rice', 'Soft roti', 'Fruit bowl']
const interests = ['Gardening', 'Bengali stories', 'Music', 'Gentle walks']

type ElderCareDashboardProps = { language: string; onTalkToSoumee: () => void; onOpenCamera: () => void }

export default function ElderCareDashboard({ language, onTalkToSoumee, onOpenCamera }: ElderCareDashboardProps) {
  const [meal, setMeal] = useState('')
  const [mealTime, setMealTime] = useState('Lunch')
  const [mealPreview, setMealPreview] = useState('')
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Gardening', 'Music'])
  const [visitorName, setVisitorName] = useState('')
  const [visitorPurpose, setVisitorPurpose] = useState('')
  const [idChecked, setIdChecked] = useState(false)
  const [appointmentChecked, setAppointmentChecked] = useState(false)
  const [visitorNote, setVisitorNote] = useState('')
  const [nurseRequest, setNurseRequest] = useState(false)
  const [companionRequest, setCompanionRequest] = useState(false)

  function toggleInterest(interest: string) {
    setSelectedInterests(current => current.includes(interest) ? current.filter(item => item !== interest) : [...current, interest])
  }

  return (
    <section className="elder-care" id="elder-care" aria-labelledby="elder-care-title">
      <div className="elder-care-heading">
        <div>
          <div className="section-kicker">SILVERCARE · A LITTLE MORE SUPPORT</div>
          <h2 id="elder-care-title">Care that feels like you</h2>
          <p>Meals, trusted company, and a safer welcome at home.</p>
        </div>
        <span className="prototype-badge"><Info size={14}/> Preview · services not connected</span>
      </div>

      <div className="care-grid">
        <article className="care-card meal-card" id="care-meals">
          <div className="care-card-heading"><span className="care-icon"><Utensils size={20}/></span><div><span className="care-overline">MEALS, YOUR WAY</span><h3>What sounds good?</h3></div></div>
          <p className="care-description">Choose a meal and time. You can review a delivery note before it goes anywhere.</p>
          <div className="meal-options" aria-label="Suggested meal ideas">
            {mealIdeas.map(item => <button key={item} type="button" className={`meal-choice ${meal === item ? 'selected' : ''}`} aria-pressed={meal === item} onClick={() => { setMeal(item); setMealPreview('') }}>{item}</button>)}
          </div>
          <label className="care-field">Or tell us what you’d like
            <input value={meal} onChange={event => { setMeal(event.target.value); setMealPreview('') }} placeholder="Type a meal or craving" />
          </label>
          <label className="care-field">When would you like it?
            <select value={mealTime} onChange={event => setMealTime(event.target.value)}><option>Breakfast</option><option>Lunch</option><option>Dinner</option><option>A snack</option></select>
          </label>
          <button className="care-primary" type="button" disabled={!meal.trim()} onClick={() => setMealPreview(`${mealTime}: ${meal.trim()}`)}>Review meal note <ArrowRight size={16}/></button>
          {mealPreview && <div className="care-result" role="status"><Check size={16}/><span>Draft ready: <strong>{mealPreview}</strong><small>Not saved or sent. A delivery partner connection is needed to place an order.</small></span></div>}
        </article>

        <article className="care-card people-card" id="care-company">
          <div className="care-card-heading"><span className="care-icon"><HeartHandshake size={20}/></span><div><span className="care-overline">CARE & CONNECTION</span><h3>Feel supported, not alone</h3></div></div>
          <p className="care-description">Ask for a nurse check-in or a friendly visit. You stay in control of who can contact you.</p>
          <div className="support-choice"><div className="support-avatar nurse-avatar"><Heart size={18}/></div><div className="support-copy"><strong>Nurse connection</strong><span>Professional check-in · by request</span></div><button type="button" className="care-outline" onClick={() => setNurseRequest(true)}>Request</button></div>
          <div className="support-choice"><div className="support-avatar friend-avatar"><UsersRound size={18}/></div><div className="support-copy"><strong>Friendly company</strong><span>Conversation, hobbies, or a gentle walk</span></div><button type="button" className="care-outline" onClick={() => setCompanionRequest(true)}>Explore</button></div>
          {(nurseRequest || companionRequest) && <div className="care-result" role="status"><Info size={16}/><span>{nurseRequest ? 'Nurse request draft' : 'Companion preferences opened'}<small>No one has been contacted. A care-provider service is required.</small></span><button type="button" className="text-button" onClick={() => { setNurseRequest(false); setCompanionRequest(false) }}>Dismiss</button></div>}
          <div className="gentle-note"><Shield size={15}/> Visits and care are shared only after your consent and a real service connection.</div>
        </article>

        <article className="care-card match-card" id="care-matching">
          <div className="care-card-heading"><span className="care-icon"><UsersRound size={20}/></span><div><span className="care-overline">MUTUAL MATCHING</span><h3>Choose together</h3></div></div>
          <p className="care-description">Pick the things you’d enjoy. A good match only happens when both people agree.</p>
          <div className="interest-label">I’d enjoy sharing</div>
          <div className="interest-options">{interests.map(interest => <button key={interest} type="button" className={`interest-chip ${selectedInterests.includes(interest) ? 'chosen' : ''}`} aria-pressed={selectedInterests.includes(interest)} onClick={() => toggleInterest(interest)}>{selectedInterests.includes(interest) && <Check size={13}/>} {interest}</button>)}</div>
          <div className="match-preview"><div className="match-orb" aria-hidden="true"><Heart size={23}/></div><div><strong>Your preferences come first</strong><span>Shared interests can guide a suggestion—not decide for either person.</span></div></div>
          <button className="care-primary" type="button" onClick={() => setCompanionRequest(true)}>Save my choices <ArrowRight size={16}/></button>
          <p className="small-caveat">Choices stay in this preview only. No profiles or matches are live yet.</p>
        </article>

        <article className="care-card doorstep-card" id="care-doorstep">
          <div className="care-card-heading"><span className="care-icon"><ShieldAlert size={20}/></span><div><span className="care-overline">AT YOUR DOOR</span><h3>A calm, careful welcome</h3></div></div>
          <div className="doorstep-scene" aria-label="Illustration of a secure home entry; no visitor is currently verified"><div className="doorstep-glow"/><div className="doorstep-ring ring-back"/><div className="doorstep-ring ring-front"/><div className="doorstep-home"><div className="home-roof"/><div className="home-body"><div className="home-door"><span/></div><div className="home-window"/></div></div><div className="doorstep-lock"><Shield size={18}/></div></div>
          <label className="care-field">Visitor name, if they provide one
            <input value={visitorName} onChange={event => { setVisitorName(event.target.value); setVisitorNote('') }} placeholder="Name given at the door" />
          </label>
          <label className="care-field">What did they say they came for?
            <input value={visitorPurpose} onChange={event => { setVisitorPurpose(event.target.value); setVisitorNote('') }} placeholder="Ask their reason for visiting" />
          </label>
          <label className="safety-check"><input type="checkbox" checked={idChecked} onChange={event => { setIdChecked(event.target.checked); setVisitorNote('') }}/><span>They showed photo ID; I checked it myself</span></label>
          <label className="safety-check"><input type="checkbox" checked={appointmentChecked} onChange={event => { setAppointmentChecked(event.target.checked); setVisitorNote('') }}/><span>I confirmed the visit using a number I already trust</span></label>
          <button className="care-outline wide-button" type="button" onClick={() => setVisitorNote(visitorName.trim() && idChecked && appointmentChecked ? `Your checks are noted in this session. Stated purpose: ${visitorPurpose.trim() || 'not provided'}. This does not verify the visitor or contact anyone.` : 'If you feel unsure, do not open the door. Call someone you trust using a saved number, or use your local emergency number if you are in immediate danger.')}>{visitorName || idChecked || appointmentChecked ? 'Review safety steps' : 'I’m not sure who is here'}</button>
          {visitorNote && <div className="care-result safety-result" role="status"><ShieldAlert size={16}/><span>{visitorNote}<small>No identity check, alert, or record is sent from this preview.</small></span></div>}
          <div className="doorstep-caption"><BadgeCheck size={15}/> SATHI cannot verify a person at your door yet.</div>
        </article>
      </div>
      <section className="care-accessibility" id="care-accessibility" aria-labelledby="care-accessibility-title">
        <div className="accessibility-visual" aria-hidden="true"><span className="visual-orbit orbit-a"/><span className="visual-orbit orbit-b"/><span className="visual-lens"><span/></span></div>
        <div className="accessibility-copy"><span className="care-overline">VOICE &amp; CAMERA ACCESS</span><h3 id="care-accessibility-title">Hands-free help, in your language</h3><p>Speak to SOUMEE or ask it to describe a camera image aloud. If your spectacles expose a camera to this device, choose it in the camera window. Camera and voice features depend on your browser and the device connected.</p><div className="accessibility-language"><span>SOUMEE language</span><strong>{language}</strong><span className="language-note">Choose from the 22 scheduled Indian languages in the top bar. Voice availability depends on your device; this preview’s menus remain in English. Screen readers and connected Braille displays follow your device settings; SATHI does not generate Braille output.</span></div><div className="accessibility-actions"><button type="button" className="care-primary" onClick={onTalkToSoumee}>Talk to SOUMEE <ArrowRight size={16}/></button><button type="button" className="care-outline" onClick={onOpenCamera}>Open camera assistant <ArrowRight size={16}/></button></div><p className="small-caveat">AI descriptions can be wrong. Don’t rely on them to navigate hazards or identify people.</p></div>
      </section>
      <div className="care-footer"><span>Privacy first · clear consent · your choice</span><span>Co-developed by Soumee Maity &amp; Dev Harsh Kumar</span></div>
    </section>
  )
}
