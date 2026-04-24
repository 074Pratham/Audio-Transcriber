import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export async function transcribeAudio(audioBuffer: Buffer, mimeType: string): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

  const base64Audio = audioBuffer.toString('base64')

  const result = await model.generateContent([
    {
      inlineData: {
        data: base64Audio,
        mimeType: mimeType as any,
      },
    },
    'Please transcribe this audio file accurately. Return only the transcribed text, nothing else.',
  ])

  const response = await result.response
  return response.text()
}
