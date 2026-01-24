import React from "react"
import type { GeneratedReply } from "~types"

interface ReplyCardProps {
  reply: GeneratedReply
  isSelected: boolean
  onSelect: () => void
  onUse: () => void
}

const toneEmoji: Record<string, string> = {
  professional: "💼",
  casual: "😊",
  humorous: "😄",
  thoughtful: "🤔"
}

const toneLabel: Record<string, string> = {
  professional: "Professional",
  casual: "Casual",
  humorous: "Humorous",
  thoughtful: "Thoughtful"
}

export function ReplyCard({ reply, isSelected, onSelect, onUse }: ReplyCardProps) {
  return (
    <div
      className={`
        p-3 rounded-lg border-2 cursor-pointer transition-all duration-200
        ${isSelected
          ? "border-blue-500 bg-blue-50"
          : "border-gray-200 bg-white hover:border-gray-300"
        }
      `}
      onClick={onSelect}
    >
      {/* Tone badge */}
      <div className="flex items-center justify-between mb-2">
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
          {toneEmoji[reply.tone] || "💬"} {toneLabel[reply.tone] || reply.tone}
        </span>
        <span className="text-xs text-gray-400">
          {reply.content.length} chars
        </span>
      </div>

      {/* Reply content */}
      <p className="text-sm text-gray-800 leading-relaxed mb-3">
        {reply.content}
      </p>

      {/* Use button */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onUse()
        }}
        className="w-full py-2 px-4 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors"
      >
        Use This Reply
      </button>
    </div>
  )
}
