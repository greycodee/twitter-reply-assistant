import React, { useState } from "react"
import { useSettings } from "~hooks/useStorage"
import type { TonePreference } from "~types"
import "~styles/globals.css"

const xFont = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'

const TONE_OPTIONS: { value: TonePreference; label: string }[] = [
  { value: "professional", label: "Professional" },
  { value: "casual", label: "Casual" },
  { value: "humorous", label: "Humorous" },
  { value: "thoughtful", label: "Thoughtful" },
]

const MODEL_OPTIONS = [
  { value: "gpt-5.2", label: "GPT-5.2", badge: "Latest" },
  { value: "gpt-5-nano", label: "GPT-5 Nano", badge: "Fast" },
  { value: "gpt-4o-mini", label: "GPT-4o Mini", badge: null },
  { value: "gpt-4o", label: "GPT-4o", badge: null },
]

const LANGUAGE_OPTIONS = [
  { value: "auto", label: "Auto-detect" },
  { value: "English", label: "English" },
  { value: "Chinese", label: "中文" },
  { value: "Japanese", label: "日本語" },
  { value: "Spanish", label: "Español" },
  { value: "French", label: "Français" },
  { value: "German", label: "Deutsch" },
  { value: "Korean", label: "한국어" },
]

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: '13px',
      fontWeight: 700,
      color: '#71767b',
      padding: '12px 16px 8px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    }}>
      {children}
    </div>
  )
}

