import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo"
import React, { useState } from "react"
import { createRoot } from "react-dom/client"
import { extractTweetData } from "~services/twitter"
import { ReplyPanel } from "~components/ReplyPanel"
import type { TweetData } from "~types"
import cssText from "data-text:~styles/globals.css"

export const config: PlasmoCSConfig = {
  matches: ["https://twitter.com/*", "https://x.com/*"],
  all_frames: true
}

export const getStyle: PlasmoGetStyle = () => {
  const style = document.createElement("style")
  style.textContent = cssText
  return style
}

// AI Reply Button component (compact, for toolbar)
function AIReplyButton({ onClick }: { onClick: () => void }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onClick()
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-300 group"
      style={{
        color: isHovered ? '#a78bfa' : '#6366f1',
        backgroundColor: isHovered ? 'rgba(99, 102, 241, 0.15)' : 'transparent'
      }}
      title="Generate AI Reply"
    >
      <span
        className="absolute inset-0 rounded-full transition-opacity duration-300 pointer-events-none"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: '0 0 12px rgba(99, 102, 241, 0.3)'
        }}
      />
      <svg
        className="w-4 h-4 relative transition-transform duration-300"
        style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        <circle cx="12" cy="12" r="0.5" fill="currentColor" />
        <circle cx="8" cy="12" r="0.5" fill="currentColor" />
        <circle cx="16" cy="12" r="0.5" fill="currentColor" />
      </svg>
      <span className="relative font-medium">AI Reply</span>
    </button>
  )
}

// Inline wrapper that manages expand/collapse of ReplyPanel inside the dialog
function InlineReplyPanel({ tweet, tweetElement }: { tweet: TweetData; tweetElement: Element }) {
  const [expanded, setExpanded] = useState(false)

  const handleClose = () => setExpanded(false)

  const handleUseReply = async (content: string) => {
    // Fill the composer that's already open in the dialog
    const { fillReplyBox } = await import("~services/twitter")
    const success = await fillReplyBox(content)
    if (success) {
      setExpanded(false)
    }
  }

  return (
    <div>
      {!expanded && (
        <AIReplyButton onClick={() => setExpanded(true)} />
      )}
      {expanded && (
        <div style={{ marginTop: '8px', marginBottom: '8px' }}>
          <ReplyPanel
            tweet={tweet}
            tweetElement={tweetElement}
            onClose={handleClose}
            inline
            onUseReply={handleUseReply}
          />
        </div>
      )}
    </div>
  )
}

// Extract tweet data from a dialog (handles both reply and quote dialogs)
function extractTweetFromDialog(dialog: Element): { tweetData: TweetData; element: Element } | null {
  // Case 1: Reply dialog with article[data-testid="tweet"]
  const article = dialog.querySelector('article[data-testid="tweet"]')
  if (article) {
    const data = extractTweetData(article)
    if (data) return { tweetData: data, element: article }
  }

  // Case 2: Quote dialog — quoted tweet is embedded in [data-testid="attachments"]
  // Also handles reply dialogs where tweet content is outside an article
  const attachments = dialog.querySelector('[data-testid="attachments"]')
  const quotedArea = attachments || dialog

  const userNameEl = quotedArea.querySelector('[data-testid="User-Name"]')
  if (!userNameEl) return null

  try {
    const spans = userNameEl.querySelectorAll('span')
    let authorName = ''
    let authorHandle = ''
    for (const span of spans) {
      const text = span.textContent || ''
      if (text.startsWith('@') && !authorHandle) {
        authorHandle = text.slice(1)
      } else if (text && !authorName && !text.startsWith('@') && text !== '·') {
        authorName = text
      }
    }

    // Extract tweet text from tweetText element within the quoted area
    const tweetTextEl = quotedArea.querySelector('[data-testid="tweetText"]')
    let content = tweetTextEl?.textContent || ''

    // If no tweetText found, try to get text from the status link on the page
    // (the tweet we're quoting may be the current page's tweet)
    if (!content) {
      // Try the page's main tweet (for quote from tweet detail page)
      const pageTweet = document.querySelector(
        '[data-testid="tweet-text-show-more-link"]')?.closest('article') ||
        document.querySelector('article[data-testid="tweet"]')
      if (pageTweet) {
        const pageTextEl = pageTweet.querySelector('[data-testid="tweetText"]')
        content = pageTextEl?.textContent || ''
      }
    }

    if (!content && !authorHandle) return null

    const tweetData: TweetData = {
      id: `quote-${Date.now()}`,
      authorName,
      authorHandle,
      content: content || `(tweet by @${authorHandle})`,
    }
    return { tweetData, element: quotedArea }
  } catch {
    return null
  }
}

// Inject AI Reply button into the reply dialog's toolbar
function injectIntoReplyDialog() {
  const dialog = document.querySelector('div[role="dialog"]')
  if (!dialog) return

  // Already injected
  if (dialog.querySelector('[data-ai-reply-btn]')) return

  // Must have a toolbar (composer dialog)
  const toolbar = dialog.querySelector('[data-testid="toolBar"]')
  if (!toolbar) return

  // Extract tweet data
  const result = extractTweetFromDialog(dialog)
  if (!result) return

  const { tweetData, element } = result

  // Create container placed after the toolbar
  const container = document.createElement("div")
  container.setAttribute("data-ai-reply-btn", "true")
  toolbar.parentElement?.insertBefore(container, toolbar.nextSibling)

  const root = createRoot(container)
  root.render(<InlineReplyPanel tweet={tweetData} tweetElement={element} />)
}

// Initialize
function init() {
  const observer = new MutationObserver((mutations) => {
    let shouldCheck = false
    for (const mutation of mutations) {
      if (mutation.addedNodes.length > 0) {
        shouldCheck = true
        break
      }
    }
    if (shouldCheck) {
      setTimeout(injectIntoReplyDialog, 100)
    }
  })

  observer.observe(document.body, {
    childList: true,
    subtree: true
  })
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init)
} else {
  init()
}

export default function TwitterContent() {
  return null
}
