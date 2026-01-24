import React, { useEffect } from "react"
import { useReplyPanelStore } from "~store"
import { useSettings } from "~hooks/useStorage"
import { openaiService } from "~services/openai"
import { fillReplyBox, openReplyComposer } from "~services/twitter"
import { ReplyCard } from "./ReplyCard"
import type { TweetData } from "~types"

interface ReplyPanelProps {
  tweet: TweetData
  tweetElement: Element
  onClose: () => void
}

export function ReplyPanel({ tweet, tweetElement, onClose }: ReplyPanelProps) {
  const {
    replies,
    setReplies,
    isLoading,
    setIsLoading,
    error,
    setError,
    selectedReplyId,
    setSelectedReplyId
  } = useReplyPanelStore()

  const { userProfile, replyStyle, apiConfig, isLoading: settingsLoading } = useSettings()

  // Generate replies when panel opens
  useEffect(() => {
    if (!settingsLoading && apiConfig.openaiApiKey) {
      generateReplies()
    }
  }, [settingsLoading])

  const generateReplies = async () => {
    if (!apiConfig.openaiApiKey) {
      setError("Please configure your OpenAI API key in the extension settings.")
      return
    }

    setIsLoading(true)
    setError(null)
    setReplies([])

    try {
      openaiService.initialize(apiConfig.openaiApiKey)
      const generatedReplies = await openaiService.generateReplies(
        tweet,
        userProfile,
        replyStyle,
        apiConfig.model
      )
      setReplies(generatedReplies)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate replies")
    } finally {
      setIsLoading(false)
    }
  }

  const handleUseReply = async (content: string) => {
    // Open the reply composer
    await openReplyComposer(tweetElement)

    // Wait a bit for the composer to fully open
    await new Promise(resolve => setTimeout(resolve, 300))

    // Fill in the reply
    const success = await fillReplyBox(content)

    if (success) {
      onClose()
    } else {
      setError("Failed to fill reply box. Please try again.")
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-2xl border border-gray-200 w-[360px] max-h-[500px] overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-blue-600">
        <div className="flex items-center gap-2">
          <span className="text-white text-lg">✨</span>
          <h3 className="text-white font-semibold">AI Reply Assistant</h3>
        </div>
        <button
          onClick={onClose}
          className="text-white/80 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Tweet preview */}
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
        <p className="text-xs text-gray-500 mb-1">Replying to @{tweet.authorHandle}</p>
        <p className="text-sm text-gray-700 line-clamp-2">{tweet.content}</p>
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Loading state */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mb-3"></div>
            <p className="text-sm text-gray-500">Generating replies...</p>
          </div>
        )}

        {/* Error state */}
        {error && !isLoading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-600 mb-3">{error}</p>
            {!apiConfig.openaiApiKey ? (
              <p className="text-xs text-red-500">
                Click the extension icon to configure your API key.
              </p>
            ) : (
              <button
                onClick={generateReplies}
                className="text-sm text-red-600 font-medium hover:text-red-700"
              >
                Try Again
              </button>
            )}
          </div>
        )}

        {/* Replies list */}
        {!isLoading && !error && replies.length > 0 && (
          <div className="space-y-3">
            {replies.map((reply) => (
              <ReplyCard
                key={reply.id}
                reply={reply}
                isSelected={selectedReplyId === reply.id}
                onSelect={() => setSelectedReplyId(reply.id)}
                onUse={() => handleUseReply(reply.content)}
              />
            ))}
          </div>
        )}

        {/* No API key state */}
        {!isLoading && !error && !apiConfig.openaiApiKey && replies.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm mb-2">No API key configured</p>
            <p className="text-gray-400 text-xs">
              Click the extension icon to add your OpenAI API key.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
        <button
          onClick={generateReplies}
          disabled={isLoading || !apiConfig.openaiApiKey}
          className="w-full py-2 px-4 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          🔄 Regenerate
        </button>
      </div>
    </div>
  )
}
