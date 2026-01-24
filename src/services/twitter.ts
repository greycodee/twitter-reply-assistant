import type { TweetData } from "~types"

// Extract tweet data from a tweet element
export function extractTweetData(tweetElement: Element): TweetData | null {
  try {
    // Find the tweet article
    const article = tweetElement.closest('article[data-testid="tweet"]') || tweetElement

    // Extract author info
    const authorLink = article.querySelector('a[role="link"][href^="/"]')
    const authorHandle = authorLink?.getAttribute("href")?.slice(1) || ""

    const authorNameEl = article.querySelector('[data-testid="User-Name"]')
    const authorName = authorNameEl?.querySelector("span")?.textContent || ""

    // Extract tweet content
    const tweetTextEl = article.querySelector('[data-testid="tweetText"]')
    const content = tweetTextEl?.textContent || ""

    // Extract links from the tweet
    const links: string[] = []
    if (tweetTextEl) {
      const linkElements = tweetTextEl.querySelectorAll('a[href]')
      linkElements.forEach((link) => {
        const href = link.getAttribute("href")
        // Filter out internal Twitter links (hashtags, mentions, etc.)
        if (href && !href.startsWith("/") && !href.includes("twitter.com") && !href.includes("x.com")) {
          links.push(href)
        }
      })
    }

    // Try to extract tweet ID from the status link
    const statusLink = article.querySelector('a[href*="/status/"]')
    const statusHref = statusLink?.getAttribute("href") || ""
    const idMatch = statusHref.match(/\/status\/(\d+)/)
    const id = idMatch?.[1] || `tweet-${Date.now()}`

    // Extract timestamp if available
    const timeEl = article.querySelector("time")
    const timestamp = timeEl?.getAttribute("datetime") || undefined

    if (!content) {
      return null
    }

    return {
      id,
      authorName,
      authorHandle,
      content,
      links: links.length > 0 ? links : undefined,
      timestamp
    }
  } catch (error) {
    console.error("Error extracting tweet data:", error)
    return null
  }
}

// Find the reply input box for a tweet
export function findReplyBox(tweetElement: Element): HTMLElement | null {
  // First, try to find if reply composer is already open
  const replyComposer = document.querySelector('[data-testid="tweetTextarea_0"]')
  if (replyComposer) {
    return replyComposer as HTMLElement
  }

  // If not, we need to click the reply button first
  const article = tweetElement.closest('article[data-testid="tweet"]') || tweetElement
  const replyButton = article.querySelector('[data-testid="reply"]')

  if (replyButton) {
    return replyButton as HTMLElement
  }

  return null
}

// Fill the reply box with content
export async function fillReplyBox(content: string): Promise<boolean> {
  try {
    // Find the reply textarea
    const textarea = document.querySelector('[data-testid="tweetTextarea_0"]') as HTMLElement

    if (!textarea) {
      console.error("Reply textarea not found")
      return false
    }

    // Focus and clear the textarea
    textarea.focus()

    // Use execCommand for inserting text (works with contenteditable)
    const editableDiv = textarea.querySelector('[contenteditable="true"]') || textarea

    if (editableDiv instanceof HTMLElement) {
      editableDiv.focus()

      // Select all existing content
      document.execCommand("selectAll", false)

      // Insert new content
      document.execCommand("insertText", false, content)

      // Trigger input event for React to pick up the change
      const inputEvent = new InputEvent("input", {
        bubbles: true,
        cancelable: true,
        data: content
      })
      editableDiv.dispatchEvent(inputEvent)

      return true
    }

    return false
  } catch (error) {
    console.error("Error filling reply box:", error)
    return false
  }
}

// Click the reply button to open the composer
export async function openReplyComposer(tweetElement: Element): Promise<boolean> {
  const article = tweetElement.closest('article[data-testid="tweet"]') || tweetElement
  const replyButton = article.querySelector('[data-testid="reply"]') as HTMLElement

  if (replyButton) {
    replyButton.click()

    // Wait for the composer to appear
    await new Promise(resolve => setTimeout(resolve, 500))
    return true
  }

  return false
}
