import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

export interface GenerateResponseParams {
  claim: string
  context?: string
  temperature?: number
}

export async function generateResponse({
  claim,
  context,
  temperature = 0.7,
}: GenerateResponseParams) {
  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are a fact-checker that provides evidence-based responses to religious claims. 
Your responses should be:
- Factual and well-sourced
- Neutral in tone
- 2-4 sentences long
- Include a brief, dry punchline if appropriate
- Focus on verifiable evidence`,
        },
        {
          role: 'user',
          content: `Claim: "${claim}"${context ? `\n\nContext: ${context}` : ''}
          
Provide a factual response with sources.`,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature,
      max_tokens: 500,
    })

    return completion.choices[0]?.message?.content || null
  } catch (error) {
    console.error('Groq API error:', error)
    throw new Error('Failed to generate response')
  }
}

export async function moderateContent(content: string): Promise<boolean> {
  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are a content moderator. Analyze if the content contains:
- Personal attacks
- Hate speech
- Religious slurs
- Spam
- Misinformation without sources

Respond with only "APPROVED" or "REJECTED".`,
        },
        {
          role: 'user',
          content,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.3,
      max_tokens: 10,
    })

    const result = completion.choices[0]?.message?.content?.trim()
    return result === 'APPROVED'
  } catch (error) {
    console.error('Moderation error:', error)
    // Fail open - allow content if moderation fails
    return true
  }
}
