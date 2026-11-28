import { generateText } from 'ai'
import { NextResponse } from 'next/server'

const languages: Record<string, string> = Object.fromEntries(['Assamese', 'Bengali', 'Bodo', 'Dogri', 'Gujarati', 'Hindi', 'Kannada', 'Kashmiri', 'Konkani', 'Maithili', 'Malayalam', 'Manipuri', 'Marathi', 'Nepali', 'Odia', 'Punjabi', 'Sanskrit', 'Santali', 'Sindhi', 'Tamil', 'Telugu', 'Urdu', 'English'].map(language => [language, language]))

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json()
    if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })

    const requestedLanguage = 'language' in body && typeof body.language === 'string' ? body.language : 'English'
    const language = languages[requestedLanguage] || 'English'
    const isVisionRequest = 'image' in body

    if (isVisionRequest) {
      if (typeof body.image !== 'string' || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(body.image)) {
        return NextResponse.json({ error: 'Choose a JPEG, PNG, or WebP image to analyze.' }, { status: 400 })
      }
      if (body.image.length > 3_500_000) return NextResponse.json({ error: 'That image is too large. Choose a photo under 2.5 MB and try again.' }, { status: 413 })
      const requestedTask = 'task' in body && typeof body.task === 'string' ? body.task : 'surroundings'
      if (!['surroundings', 'reading', 'currency'].includes(requestedTask)) return NextResponse.json({ error: 'Choose a supported camera analysis.' }, { status: 400 })
      const task = requestedTask
      const instructions: Record<string, string> = {
        surroundings: 'Describe the visible scene for someone who cannot see it. Start with the most important nearby objects and their approximate positions. Mention uncertainty and never infer hidden details.',
        reading: 'Read all clearly visible text verbatim. Keep line order. If text is too small or blurry, say so rather than guessing. Do not give medical advice from labels.',
        currency: 'Describe whether an Indian rupee banknote is clearly visible and, only if clearly legible, state its apparent denomination. This is an unverified visual estimate, not authentication. If uncertain, explicitly say you cannot identify it reliably.',
      }
      const result = await generateText({
        model: 'google/gemini-3.8-flash',
        system: `You are SOUMEE AI, an accessibility companion. Reply in ${language}. Use concise, plain language that sounds natural when read aloud. Be calm and respectful. Clearly distinguish observations from uncertainty. Never claim certainty beyond the image. Do not provide navigation or obstacle-avoidance assurances. For medicine labels, transcribe visible text only and remind the user to verify dosage with a pharmacist or clinician. ${instructions[task] || instructions.surroundings}`,
        messages: [{ role: 'user', content: [
          { type: 'text', text: `Please analyze this camera image for: ${task}.` },
          { type: 'file', mediaType: 'image', data: body.image },
        ] }],
        maxOutputTokens: 450,
        abortSignal: AbortSignal.timeout(60000),
      })
      return NextResponse.json({ text: result.text, confidence: 'unverified' })
    }

    if (!('message' in body) || typeof body.message !== 'string') return NextResponse.json({ error: 'Please send a text message.' }, { status: 400 })
    const message = body.message.trim()
    if (!message || message.length > 2000) return NextResponse.json({ error: 'Messages must be between 1 and 2,000 characters.' }, { status: 400 })
    const result = await generateText({
      model: 'google/gemini-3.8-flash',
      system: `You are SOUMEE, the warm, respectful multilingual companion inside SATHI, an accessibility and independent-living platform. Reply in ${language}. Use plain, concise language suitable for screen readers. Be supportive without being patronizing. Never claim you can see a camera, read a document, detect a banknote, track a location, send a message, call emergency contacts, access a profile, or set a reminder unless the user has actually provided that information or a connected service has confirmed it. Do not invent personal details. For medicine questions, help read or explain supplied text but never advise changing doses or provide medical diagnosis; encourage checking with a clinician or pharmacist. For emergencies, clearly say that this chat does not send an SOS and advise contacting local emergency services directly. Explain uncertainty plainly.`,
      prompt: message,
      maxOutputTokens: 300,
      abortSignal: AbortSignal.timeout(60000),
    })
    return NextResponse.json({ text: result.text })
  } catch (error) {
    const detail = error instanceof Error ? `${error.name}: ${error.message}` : 'Unknown provider error'
    const billingRequired = detail.toLowerCase().includes('valid credit card')
    console.error('[SATHI][SOUMEE] AI Gateway request failed', detail)
    return NextResponse.json({ error: billingRequired ? 'SOUMEE AI is connected, but AI Gateway usage is locked until your Vercel team adds a valid payment method in its AI settings. Add one, then try again.' : 'SOUMEE AI could not connect right now. Please try again later.' }, { status: 503 })
  }
}
