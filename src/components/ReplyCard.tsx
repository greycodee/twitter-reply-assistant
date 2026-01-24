import React from "react"
import type { GeneratedReply } from "~types"

interface ReplyCardProps {
  reply: GeneratedReply
  isSelected: boolean
  onSelect: () => void
  onUse: () => void
}

const toneConfig: Record<string, { icon: React.ReactNode; label: string; color: string; bgColor: string }> = {
  professional: {
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Professional",
    color: "text-cyan-400",
    bgColor: "bg-cyan-400/10"
  },
  casual: {
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Casual",
    color: "text-lime-400",
    bgColor: "bg-lime-400/10"
  },
  humorous: {
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Humorous",
    color: "text-pink-400",
    bgColor: "bg-pink-400/10"
  },
  thoughtful: {
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    label: "Thoughtful",
    color: "text-violet-400",
    bgColor: "bg-violet-400/10"
  }
}

export function ReplyCard({ reply, isSelected, onSelect, onUse }: ReplyCardProps) {
  const config = toneConfig[reply.tone] || {
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    label: reply.tone,
    color: "text-gray-300",
    bgColor: "bg-gray-600/20"
  }

  return (
    <div
      className={`
        relative rounded-xl cursor-pointer transition-all duration-200 overflow-hidden group
        ${isSelected
          ? "ring-2 ring-indigo-500/50"
          : "border border-gray-600 hover:border-indigo-500/40"
        }
      `}
      style={{
        backgroundColor: isSelected ? '#2d2d4a' : '#232340'
      }}
      onClick={onSelect}
    >
      {/* Selected glow effect */}
      {isSelected && (
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent pointer-events-none" />
      )}

      <div className="relative p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          {/* Tone badge */}
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${config.color} ${config.bgColor}`}>
            {config.icon}
            {config.label}
          </span>

          {/* Character count */}
          <span className="text-xs font-mono text-gray-400">
            {reply.content.length}
            <span className="text-gray-500">/280</span>
          </span>
        </div>

        {/* Reply content */}
        <p className="text-sm text-white font-body leading-relaxed mb-4">
          {reply.content}
        </p>

        {/* Action button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onUse()
          }}
          className={`
            w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200
            flex items-center justify-center gap-2
            ${isSelected
              ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white hover:from-indigo-600 hover:to-violet-600"
              : "text-gray-200 hover:text-white"
            }
          `}
          style={isSelected
            ? { boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)' }
            : { backgroundColor: '#3a3a5c' }
          }
        >
          {isSelected && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
          <span>{isSelected ? "Use This Reply" : "Select"}</span>
        </button>
      </div>

      {/* Selection indicator */}
      {isSelected && (
        <div className="absolute top-3 right-3">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      )}
    </div>
  )
}
