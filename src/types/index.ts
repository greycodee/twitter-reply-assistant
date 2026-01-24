// User profile configuration
export interface UserProfile {
  name: string
  bio: string
  interests: string[]
  tonePreference: TonePreference
}

export type TonePreference = "professional" | "casual" | "humorous" | "thoughtful"

// Reply style configuration
export interface ReplyStyle {
  maxLength: number
  includeEmoji: boolean
  language: string
}

// API configuration
export interface APIConfig {
  openaiApiKey: string
  model: string
}

// Tweet data extracted from the page
export interface TweetData {
  id: string
  authorName: string
  authorHandle: string
  content: string
  links?: string[]
  timestamp?: string
}

// Generated reply
export interface GeneratedReply {
  id: string
  content: string
  tone: TonePreference
}

// Storage schema
export interface StorageSchema {
  userProfile: UserProfile
  replyStyle: ReplyStyle
  apiConfig: APIConfig
}

// Default values
export const DEFAULT_USER_PROFILE: UserProfile = {
  name: "",
  bio: "",
  interests: [],
  tonePreference: "casual"
}

export const DEFAULT_REPLY_STYLE: ReplyStyle = {
  maxLength: 280,
  includeEmoji: false,
  language: "auto"
}

export const DEFAULT_API_CONFIG: APIConfig = {
  openaiApiKey: "",
  model: "gpt-5-nano"
}
