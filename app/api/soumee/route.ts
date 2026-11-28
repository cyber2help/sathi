import { generateText } from 'ai'
import { NextResponse } from 'next/server'

const languages: Record<string, string> = { English: 'English', Hindi: 'Hindi', Bengali: 'Bengali' }

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json()
    if (!body || typeof body !== 'object' || !('message' in body) || typeof body.message !== 'string') {
      return NextResponse.json({ error: 'Please send a text message.' }, { status: 400 })
    }
    const message = body.message.trim()
    if (!message || message.length > 2000) {
      return NextResponse.json({ error: 'Messages must be between 1 and 2,000 characters.' }, { status: 400 })
    }
    const requestedLanguage = 'language' in body && typeof body.language === 'string' ? body.language : 'English'
    const language = languages[requestedLanguage] || 'English'
    const result = await generateText({
      model: 'google/gemini-2.5-flash',
      system: `You are SOUMEE, the warm, respectful multilingual companion inside SATHI, an accessibility and independent-living platform. Reply in ${language}. Use plain, concise language suitable for screen readers. Be supportive without being patronizing. Never claim you can see a camera, read a document, detect a banknote, track a location, send a message, call emergency contacts, access a profile, or set a reminder unless the user has actually provided that information or a connected service has confirmed it. Do not invent personal details. For medicine questions, help read or explain supplied text but never advise changing doses or provide medical diagnosis; encourage checking with a clinician or pharmacist. For emergencies, clearly say that this chat does not send an SOS and advise contacting local emergency services directly. Explain uncertainty plainly.`,
      prompt: message,
      maxOutputTokens: 300,
      abortSignal: AbortSignal.timeout(25000),
    })
    return NextResponse.json({ text: result.text })
  } catch {
    return NextResponse.json({ error: 'SOUMEE AI could not connect right now. Please try again later.' }, { status: 503 })
  }
}
