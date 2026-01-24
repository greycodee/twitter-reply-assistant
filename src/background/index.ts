// Background service worker for Twitter Reply Assistant
// This file is kept minimal for MVP - mainly for future message handling

chrome.runtime.onInstalled.addListener(() => {
  console.log("Twitter Reply Assistant installed")
})

// Handle messages from content script if needed
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GET_SETTINGS") {
    chrome.storage.sync.get(null, (result) => {
      sendResponse(result)
    })
    return true // Keep channel open for async response
  }
})

export {}
