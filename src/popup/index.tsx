import React, { useState } from "react"
import { useSettings } from "~hooks/useStorage"
import type { TonePreference } from "~types"
import "~styles/globals.css"

const TONE_OPTIONS: { value: TonePreference; label: string; icon: React.ReactNode }[] = [
  {
    value: "professional",
    label: "Professional",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    value: "casual",
    label: "Casual",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    value: "humorous",
    label: "Humorous",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    value: "thoughtful",
    label: "Thoughtful",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    )
  }
]

const MODEL_OPTIONS = [
  { value: "gpt-5.2", label: "GPT-5.2", badge: "Latest" },
  { value: "gpt-5-nano", label: "GPT-5 Nano", badge: "Fast" },
  { value: "gpt-4o-mini", label: "GPT-4o Mini", badge: null },
  { value: "gpt-4o", label: "GPT-4o", badge: null }
]

const LANGUAGE_OPTIONS = [
  { value: "auto", label: "Auto-detect" },
  { value: "English", label: "English" },
  { value: "Chinese", label: "中文" },
  { value: "Japanese", label: "日本語" },
  { value: "Spanish", label: "Español" },
  { value: "French", label: "Français" },
  { value: "German", label: "Deutsch" },
  { value: "Korean", label: "한국어" }
]

// App logo component matching assets/icon.png
function AppLogo({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="96" fill="url(#logoGradient)" />
      <path
        d="M144 148h224c22 0 40 18 40 40v120c0 22-18 40-40 40H220l-60 56v-56h-16c-22 0-40-18-40-40V188c0-22 18-40 40-40z"
        fill="none"
        stroke="white"
        strokeWidth="28"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="204" cy="248" r="20" fill="white" />
      <circle cx="276" cy="248" r="20" fill="white" />
      <circle cx="348" cy="248" r="20" fill="white" />
    </svg>
  )
}

