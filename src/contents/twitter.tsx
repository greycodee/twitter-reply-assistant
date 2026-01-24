import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo"
import React, { useState, useEffect, useCallback } from "react"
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

// AI Reply Button component with cosmic noir styling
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
      {/* Glow effect on hover */}
      <span
        className="absolute inset-0 rounded-full transition-opacity duration-300 pointer-events-none"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: '0 0 12px rgba(99, 102, 241, 0.3)'
        }}
      />

      {/* Chat bubble icon */}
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

// Panel container component with animation
function PanelContainer({ tweet, tweetElement, onClose }: {
  tweet: TweetData
  tweetElement: Element
  onClose: () => void
}) {
  return (
    <div
      className="fixed z-[9999] top-1/2 left-1/2 animate-slide-up"
      style={{ transform: 'translate(-50%, -50%)' }}
      onClick={(e) => e.stopPropagation()}
    >
      <ReplyPanel tweet={tweet} tweetElement={tweetElement} onClose={onClose} />
    </div>
  )
}

// Backdrop component with blur effect
function Backdrop({ onClick }: { onClick: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[9998] animate-fade-in"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)'
      }}
      onClick={onClick}
    />
  )
}

// Main content script logic
function injectAIReplyButtons() {
  // Find all tweets that don't have our button yet
  const tweets = document.querySelectorAll('article[data-testid="tweet"]')

  tweets.forEach((tweet) => {
    // Check if button already exists
    if (tweet.querySelector('[data-ai-reply-btn]')) {
      return
    }

    // Find the action bar (like, retweet, reply buttons container)
    const actionBar = tweet.querySelector('[role="group"]')
    if (!actionBar) return

    // Create a container for our button
    const buttonContainer = document.createElement("div")
    buttonContainer.setAttribute("data-ai-reply-btn", "true")
    buttonContainer.className = "ai-reply-btn-container"

    // Insert at the end of the action bar
    actionBar.appendChild(buttonContainer)

    // Render the button
    const root = createRoot(buttonContainer)

    const handleClick = () => {
      const tweetData = extractTweetData(tweet)
      if (tweetData) {
        showReplyPanel(tweetData, tweet)
      }
    }

    root.render(<AIReplyButton onClick={handleClick} />)
  })
}

// Show the reply panel
function showReplyPanel(tweet: TweetData, tweetElement: Element) {
  // Remove any existing panel
  const existingPanel = document.querySelector("#ai-reply-panel-root")
  if (existingPanel) {
    existingPanel.remove()
  }

  // Create panel container
  const panelRoot = document.createElement("div")
  panelRoot.id = "ai-reply-panel-root"
  document.body.appendChild(panelRoot)

  const root = createRoot(panelRoot)

  const handleClose = () => {
    root.unmount()
    panelRoot.remove()
  }

  root.render(
    <>
      <Backdrop onClick={handleClose} />
      <PanelContainer tweet={tweet} tweetElement={tweetElement} onClose={handleClose} />
    </>
  )
}

// Initialize the content script
function init() {
  // Initial injection
  injectAIReplyButtons()

  // Watch for new tweets being loaded
  const observer = new MutationObserver((mutations) => {
    let shouldInject = false

    for (const mutation of mutations) {
      if (mutation.addedNodes.length > 0) {
        shouldInject = true
        break
      }
    }

    if (shouldInject) {
      // Debounce the injection
      setTimeout(injectAIReplyButtons, 100)
    }
  })

  observer.observe(document.body, {
    childList: true,
    subtree: true
  })
}

// Wait for the page to be ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init)
} else {
  init()
}

// Plasmo requires a default export for content scripts
export default function TwitterContent() {
  return null
}
