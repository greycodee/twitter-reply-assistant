import React, { useState } from "react"
import { useSettings } from "~hooks/useStorage"
import type { TonePreference } from "~types"
import "~styles/globals.css"

const TONE_OPTIONS: { value: TonePreference; label: string; emoji: string }[] = [
  { value: "professional", label: "Professional", emoji: "💼" },
  { value: "casual", label: "Casual", emoji: "😊" },
  { value: "humorous", label: "Humorous", emoji: "😄" },
  { value: "thoughtful", label: "Thoughtful", emoji: "🤔" }
]

const MODEL_OPTIONS = [
  { value: "gpt-5.2", label: "GPT-5.2 (Latest & Best)" },
  { value: "gpt-5-nano", label: "GPT-5 Nano (Fast & Cheap)" },
  { value: "gpt-4o-mini", label: "GPT-4o Mini (Legacy)" },
  { value: "gpt-4o", label: "GPT-4o (Legacy)" }
]

const LANGUAGE_OPTIONS = [
  { value: "auto", label: "Auto-detect (match tweet language)" },
  { value: "English", label: "English" },
  { value: "Chinese", label: "中文 (Chinese)" },
  { value: "Japanese", label: "日本語 (Japanese)" },
  { value: "Spanish", label: "Español (Spanish)" },
  { value: "French", label: "Français (French)" },
  { value: "German", label: "Deutsch (German)" },
  { value: "Korean", label: "한국어 (Korean)" }
]

export default function Popup() {
  const {
    userProfile,
    setUserProfile,
    replyStyle,
    setReplyStyle,
    apiConfig,
    setApiConfig,
    isLoading
  } = useSettings()

  const [showApiKey, setShowApiKey] = useState(false)
  const [interestsInput, setInterestsInput] = useState("")
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (isLoading) {
    return (
      <div className="w-[360px] p-6 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="w-[360px] bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✨</span>
          <div>
            <h1 className="text-white font-bold text-lg">Twitter Reply Assistant</h1>
            <p className="text-blue-100 text-xs">AI-powered reply generation</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-5">
        {/* API Key Section */}
        <section>
          <h2 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            🔑 OpenAI API Key
          </h2>
          <div className="relative">
            <input
              type={showApiKey ? "text" : "password"}
              value={apiConfig.openaiApiKey}
              onChange={(e) => setApiConfig({ ...apiConfig, openaiApiKey: e.target.value })}
              placeholder="sk-..."
              className="w-full px-3 py-2 pr-10 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="button"
              onClick={() => setShowApiKey(!showApiKey)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showApiKey ? "🙈" : "👁️"}
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Get your API key from{" "}
            <a
              href="https://platform.openai.com/api-keys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              OpenAI Platform
            </a>
          </p>
        </section>

        {/* Model Selection */}
        <section>
          <h2 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            🤖 Model
          </h2>
          <select
            value={apiConfig.model}
            onChange={(e) => setApiConfig({ ...apiConfig, model: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {MODEL_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </section>

        {/* User Profile Section */}
        <section>
          <h2 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            👤 Your Profile
          </h2>
          <div className="space-y-3">
            <input
              type="text"
              value={userProfile.name}
              onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
              placeholder="Your name (optional)"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              value={userProfile.bio}
              onChange={(e) => setUserProfile({ ...userProfile, bio: e.target.value })}
              placeholder="Brief bio or role (helps personalize replies)"
              rows={2}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            <div>
              <input
                type="text"
                value={interestsInput}
                onChange={(e) => setInterestsInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && interestsInput.trim()) {
                    e.preventDefault()
                    setUserProfile({
                      ...userProfile,
                      interests: [...userProfile.interests, interestsInput.trim()]
                    })
                    setInterestsInput("")
                  }
                }}
                placeholder="Add interest (press Enter)"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {userProfile.interests.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {userProfile.interests.map((interest, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs"
                    >
                      {interest}
                      <button
                        onClick={() =>
                          setUserProfile({
                            ...userProfile,
                            interests: userProfile.interests.filter((_, i) => i !== index)
                          })
                        }
                        className="text-blue-500 hover:text-blue-700"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Tone Preference */}
        <section>
          <h2 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            🎨 Default Tone
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {TONE_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => setUserProfile({ ...userProfile, tonePreference: option.value })}
                className={`
                  flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${
                    userProfile.tonePreference === option.value
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }
                `}
              >
                <span>{option.emoji}</span>
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Reply Style */}
        <section>
          <h2 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            ⚙️ Reply Settings
          </h2>
          <div className="space-y-3">
            <div>
              <span className="text-sm text-gray-600 block mb-1">Reply Language</span>
              <select
                value={replyStyle.language}
                onChange={(e) => setReplyStyle({ ...replyStyle, language: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {LANGUAGE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Include emojis</span>
              <button
                onClick={() => setReplyStyle({ ...replyStyle, includeEmoji: !replyStyle.includeEmoji })}
                className={`
                  relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                  ${replyStyle.includeEmoji ? "bg-blue-500" : "bg-gray-300"}
                `}
              >
                <span
                  className={`
                    inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                    ${replyStyle.includeEmoji ? "translate-x-6" : "translate-x-1"}
                  `}
                />
              </button>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">Max length</span>
                <span className="text-sm text-gray-400">{replyStyle.maxLength} chars</span>
              </div>
              <input
                type="range"
                min="100"
                max="280"
                value={replyStyle.maxLength}
                onChange={(e) => setReplyStyle({ ...replyStyle, maxLength: parseInt(e.target.value) })}
                className="w-full accent-blue-500"
              />
            </div>
          </div>
        </section>

        {/* Save indicator */}
        <div className="text-center">
          <p className={`text-xs transition-opacity ${saved ? "opacity-100" : "opacity-0"}`}>
            ✓ Settings saved automatically
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
        <p className="text-center text-xs text-gray-400">
          Go to Twitter/X and click ✨ AI Reply on any tweet
        </p>
      </div>
    </div>
  )
}
