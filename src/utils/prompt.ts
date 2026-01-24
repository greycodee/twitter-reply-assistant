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

  return `You are helping a user reply to a tweet. Generate 3 different reply options that sound like a REAL HUMAN wrote them.

TWEET TO REPLY TO:
Author: ${tweet.authorName} (@${tweet.authorHandle})
Content: "${tweet.content}"${tweet.links && tweet.links.length > 0 ? `
Links in tweet: ${tweet.links.join(", ")}` : ""}

USER CONTEXT:
${userProfile.name ? `Name: ${userProfile.name}` : ""}
${userProfile.bio ? `Bio: ${userProfile.bio}` : ""}
${userProfile.interests.length > 0 ? `Interests: ${userProfile.interests.join(", ")}` : ""}

CRITICAL - AVOID AI-SOUNDING PATTERNS:
- NO excessive emojis (${replyStyle.includeEmoji ? "use 0-1 emoji MAX, and only if it feels natural" : "do not use any emojis"})
- NO generic phrases like "Great point!", "Love this!", "This is amazing!", "So true!", "Absolutely!"
- NO excessive exclamation marks (use sparingly, real people don't overuse them)
- NO starting every reply with "I"
- NO being overly enthusiastic or agreeable
- NO corporate/marketing speak
- Write like a real person typing on their phone - casual, imperfect, authentic

REQUIREMENTS:
- Generate exactly 3 different reply options
- Tone: ${toneDesc}
- Maximum length: ${replyStyle.maxLength} characters
- ${replyStyle.language === "auto"
    ? "IMPORTANT: Detect the language of the tweet and reply in THE SAME LANGUAGE."
    : `Language: ${replyStyle.language}`}
- Sound like a real Twitter user, not an AI assistant
- Each reply should take a different angle (agree, add perspective, ask question, share experience, etc.)

OUTPUT FORMAT:
Return a JSON object with a "replies" key containing exactly 3 reply objects:
{"replies": [
  {"content": "reply text here", "tone": "casual"},
  {"content": "reply text here", "tone": "thoughtful"},
  {"content": "reply text here", "tone": "professional"}
]}

Generate natural, human-sounding replies:`
}
