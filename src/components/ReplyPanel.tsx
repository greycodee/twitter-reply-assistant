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

// X-style spinner (matches their loading indicator)
function XSpinner() {
  return (
    <div style={{
      width: '24px',
      height: '24px',
      border: '3px solid var(--x-border, #2f3336)',
      borderTopColor: 'var(--x-accent, #1d9bf0)',
      borderRadius: '50%',
      animation: 'spin 0.6s linear infinite',
    }} />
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

    await openReplyComposer(tweetElement)
    await new Promise(resolve => setTimeout(resolve, 300))
    const success = await fillReplyBox(content)

    if (success) {
      onClose()
    } else {
      setError("Failed to fill reply box. Please try again.")
    }
  }

  const xFont = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'

  return (
    <div
      style={{
        fontFamily: xFont,
        width: inline ? '100%' : '380px',
        maxHeight: inline ? '400px' : '520px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        borderRadius: '16px',
        backgroundColor: 'var(--x-bg, #000000)',
        border: '1px solid var(--x-border, #2f3336)',
        boxShadow: inline ? 'none' : '0 0 15px rgba(255,255,255,0.05), 0 0 3px rgba(255,255,255,0.1)',
      }}
    >
      {/* Header bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        borderBottom: '1px solid var(--x-border, #2f3336)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Sparkle icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--x-accent, #1d9bf0)">
            <path d="M14.187 8.096L15 5.25 15.813 8.096a3.75 3.75 0 002.092 2.091l2.845.813-2.845.813a3.75 3.75 0 00-2.092 2.091L15 16.75l-.813-2.846a3.75 3.75 0 00-2.092-2.091L9.25 11l2.845-.813a3.75 3.75 0 002.092-2.091zM7.5 3l.585 2.34a2.25 2.25 0 001.575 1.575L12 7.5l-2.34.585a2.25 2.25 0 00-1.575 1.575L7.5 12l-.585-2.34a2.25 2.25 0 00-1.575-1.575L3 7.5l2.34-.585a2.25 2.25 0 001.575-1.575L7.5 3z" />
          </svg>
          <span style={{
            fontSize: '15px',
            fontWeight: 700,
            color: 'var(--x-text, #e7e9ea)',
          }}>
            AI Reply
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Regenerate button */}
          <button
            onClick={generateReplies}
            disabled={isLoading || !apiConfig.openaiApiKey}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '34px',
              height: '34px',
              borderRadius: '9999px',
              border: 'none',
              cursor: isLoading || !apiConfig.openaiApiKey ? 'default' : 'pointer',
              backgroundColor: 'transparent',
              color: 'var(--x-accent, #1d9bf0)',
              opacity: isLoading || !apiConfig.openaiApiKey ? 0.5 : 1,
              transition: 'background-color 0.15s',
            }}
            title="Regenerate"
            onMouseEnter={(e) => {
              if (!isLoading && apiConfig.openaiApiKey) {
                e.currentTarget.style.backgroundColor = 'rgba(29,155,240,0.1)'
              }
            }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              style={{ animation: isLoading ? 'spin 0.6s linear infinite' : 'none' }}
            >
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>

          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '34px',
              height: '34px',
              borderRadius: '9999px',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: 'transparent',
              color: 'var(--x-text, #e7e9ea)',
              transition: 'background-color 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--x-hover, rgba(247,249,249,0.03))' }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10.59 12L4.54 5.96l1.42-1.42L12 10.59l6.04-6.05 1.42 1.42L13.41 12l6.05 6.04-1.42 1.42L12 13.41l-6.04 6.05-1.42-1.42L10.59 12z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Tweet context */}
      <div style={{
        padding: '12px 16px',
        borderBottom: '1px solid var(--x-border, #2f3336)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
          <span style={{ fontSize: '13px', color: 'var(--x-secondary, #71767b)' }}>
            Replying to
          </span>
          <span style={{ fontSize: '13px', color: 'var(--x-accent, #1d9bf0)', fontWeight: 500 }}>
            @{tweet.authorHandle}
          </span>
        </div>
        <p style={{
          fontSize: '15px',
          lineHeight: '20px',
          color: 'var(--x-text, #e7e9ea)',
          margin: 0,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {tweet.content}
        </p>
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
      }}>
        {/* Loading */}
        {isLoading && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 16px',
            gap: '12px',
          }}>
            <XSpinner />
            <span style={{ fontSize: '15px', color: 'var(--x-secondary, #71767b)' }}>
              Generating replies...
            </span>
          </div>
        )}

        {/* Error */}
        {error && !isLoading && (
          <div style={{ padding: '16px' }}>
            <div style={{
              padding: '12px 16px',
              borderRadius: '12px',
              border: '1px solid #67070f',
              backgroundColor: 'rgba(244, 33, 46, 0.05)',
            }}>
              <p style={{ fontSize: '15px', color: '#f4212e', margin: '0 0 4px 0', fontWeight: 700 }}>
                Something went wrong
              </p>
              <p style={{ fontSize: '13px', color: 'var(--x-secondary, #71767b)', margin: '0 0 12px 0' }}>
                {error}
              </p>
              {!apiConfig.openaiApiKey ? (
                <p style={{ fontSize: '13px', color: 'var(--x-secondary, #71767b)', margin: 0 }}>
                  Click the extension icon to configure your API key.
                </p>
              ) : (
                <button
                  onClick={generateReplies}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '0 16px',
                    height: '32px',
                    borderRadius: '9999px',
                    fontSize: '14px',
                    fontWeight: 700,
                    border: '1px solid #67070f',
                    cursor: 'pointer',
                    backgroundColor: 'transparent',
                    color: '#f4212e',
                    transition: 'background-color 0.15s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(244, 33, 46, 0.1)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
                >
                  Try again
                </button>
              )}
            </div>
          </div>
        )}

        {/* Replies */}
        {!isLoading && !error && replies.length > 0 && (
          <div>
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

        {/* No API key */}
        {!isLoading && !error && !apiConfig.openaiApiKey && replies.length === 0 && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 16px',
            gap: '8px',
          }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--x-secondary, #71767b)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
            <p style={{ fontSize: '15px', fontWeight: 700, color: 'var(--x-text, #e7e9ea)', margin: 0 }}>
              API key required
            </p>
            <p style={{ fontSize: '13px', color: 'var(--x-secondary, #71767b)', margin: 0 }}>
              Click the extension icon to add your OpenAI API key
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
