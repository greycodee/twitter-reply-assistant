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

// AI Reply Button — matches X's native toolbar button style
function AIReplyButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onClick()
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '0 16px',
        height: '36px',
        borderRadius: '9999px',
        border: 'none',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 700,
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        color: '#1d9bf0',
        backgroundColor: 'transparent',
        transition: 'background-color 0.15s',
      }}
      title="Generate AI Reply"
      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(29,155,240,0.1)' }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14.187 8.096L15 5.25 15.813 8.096a3.75 3.75 0 002.092 2.091l2.845.813-2.845.813a3.75 3.75 0 00-2.092 2.091L15 16.75l-.813-2.846a3.75 3.75 0 00-2.092-2.091L9.25 11l2.845-.813a3.75 3.75 0 002.092-2.091zM7.5 3l.585 2.34a2.25 2.25 0 001.575 1.575L12 7.5l-2.34.585a2.25 2.25 0 00-1.575 1.575L7.5 12l-.585-2.34a2.25 2.25 0 00-1.575-1.575L3 7.5l2.34-.585a2.25 2.25 0 001.575-1.575L7.5 3z" />
      </svg>
      <span>AI Reply</span>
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
