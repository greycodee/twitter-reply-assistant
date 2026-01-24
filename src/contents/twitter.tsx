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

// AI Reply Button component
function AIReplyButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onClick()
      }}
      className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
      title="Generate AI Reply"
    >
      <span>✨</span>
      <span>AI Reply</span>
    </button>
  )
}

// Panel container component
function PanelContainer({ tweet, tweetElement, onClose }: {
  tweet: TweetData
  tweetElement: Element
  onClose: () => void
}) {
  return (
    <div
      className="fixed z-[9999] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
      onClick={(e) => e.stopPropagation()}
    >
      <ReplyPanel tweet={tweet} tweetElement={tweetElement} onClose={onClose} />
    </div>
  )
}

// Backdrop component
function Backdrop({ onClick }: { onClick: () => void }) {
  return (
    <div
      className="fixed inset-0 bg-black/30 z-[9998]"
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
