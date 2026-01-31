import React from "react"
import type { GeneratedReply } from "~types"

interface ReplyCardProps {
  reply: GeneratedReply
  isSelected: boolean
  onSelect: () => void
  onUse: () => void
}

const toneLabels: Record<string, string> = {
  professional: "Professional",
  casual: "Casual",
  humorous: "Humorous",
  thoughtful: "Thoughtful"
}

export function ReplyCard({ reply, isSelected, onSelect, onUse }: ReplyCardProps) {
  const label = toneLabels[reply.tone] || reply.tone

  return (
    <div
      className="cursor-pointer transition-colors duration-150"
      style={{
        padding: '12px 16px',
        borderBottom: '1px solid var(--x-border, #2f3336)',
        backgroundColor: isSelected ? 'var(--x-hover, rgba(247,249,249,0.03))' : 'transparent',
      }}
      onClick={onSelect}
      onMouseEnter={(e) => {
        if (!isSelected) e.currentTarget.style.backgroundColor = 'var(--x-hover, rgba(247,249,249,0.03))'
      }}
      onMouseLeave={(e) => {
        if (!isSelected) e.currentTarget.style.backgroundColor = 'transparent'
      }}
    >
      {/* Tone label + char count */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{
          fontSize: '13px',
          fontWeight: 700,
          color: 'var(--x-accent, #1d9bf0)',
        }}>
          {label}
        </span>
        <span style={{
          fontSize: '13px',
          color: 'var(--x-secondary, #71767b)',
          fontFeatureSettings: '"tnum"',
        }}>
          {reply.content.length}/280
        </span>
      </div>

      {/* Reply content */}
      <p style={{
        fontSize: '15px',
        lineHeight: '20px',
        color: 'var(--x-text, #e7e9ea)',
        margin: '0 0 12px 0',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
      }}>
        {reply.content}
      </p>

      {/* Use button */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onUse()
        }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 16px',
          height: '32px',
          borderRadius: '9999px',
          fontSize: '14px',
          fontWeight: 700,
          border: 'none',
          cursor: 'pointer',
          transition: 'background-color 0.15s',
          backgroundColor: isSelected ? 'var(--x-accent, #1d9bf0)' : 'transparent',
          color: isSelected ? '#ffffff' : 'var(--x-accent, #1d9bf0)',
          ...(isSelected ? {} : { border: '1px solid var(--x-border, #536471)' }),
        }}
        onMouseEnter={(e) => {
          if (isSelected) {
            e.currentTarget.style.backgroundColor = 'var(--x-accent-hover, #1a8cd8)'
          } else {
            e.currentTarget.style.backgroundColor = 'rgba(29,155,240,0.1)'
          }
        }}
        onMouseLeave={(e) => {
          if (isSelected) {
            e.currentTarget.style.backgroundColor = 'var(--x-accent, #1d9bf0)'
          } else {
            e.currentTarget.style.backgroundColor = 'transparent'
          }
        }}
      >
        {isSelected ? 'Use this reply' : 'Select'}
      </button>
    </div>
  )
}
