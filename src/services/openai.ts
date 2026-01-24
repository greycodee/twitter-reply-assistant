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
      // GPT-5 Nano doesn't support custom temperature, only default (1)
      const supportsTemperature = model !== "gpt-5-nano"
      // Use JSON mode for models that support it
      const supportsJsonMode = !model.includes("nano")

      const requestParams: any = {
        model,
        messages: [
          {
            role: "system",
            content: "You are a helpful assistant that generates Twitter replies. You MUST respond with ONLY valid JSON, no markdown, no code blocks, no extra text."
          },
          {
            role: "user",
            content: prompt
          }
        ]
      }

      // Add optional parameters based on model support
      if (supportsTemperature) {
        requestParams.temperature = 0.8
      }
      if (supportsJsonMode) {
        requestParams.response_format = { type: "json_object" }
      }
      // GPT-5 Nano might not support max_completion_tokens
      if (!model.includes("nano")) {
        requestParams.max_completion_tokens = 1000
      }

      const response = await this.client.chat.completions.create(requestParams)

      const content = response.choices[0]?.message?.content
      if (!content) {
        // Log more details for debugging
        const finishReason = response.choices[0]?.finish_reason
        throw new Error(`No response from OpenAI (finish_reason: ${finishReason || 'unknown'})`)
      }

      // Try to extract JSON from response (handle markdown code blocks)
      let jsonContent = content.trim()

      // Remove markdown code blocks if present
      if (jsonContent.startsWith("```")) {
        jsonContent = jsonContent.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "")
      }

      // Parse the JSON response
      const parsed = JSON.parse(jsonContent)

      // Handle both object format {"replies": [...]} and array format [...]
      let replies: Array<{ content: string; tone: string }>
      if (Array.isArray(parsed)) {
        replies = parsed
      } else if (parsed.replies && Array.isArray(parsed.replies)) {
        replies = parsed.replies
      } else {
        throw new Error("Invalid response format from OpenAI")
      }

      if (replies.length === 0) {
        throw new Error("No replies generated")
      }

      // Map to GeneratedReply format with unique IDs
      return replies.map((reply, index) => ({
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
