import type { TweetData, UserProfile, ReplyStyle } from "~types"

export function buildReplyPrompt(
  tweet: TweetData,
  userProfile: UserProfile,
  replyStyle: ReplyStyle
): string {
  const toneDescriptions: Record<string, string> = {
    professional: "professional and insightful",
    casual: "friendly and conversational",
    humorous: "witty and playful with appropriate humor",
    thoughtful: "thoughtful and empathetic"
  }

  const toneDesc = toneDescriptions[userProfile.tonePreference] || "friendly"

  return `You are helping a user reply to a tweet. Generate 3 different reply options.

TWEET TO REPLY TO:
Author: ${tweet.authorName} (@${tweet.authorHandle})
Content: "${tweet.content}"

USER CONTEXT:
${userProfile.name ? `Name: ${userProfile.name}` : ""}
${userProfile.bio ? `Bio: ${userProfile.bio}` : ""}
${userProfile.interests.length > 0 ? `Interests: ${userProfile.interests.join(", ")}` : ""}

REQUIREMENTS:
- Generate exactly 3 different reply options
- Each reply should be ${toneDesc}
- Maximum length: ${replyStyle.maxLength} characters per reply
- ${replyStyle.includeEmoji ? "Include appropriate emojis" : "Do not include emojis"}
- Language: ${replyStyle.language === "en" ? "English" : replyStyle.language}
- Make replies feel natural and engaging
- Each reply should take a slightly different angle or approach

OUTPUT FORMAT:
Return a JSON array with exactly 3 objects, each containing:
- "content": the reply text
- "tone": one of "professional", "casual", "humorous", "thoughtful"

Example:
[
  {"content": "Great point! I've been thinking about this too.", "tone": "casual"},
  {"content": "This is a fascinating perspective. Here's my take...", "tone": "thoughtful"},
  {"content": "Haha, couldn't agree more! 😄", "tone": "humorous"}
]

Generate the replies now:`
}
