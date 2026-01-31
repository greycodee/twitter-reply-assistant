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
  inline?: boolean
  onUseReply?: (content: string) => Promise<void>
}

// App logo component matching assets/icon.png
function AppLogo({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="panelLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="96" fill="url(#panelLogoGradient)" />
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

// Cosmic loading spinner
function CosmicSpinner() {
  return (
    <div className="relative w-12 h-12">
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border-2 border-indigo-600/30" />
      {/* Spinning gradient ring */}
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-500 border-r-violet-500 animate-spin" />
      {/* Inner glow */}
      <div className="absolute inset-2 rounded-full bg-gradient-to-br from-indigo-500/20 to-violet-500/20 animate-pulse" />
      {/* Center dot */}
      <div className="absolute inset-[18px] rounded-full bg-indigo-500" style={{ boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)' }} />
    </div>
  )
}

export function ReplyPanel({ tweet, tweetElement, onClose, inline, onUseReply }: ReplyPanelProps) {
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
    if (onUseReply) {
      await onUseReply(content)
      return
    }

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
    <div className={`rounded-2xl overflow-hidden flex flex-col animate-scale-in ${inline ? 'w-full max-h-[400px]' : 'w-[380px] max-h-[520px]'}`}
      style={{
        backgroundColor: '#1a1a2e',
        boxShadow: inline ? '0 0 0 1px rgba(255, 255, 255, 0.1)' : '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1)'
      }}>
      {/* Header */}
      <div className="relative px-5 py-4 border-b border-white/10" style={{ backgroundColor: '#252542' }}>
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 via-violet-500/10 to-transparent" />

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* App logo */}
            <div className="relative">
              <AppLogo className="w-9 h-9 rounded-xl shadow-glow" />
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-blue-400 to-violet-500 opacity-30 blur-md animate-pulse" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-white tracking-tight">AI Reply</h3>
              <p className="text-xs text-gray-400 font-body">Generate authentic responses</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors group"
          >
            <svg className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Tweet preview */}
      <div className="px-5 py-3 border-b border-white/10" style={{ backgroundColor: '#15152a' }}>
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-white">
              {tweet.authorHandle.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-300 mb-0.5">
              Replying to <span className="text-cyan-400">@{tweet.authorHandle}</span>
            </p>
            <p className="text-sm text-gray-200 font-body line-clamp-2 leading-relaxed">{tweet.content}</p>
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar" style={{ backgroundColor: '#1a1a2e' }}>
        {/* Loading state */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-10">
            <CosmicSpinner />
            <p className="mt-4 text-sm text-white font-body">Crafting replies...</p>
            <div className="mt-2 w-32 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: '#3a3a5c' }}>
              <div
                className="h-full rounded-full animate-pulse"
                style={{
                  background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #6366f1)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 1.5s ease-in-out infinite'
                }}
              />
            </div>
          </div>
        )}

        {/* Error state */}
        {error && !isLoading && (
          <div className="relative rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent" />
            <div className="relative p-4 border border-red-500/20 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-red-300 font-medium mb-1">Something went wrong</p>
                  <p className="text-xs text-red-200 mb-3">{error}</p>
                  {!apiConfig.openaiApiKey ? (
                    <p className="text-xs text-gray-400">
                      Click the extension icon to configure your API key.
                    </p>
                  ) : (
                    <button
                      onClick={generateReplies}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-300 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      Try Again
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Replies list */}
        {!isLoading && !error && replies.length > 0 && (
          <div className="space-y-3">
            {replies.map((reply, index) => (
              <div
                key={reply.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ReplyCard
                  reply={reply}
                  isSelected={selectedReplyId === reply.id}
                  onSelect={() => setSelectedReplyId(reply.id)}
                  onUse={() => handleUseReply(reply.content)}
                />
              </div>
            ))}
          </div>
        )}

        {/* No API key state */}
        {!isLoading && !error && !apiConfig.openaiApiKey && replies.length === 0 && (
          <div className="text-center py-10">
            <div className="w-14 h-14 rounded-2xl bg-gray-800/50 flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <p className="text-white text-sm font-medium mb-1">API Key Required</p>
            <p className="text-gray-400 text-xs">
              Click the extension icon to add your OpenAI API key
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-white/10" style={{ backgroundColor: '#15152a' }}>
        <button
          onClick={generateReplies}
          disabled={isLoading || !apiConfig.openaiApiKey}
          className="w-full py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 group
            bg-gray-800 hover:bg-gray-700 text-white
            disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-gray-800"
        >
          <svg
            className={`w-4 h-4 text-gray-400 group-hover:text-white transition-colors ${isLoading ? 'animate-spin' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>Regenerate Replies</span>
        </button>
      </div>
    </div>
  )
}
