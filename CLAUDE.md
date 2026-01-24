# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Twitter Reply Assistant is a Chrome browser extension (Manifest v3) that uses OpenAI GPT models to generate natural, human-like replies to tweets. Privacy-first design: all data stored locally via Chrome Storage Sync API, no backend server.

## Commands

```bash
pnpm dev       # Start development server with hot reload
pnpm build     # Build production extension bundle
pnpm package   # Package for Chrome Web Store distribution
```

## Architecture

### Extension Layers

```
src/
├── background/index.ts     # Service Worker (minimal, handles message passing)
├── contents/twitter.tsx    # Content Script (injects UI into Twitter/X pages)
├── popup/index.tsx         # Extension popup (settings UI)
├── services/
│   ├── openai.ts           # OpenAI API client wrapper
│   └── twitter.ts          # Tweet DOM extraction utilities
├── components/             # React components (ReplyPanel, ReplyCard)
├── hooks/useStorage.ts     # Chrome Storage abstraction
├── store/index.ts          # Zustand state for reply panel UI
├── utils/prompt.ts         # LLM prompt building logic
└── types/index.ts          # TypeScript interfaces
```

### Data Flow

1. Content script detects tweets via `querySelectorAll('article[data-testid="tweet"]')`
2. Injects "✨ AI Reply" button into tweet action bars
3. MutationObserver re-injects buttons when infinite scroll loads new tweets
4. Button click opens ReplyPanel modal
5. OpenAI API called with tweet content + user profile + style preferences
6. Returns 3 JSON-formatted replies with different tones
7. Selected reply injected into Twitter's contenteditable reply composer

### State Management

- **Zustand store** (`src/store/index.ts`): Local UI state (panel open/closed, loading, replies, errors)
- **Chrome Storage Sync** (`src/hooks/useStorage.ts`): Persisted settings (user profile, reply style, API config)

### Key Types

```typescript
UserProfile { name, bio, interests[], tonePreference }
ReplyStyle { maxLength, includeEmoji, language }
APIConfig { openaiApiKey, model }
TweetData { id, authorName, authorHandle, content, links?, timestamp? }
GeneratedReply { id, content, tone }
```

## Tech Stack

- **Framework**: Plasmo 0.90.5 (browser extension framework)
- **UI**: React 18 + TypeScript 5.3
- **State**: Zustand 4.5
- **Styling**: Tailwind CSS 3.4
- **LLM**: OpenAI SDK 4.20 (GPT-5.2, GPT-5 Nano, GPT-4o, GPT-4o-mini)

## Path Aliases

`~/*` maps to `./src/*` (configured in tsconfig.json)

## Prompt Engineering Notes

The prompt in `src/utils/prompt.ts` has specific constraints to avoid AI-sounding replies:
- Prohibits generic phrases ("Great point!", "So true!", "Absolutely!")
- Limits emojis (0-1 max)
- Requires authentic, casual phone-typing style
- Each of 3 replies takes a different angle (agree, question, share experience)
- Temperature: 0.8, output format: JSON array
