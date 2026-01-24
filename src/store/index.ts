import { create } from "zustand"
import type { TweetData, GeneratedReply } from "~types"

interface ReplyPanelState {
  // Current tweet being replied to
  currentTweet: TweetData | null
  setCurrentTweet: (tweet: TweetData | null) => void

  // Generated replies
  replies: GeneratedReply[]
  setReplies: (replies: GeneratedReply[]) => void

  // Loading state
  isLoading: boolean
  setIsLoading: (loading: boolean) => void

  // Error state
  error: string | null
  setError: (error: string | null) => void

  // Panel visibility
  isPanelOpen: boolean
  setIsPanelOpen: (open: boolean) => void

  // Selected reply
  selectedReplyId: string | null
  setSelectedReplyId: (id: string | null) => void

  // Reset state
  reset: () => void
}

export const useReplyPanelStore = create<ReplyPanelState>((set) => ({
  currentTweet: null,
  setCurrentTweet: (tweet) => set({ currentTweet: tweet }),

  replies: [],
  setReplies: (replies) => set({ replies }),

  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading }),

  error: null,
  setError: (error) => set({ error }),

  isPanelOpen: false,
  setIsPanelOpen: (isPanelOpen) => set({ isPanelOpen }),

  selectedReplyId: null,
  setSelectedReplyId: (selectedReplyId) => set({ selectedReplyId }),

  reset: () =>
    set({
      currentTweet: null,
      replies: [],
      isLoading: false,
      error: null,
      isPanelOpen: false,
      selectedReplyId: null
    })
}))
