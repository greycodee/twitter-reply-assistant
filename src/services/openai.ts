import OpenAI from "openai"
import type { TweetData, UserProfile, ReplyStyle, GeneratedReply } from "~types"
import { buildReplyPrompt } from "~utils/prompt"

export class OpenAIService {
  private client: OpenAI | null = null

  initialize(apiKey: string) {
    this.client = new OpenAI({
      apiKey,
      dangerouslyAllowBrowser: true
    })
  }

  async generateReplies(
    tweet: TweetData,
    userProfile: UserProfile,
    replyStyle: ReplyStyle,
    model: string = "gpt-5-nano"
  ): Promise<GeneratedReply[]> {
    if (!this.client) {
      throw new Error("OpenAI client not initialized. Please set your API key.")
    }

    const prompt = buildReplyPrompt(tweet, userProfile, replyStyle)

    try {
      const response = await this.client.chat.completions.create({
        model,
        messages: [
          {
            role: "system",
            content: "You are a helpful assistant that generates Twitter replies. Always respond with valid JSON."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.8,
        max_completion_tokens: 1000
      })

      const content = response.choices[0]?.message?.content
      if (!content) {
        throw new Error("No response from OpenAI")
      }

      // Parse the JSON response
      const parsed = JSON.parse(content)

      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error("Invalid response format from OpenAI")
      }

      // Map to GeneratedReply format with unique IDs
      return parsed.map((reply: { content: string; tone: string }, index: number) => ({
        id: `reply-${Date.now()}-${index}`,
        content: reply.content,
        tone: reply.tone as GeneratedReply["tone"]
      }))
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error("Failed to parse OpenAI response as JSON")
      }
      throw error
    }
  }
}

// Singleton instance
export const openaiService = new OpenAIService()