// Section component for consistent styling
function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: '#a5b4fc' }}>
        <span style={{ color: '#818cf8' }}>{icon}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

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

  if (isLoading) {
    return (
      <div className="w-[380px] min-h-[400px] flex items-center justify-center" style={{ backgroundColor: '#0f0f1a' }}>
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-2 border-indigo-600/30" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-500 border-r-violet-500 animate-spin" />
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-indigo-500/20 to-violet-500/20 animate-pulse" />
        </div>
      </div>
    )
  }

  return (
    <div className="w-[380px]" style={{ backgroundColor: '#0f0f1a', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Header */}
      <div className="relative overflow-hidden" style={{ backgroundColor: '#1a1a2e' }}>
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-violet-500/10 to-transparent" />
        <div className="absolute top-0 right-0 w-40 h-40 bg-violet-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl" />

        <div className="relative px-5 py-5">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="relative">
              <AppLogo className="w-11 h-11 rounded-2xl" style={{ boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)' }} />
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-blue-400 to-violet-500 opacity-40 blur-lg animate-pulse" />
            </div>

            <div>
              <h1 className="font-bold text-lg text-white tracking-tight">Twitter Reply Assistant</h1>
              <p className="text-xs" style={{ color: '#a5b4fc' }}>AI-powered authentic responses</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 py-5 space-y-6">
        {/* API Configuration */}
        <Section
          title="API Configuration"
          icon={
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          }
        >
          {/* API Key */}
          <div className="space-y-2">
            <label className="text-xs font-medium" style={{ color: '#c7d2fe' }}>OpenAI API Key</label>
            <div className="relative group">
              <input
                type={showApiKey ? "text" : "password"}
                value={apiConfig.openaiApiKey}
                onChange={(e) => setApiConfig({ ...apiConfig, openaiApiKey: e.target.value })}
                placeholder="sk-..."
                className="w-full px-4 py-2.5 pr-10 rounded-xl text-sm text-white transition-all duration-200"
                style={{
                  backgroundColor: '#1e1e38',
                  border: '1px solid #3a3a5c',
                }}
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                style={{ color: '#a5b4fc' }}
              >
                {showApiKey ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
            <p className="text-xs" style={{ color: '#9ca3af' }}>
              Get your API key from{" "}
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors hover:text-white"
                style={{ color: '#a5b4fc' }}
              >
                OpenAI Platform
              </a>
            </p>
          </div>

          {/* Model Selection */}
          <div className="space-y-2">
            <label className="text-xs font-medium" style={{ color: '#c7d2fe' }}>Model</label>
            <div className="grid grid-cols-2 gap-2">
              {MODEL_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setApiConfig({ ...apiConfig, model: option.value })}
                  className="relative px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 text-left"
                  style={{
                    backgroundColor: apiConfig.model === option.value ? 'rgba(99, 102, 241, 0.3)' : '#1e1e38',
                    color: apiConfig.model === option.value ? '#e0e7ff' : '#c7d2fe',
                    border: apiConfig.model === option.value ? '1px solid rgba(99, 102, 241, 0.5)' : '1px solid #3a3a5c',
                  }}
                >
                  <span>{option.label}</span>
                  {option.badge && (
                    <span
                      className="ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-semibold"
                      style={{
                        backgroundColor: apiConfig.model === option.value ? 'rgba(99, 102, 241, 0.3)' : '#2a2a4a',
                        color: apiConfig.model === option.value ? '#c7d2fe' : '#a5b4fc',
                      }}
                    >
                      {option.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </Section>

        {/* User Profile */}
        <Section
          title="Your Profile"
          icon={
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          }
        >
          <div className="space-y-3">
            <input
              type="text"
              value={userProfile.name}
              onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
              placeholder="Your name (optional)"
              className="w-full px-4 py-2.5 rounded-xl text-sm text-white transition-all duration-200"
              style={{ backgroundColor: '#1e1e38', border: '1px solid #3a3a5c' }}
            />
            <textarea
              value={userProfile.bio}
              onChange={(e) => setUserProfile({ ...userProfile, bio: e.target.value })}
              placeholder="Brief bio or role (helps personalize replies)"
              rows={2}
              className="w-full px-4 py-2.5 rounded-xl text-sm text-white resize-none transition-all duration-200"
              style={{ backgroundColor: '#1e1e38', border: '1px solid #3a3a5c' }}
            />

            {/* Interests */}
            <div className="space-y-2">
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
                className="w-full px-4 py-2.5 rounded-xl text-sm text-white transition-all duration-200"
                style={{ backgroundColor: '#1e1e38', border: '1px solid #3a3a5c' }}
              />
              {userProfile.interests.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {userProfile.interests.map((interest, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium"
                      style={{ backgroundColor: 'rgba(99, 102, 241, 0.2)', color: '#c7d2fe' }}
                    >
                      {interest}
                      <button
                        onClick={() =>
                          setUserProfile({
                            ...userProfile,
                            interests: userProfile.interests.filter((_, i) => i !== index)
                          })
                        }
                        className="transition-colors hover:text-white"
                        style={{ color: '#a5b4fc' }}
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Section>

        {/* Tone Preference */}
        <Section
          title="Default Tone"
          icon={
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
          }
        >
          <div className="grid grid-cols-2 gap-2">
            {TONE_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => setUserProfile({ ...userProfile, tonePreference: option.value })}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                style={{
                  background: userProfile.tonePreference === option.value
                    ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                    : '#1e1e38',
                  color: userProfile.tonePreference === option.value ? 'white' : '#f0f0ff',
                  border: userProfile.tonePreference === option.value ? 'none' : '1px solid #4a4a6c',
                  boxShadow: userProfile.tonePreference === option.value ? '0 0 20px rgba(99, 102, 241, 0.3)' : 'none',
                }}
              >
                {option.icon}
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </Section>

        {/* Reply Settings */}
        <Section
          title="Reply Settings"
          icon={
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          }
        >
          <div className="space-y-4">
            {/* Language */}
            <div className="space-y-2">
              <label className="text-xs font-medium" style={{ color: '#c7d2fe' }}>Reply Language</label>
              <div className="relative">
                <select
                  value={replyStyle.language}
                  onChange={(e) => setReplyStyle({ ...replyStyle, language: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-white appearance-none cursor-pointer transition-all duration-200"
                  style={{ backgroundColor: '#1e1e38', border: '1px solid #3a3a5c' }}
                >
                  {LANGUAGE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value} style={{ backgroundColor: '#1e1e38' }}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#a5b4fc' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Emoji Toggle */}
            <div className="flex items-center justify-between py-1">
              <span className="text-sm" style={{ color: '#e0e7ff' }}>Include emojis</span>
              <button
                onClick={() => setReplyStyle({ ...replyStyle, includeEmoji: !replyStyle.includeEmoji })}
                className="relative w-12 h-6 rounded-full transition-colors duration-200"
                style={{ backgroundColor: replyStyle.includeEmoji ? '#6366f1' : '#3a3a5c' }}
              >
                <span
                  className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-md transition-all duration-200"
                  style={{ left: replyStyle.includeEmoji ? '28px' : '4px' }}
                />
              </button>
            </div>

            {/* Max Length Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm" style={{ color: '#e0e7ff' }}>Max length</span>
                <span className="text-sm font-mono" style={{ color: '#e0e7ff' }}>
                  {replyStyle.maxLength}
                  <span style={{ color: '#9ca3af' }}>/280</span>
                </span>
              </div>
              <div className="relative">
                <input
                  type="range"
                  min="10"
                  max="280"
                  value={replyStyle.maxLength}
                  onChange={(e) => setReplyStyle({ ...replyStyle, maxLength: parseInt(e.target.value) })}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #6366f1 0%, #8b5cf6 ${((replyStyle.maxLength - 10) / 270) * 100}%, #3a3a5c ${((replyStyle.maxLength - 10) / 270) * 100}%, #3a3a5c 100%)`,
                  }}
                />
              </div>
            </div>
          </div>
        </Section>
      </div>

      {/* Footer */}
      <div className="px-5 py-4" style={{ borderTop: '1px solid #2a2a4a', backgroundColor: '#15152a' }}>
        <div className="flex items-center justify-center gap-2 text-xs" style={{ color: '#9ca3af' }}>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Click the chat icon on any tweet to generate replies</span>
        </div>
      </div>
    </div>
  )
}
