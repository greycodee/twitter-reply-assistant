import { useEffect, useState, useCallback } from "react"
import {
  DEFAULT_USER_PROFILE,
  DEFAULT_REPLY_STYLE,
  DEFAULT_API_CONFIG,
  type UserProfile,
  type ReplyStyle,
  type APIConfig
} from "~types"

// Generic storage hook
function useStorageValue<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(defaultValue)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load initial value from storage
    chrome.storage.sync.get(key, (result) => {
      if (result[key] !== undefined) {
        setValue(result[key])
      }
      setIsLoading(false)
    })

    // Listen for changes
    const listener = (changes: { [key: string]: chrome.storage.StorageChange }) => {
      if (changes[key]) {
        setValue(changes[key].newValue)
      }
    }

    chrome.storage.onChanged.addListener(listener)
    return () => chrome.storage.onChanged.removeListener(listener)
  }, [key])

  const setStorageValue = useCallback(
    (newValue: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const nextValue = typeof newValue === "function" ? (newValue as (prev: T) => T)(prev) : newValue
        chrome.storage.sync.set({ [key]: nextValue })
        return nextValue
      })
    },
    [key]
  )

  return [value, setStorageValue, isLoading] as const
}

// Specific hooks for each storage type
export function useUserProfile() {
  return useStorageValue<UserProfile>("userProfile", DEFAULT_USER_PROFILE)
}

export function useReplyStyle() {
  return useStorageValue<ReplyStyle>("replyStyle", DEFAULT_REPLY_STYLE)
}

export function useApiConfig() {
  return useStorageValue<APIConfig>("apiConfig", DEFAULT_API_CONFIG)
}

// Hook to get all settings at once
export function useSettings() {
  const [userProfile, setUserProfile, userProfileLoading] = useUserProfile()
  const [replyStyle, setReplyStyle, replyStyleLoading] = useReplyStyle()
  const [apiConfig, setApiConfig, apiConfigLoading] = useApiConfig()

  return {
    userProfile,
    setUserProfile,
    replyStyle,
    setReplyStyle,
    apiConfig,
    setApiConfig,
    isLoading: userProfileLoading || replyStyleLoading || apiConfigLoading
  }
}

// Non-hook version for use in non-React contexts
export async function getStorageValue<T>(key: string, defaultValue: T): Promise<T> {
  return new Promise((resolve) => {
    chrome.storage.sync.get(key, (result) => {
      resolve(result[key] !== undefined ? result[key] : defaultValue)
    })
  })
}

export async function setStorageValue<T>(key: string, value: T): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.sync.set({ [key]: value }, resolve)
  })
}
