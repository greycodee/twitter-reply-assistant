# Twitter Reply Assistant

> **This project was created entirely through vibecoding** - built in collaboration with AI, embracing the flow of human-AI pair programming.

A Chrome browser extension that uses OpenAI GPT models to generate natural, human-like replies to tweets. Privacy-first design with all data stored locally.

## Features

- One-click AI reply generation for any tweet
- 3 reply options with different tones (agree, question, share experience)
- Customizable user profile and reply style
- Supports GPT-5.2, GPT-5 Nano, GPT-4o, GPT-4o-mini
- No backend server - your API key stays local
- Seamless integration with Twitter/X UI

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/yourusername/twitter-reply-assistant.git
cd twitter-reply-assistant

# Install dependencies
pnpm install

# Build the extension
pnpm build
```

Then load the `build/chrome-mv3-prod` directory as an unpacked extension in Chrome.

### Development

```bash
pnpm dev       # Start development server with hot reload
pnpm build     # Build production extension bundle
pnpm package   # Package for Chrome Web Store distribution
```

## Configuration

1. Click the extension icon to open settings
2. Enter your OpenAI API key
3. (Optional) Set your profile info for personalized replies
4. (Optional) Adjust reply style preferences

## Usage

1. Navigate to Twitter/X
2. Find a tweet you want to reply to
3. Click the "AI Reply" button in the tweet's action bar
4. Choose from 3 generated replies
5. Click to insert into the reply composer

## Tech Stack

- **Framework**: Plasmo (Manifest V3)
- **UI**: React 18 + TypeScript
- **State**: Zustand
- **Styling**: Tailwind CSS
- **LLM**: OpenAI SDK

## Architecture

```
src/
├── background/       # Service Worker
├── contents/         # Content Script (Twitter integration)
├── popup/            # Settings UI
├── services/         # OpenAI & Twitter utilities
├── components/       # React components
├── hooks/            # Chrome Storage hooks
├── store/            # Zustand state
├── utils/            # Prompt engineering
└── types/            # TypeScript interfaces
```

## Privacy

- All settings stored locally via Chrome Storage Sync
- API key never leaves your browser (direct OpenAI calls)
- No analytics, no tracking, no backend

## License

MIT