function SettingRow({ label, children, border = true }: { label?: string; children: React.ReactNode; border?: boolean }) {
  return (
    <div style={{
      padding: '12px 16px',
      borderBottom: border ? '1px solid #2f3336' : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '12px',
    }}>
      {label && (
        <span style={{ fontSize: '15px', color: '#e7e9ea', flexShrink: 0 }}>{label}</span>
      )}
      <div style={{ flex: 1, display: 'flex', justifyContent: label ? 'flex-end' : 'stretch' }}>
        {children}
      </div>
    </div>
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
    isLoading,
  } = useSettings()

  const [showApiKey, setShowApiKey] = useState(false)
  const [interestsInput, setInterestsInput] = useState("")

  if (isLoading) {
    return (
      <div style={{
        width: '380px',
        minHeight: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000',
        fontFamily: xFont,
      }}>
        <div style={{
          width: '24px',
          height: '24px',
          border: '3px solid #2f3336',
          borderTopColor: '#1d9bf0',
          borderRadius: '50%',
          animation: 'spin 0.6s linear infinite',
        }} />
      </div>
    )
  }

  return (
    <div style={{
      width: '380px',
      backgroundColor: '#000',
      fontFamily: xFont,
      color: '#e7e9ea',
    }}>
      {/* Header */}
      <div style={{
        padding: '16px',
        borderBottom: '1px solid #2f3336',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#1d9bf0">
          <path d="M14.187 8.096L15 5.25 15.813 8.096a3.75 3.75 0 002.092 2.091l2.845.813-2.845.813a3.75 3.75 0 00-2.092 2.091L15 16.75l-.813-2.846a3.75 3.75 0 00-2.092-2.091L9.25 11l2.845-.813a3.75 3.75 0 002.092-2.091zM7.5 3l.585 2.34a2.25 2.25 0 001.575 1.575L12 7.5l-2.34.585a2.25 2.25 0 00-1.575 1.575L7.5 12l-.585-2.34a2.25 2.25 0 00-1.575-1.575L3 7.5l2.34-.585a2.25 2.25 0 001.575-1.575L7.5 3z" />
        </svg>
        <div>
          <div style={{ fontSize: '17px', fontWeight: 700 }}>Twitter Reply Assistant</div>
          <div style={{ fontSize: '13px', color: '#71767b' }}>AI-powered replies</div>
        </div>
      </div>

      {/* API Configuration */}
      <SectionLabel>API</SectionLabel>

      {/* API Key */}
      <div style={{ padding: '8px 16px 12px', borderBottom: '1px solid #2f3336' }}>
        <div style={{ position: 'relative' }}>
          <input
            type={showApiKey ? "text" : "password"}
            value={apiConfig.openaiApiKey}
            onChange={(e) => setApiConfig({ ...apiConfig, openaiApiKey: e.target.value })}
            placeholder="sk-..."
            style={{
              width: '100%',
              padding: '10px 40px 10px 12px',
              borderRadius: '4px',
              fontSize: '15px',
              color: '#e7e9ea',
              backgroundColor: '#000',
              border: '1px solid #2f3336',
              outline: 'none',
              fontFamily: xFont,
              boxSizing: 'border-box',
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = '#1d9bf0' }}
            onBlur={(e) => { e.currentTarget.style.borderColor = '#2f3336' }}
          />
          <button
            type="button"
            onClick={() => setShowApiKey(!showApiKey)}
            style={{
              position: 'absolute',
              right: '8px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#71767b',
              display: 'flex',
              padding: '4px',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {showApiKey ? (
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" />
              ) : (
                <>
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </svg>
          </button>
        </div>
        <div style={{ fontSize: '13px', color: '#71767b', marginTop: '8px' }}>
          Get your key from{' '}
          <a
            href="https://platform.openai.com/api-keys"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#1d9bf0', textDecoration: 'none' }}
          >
            platform.openai.com
          </a>
        </div>
      </div>

      {/* Model */}
      <div style={{ padding: '8px 16px 12px', borderBottom: '1px solid #2f3336' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {MODEL_OPTIONS.map((opt) => {
            const active = apiConfig.model === opt.value
            return (
              <button
                key={opt.value}
                onClick={() => setApiConfig({ ...apiConfig, model: opt.value })}
                style={{
                  padding: '8px 12px',
                  borderRadius: '9999px',
                  fontSize: '14px',
                  fontWeight: active ? 700 : 400,
                  border: active ? '2px solid #1d9bf0' : '1px solid #2f3336',
                  cursor: 'pointer',
                  backgroundColor: active ? 'rgba(29,155,240,0.1)' : 'transparent',
                  color: active ? '#1d9bf0' : '#e7e9ea',
                  fontFamily: xFont,
                  transition: 'background-color 0.15s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
              >
                {opt.label}
                {opt.badge && (
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: active ? '#1d9bf0' : '#71767b',
                  }}>
                    {opt.badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Profile */}
      <SectionLabel>Profile</SectionLabel>

      <div style={{ padding: '8px 16px', borderBottom: '1px solid #2f3336' }}>
        <input
          type="text"
          value={userProfile.name}
          onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
          placeholder="Your name (optional)"
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: '4px',
            fontSize: '15px',
            color: '#e7e9ea',
            backgroundColor: '#000',
            border: '1px solid #2f3336',
            outline: 'none',
            fontFamily: xFont,
            marginBottom: '8px',
            boxSizing: 'border-box',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#1d9bf0' }}
          onBlur={(e) => { e.currentTarget.style.borderColor = '#2f3336' }}
        />
        <textarea
          value={userProfile.bio}
          onChange={(e) => setUserProfile({ ...userProfile, bio: e.target.value })}
          placeholder="Brief bio (helps personalize replies)"
          rows={2}
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: '4px',
            fontSize: '15px',
            color: '#e7e9ea',
            backgroundColor: '#000',
            border: '1px solid #2f3336',
            outline: 'none',
            fontFamily: xFont,
            resize: 'none',
            marginBottom: '8px',
            boxSizing: 'border-box',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#1d9bf0' }}
          onBlur={(e) => { e.currentTarget.style.borderColor = '#2f3336' }}
        />
        <input
          type="text"
          value={interestsInput}
          onChange={(e) => setInterestsInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && interestsInput.trim()) {
              e.preventDefault()
              setUserProfile({
                ...userProfile,
                interests: [...userProfile.interests, interestsInput.trim()],
              })
              setInterestsInput("")
            }
          }}
          placeholder="Add interest (press Enter)"
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: '4px',
            fontSize: '15px',
            color: '#e7e9ea',
            backgroundColor: '#000',
            border: '1px solid #2f3336',
            outline: 'none',
            fontFamily: xFont,
            boxSizing: 'border-box',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#1d9bf0' }}
          onBlur={(e) => { e.currentTarget.style.borderColor = '#2f3336' }}
        />
        {userProfile.interests.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
            {userProfile.interests.map((interest, index) => (
              <span
                key={index}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                  fontSize: '13px',
                  fontWeight: 500,
                  backgroundColor: 'rgba(29,155,240,0.1)',
                  color: '#1d9bf0',
                }}
              >
                {interest}
                <button
                  onClick={() =>
                    setUserProfile({
                      ...userProfile,
                      interests: userProfile.interests.filter((_, i) => i !== index),
                    })
                  }
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#1d9bf0',
                    display: 'flex',
                    padding: 0,
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10.59 12L4.54 5.96l1.42-1.42L12 10.59l6.04-6.05 1.42 1.42L13.41 12l6.05 6.04-1.42 1.42L12 13.41l-6.04 6.05-1.42-1.42L10.59 12z" />
                  </svg>
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Tone */}
      <SectionLabel>Default Tone</SectionLabel>

      <div style={{ padding: '8px 16px', borderBottom: '1px solid #2f3336' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {TONE_OPTIONS.map((opt) => {
            const active = userProfile.tonePreference === opt.value
            return (
              <button
                key={opt.value}
                onClick={() => setUserProfile({ ...userProfile, tonePreference: opt.value })}
                style={{
                  padding: '8px 12px',
                  borderRadius: '9999px',
                  fontSize: '14px',
                  fontWeight: active ? 700 : 400,
                  border: active ? '2px solid #1d9bf0' : '1px solid #2f3336',
                  cursor: 'pointer',
                  backgroundColor: active ? 'rgba(29,155,240,0.1)' : 'transparent',
                  color: active ? '#1d9bf0' : '#e7e9ea',
                  fontFamily: xFont,
                  transition: 'background-color 0.15s',
                }}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Settings */}
      <SectionLabel>Settings</SectionLabel>

      {/* Language */}
      <SettingRow label="Language">
        <select
          value={replyStyle.language}
          onChange={(e) => setReplyStyle({ ...replyStyle, language: e.target.value })}
          style={{
            padding: '6px 8px',
            borderRadius: '4px',
            fontSize: '14px',
            color: '#e7e9ea',
            backgroundColor: '#000',
            border: '1px solid #2f3336',
            outline: 'none',
            fontFamily: xFont,
            cursor: 'pointer',
          }}
        >
          {LANGUAGE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} style={{ backgroundColor: '#000' }}>
              {opt.label}
            </option>
          ))}
        </select>
      </SettingRow>

      {/* Emoji toggle */}
      <SettingRow label="Include emojis">
        <button
          onClick={() => setReplyStyle({ ...replyStyle, includeEmoji: !replyStyle.includeEmoji })}
          style={{
            position: 'relative',
            width: '44px',
            height: '24px',
            borderRadius: '9999px',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: replyStyle.includeEmoji ? '#1d9bf0' : '#71767b',
            transition: 'background-color 0.15s',
            padding: 0,
          }}
        >
          <span style={{
            position: 'absolute',
            top: '2px',
            left: replyStyle.includeEmoji ? '22px' : '2px',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            backgroundColor: '#fff',
            transition: 'left 0.15s',
          }} />
        </button>
      </SettingRow>

      {/* Max length */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #2f3336' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '15px', color: '#e7e9ea' }}>Max length</span>
          <span style={{ fontSize: '14px', color: '#71767b', fontFeatureSettings: '"tnum"' }}>
            {replyStyle.maxLength}/280
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="280"
          value={replyStyle.maxLength}
          onChange={(e) => setReplyStyle({ ...replyStyle, maxLength: parseInt(e.target.value) })}
          style={{
            width: '100%',
            height: '4px',
            background: `linear-gradient(to right, #1d9bf0 0%, #1d9bf0 ${((replyStyle.maxLength - 10) / 270) * 100}%, #2f3336 ${((replyStyle.maxLength - 10) / 270) * 100}%, #2f3336 100%)`,
          }}
        />
      </div>

      {/* Footer */}
      <div style={{
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="#71767b">
          <path d="M13.5 8.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5S11.17 7 12 7s1.5.67 1.5 1.5zM13 17v-5h-2v5h2zm-1 5.25c5.66 0 10.25-4.59 10.25-10.25S17.66 1.75 12 1.75 1.75 6.34 1.75 12 6.34 22.25 12 22.25zM20.25 12c0 4.56-3.69 8.25-8.25 8.25S3.75 16.56 3.75 12 7.44 3.75 12 3.75s8.25 3.69 8.25 8.25z" />
        </svg>
        <span style={{ fontSize: '13px', color: '#71767b' }}>
          Use AI Reply button in the reply dialog
        </span>
      </div>
    </div>
  )
}
