# PRD: Twitter Reply Assistant 浏览器插件

## 1. 产品概述

### 1.1 产品名称
**Twitter Reply Assistant** (暂定名)

### 1.2 产品定位
一款浏览器插件，帮助用户基于个人设定的风格和资料，利用 AI 快速生成高质量的 Twitter 回复内容。

### 1.3 目标用户
- Twitter/X 活跃用户，需要频繁互动但希望节省时间
- 内容创作者、KOL，需要维护个人品牌一致性
- 社交媒体运营人员
- 非英语母语用户，需要帮助撰写得体回复

### 1.4 核心价值主张
- **效率提升**: 一键生成多条回复选项，减少思考和输入时间
- **风格一致**: 基于预设的个人风格，保持回复调性统一
- **个性化**: 结合用户资料，生成更贴合身份的回复
- **隐私优先**: 用户自行管理 API Key，数据不经过第三方服务器

---

## 2. 功能需求

### 2.1 核心功能

#### 2.1.1 推文分析与回复生成
| 功能 | 描述 | 优先级 |
|------|------|--------|
| 推文内容提取 | 自动提取当前推文的文本、图片描述、作者信息 | P0 |
| 上下文分析 | 分析推文的语气、主题、情感倾向 | P0 |
| 回复生成 | 基于分析结果和用户设置，生成 3-5 条候选回复 | P0 |
| 一键填充 | 点击选中的回复，自动填充到 Twitter 回复框 | P0 |

#### 2.1.2 用户资料设置
| 字段 | 描述 | 示例 |
|------|------|------|
| 身份/角色 | 用户的职业或身份标签 | "AI 领域独立开发者" |
| 专业领域 | 擅长或关注的领域 | "AI, Web开发, SaaS" |
| 个人简介 | 简短的自我介绍 | "分享 AI 趋势和小工具开发心得" |
| Twitter Handle | 用户的 Twitter 账号 | "@meiki_ai" |
| 语言偏好 | 回复使用的主要语言 | 中文/英文/日文 |

#### 2.1.3 回复风格设置
| 设置项 | 选项 | 描述 |
|--------|------|------|
| 语气风格 | 专业/友好/幽默/简洁/热情 | 回复的整体语气 |
| 回复长度 | 短(1-2句)/中(3-4句)/长(5句以上) | 控制回复篇幅 |
| Emoji 使用 | 无/少量/适中/丰富 | Emoji 使用频率 |
| 自定义 Prompt | 文本输入框 | 用户自定义的额外指令 |
| 风格模板 | 预设模板选择 | 快速切换不同场景的风格组合 |

#### 2.1.4 API 配置
| 功能 | 描述 |
|------|------|
| API Key 管理 | 安全存储用户的 OpenAI API Key |
| 模型选择 | 支持选择 GPT-4o / GPT-4o-mini / GPT-4-turbo |
| 连接测试 | 验证 API Key 是否有效 |
| 用量提示 | 显示预估的 Token 消耗 |

### 2.2 辅助功能

#### 2.2.1 回复管理
- **历史记录**: 保存最近生成的回复，方便复用
- **收藏回复**: 收藏满意的回复作为模板
- **快捷回复**: 设置常用短语，一键插入

#### 2.2.2 高级功能 (P1)
- **回复优化**: 对已生成的回复进行二次调整
- **翻译功能**: 将回复翻译成其他语言
- **定时提醒**: 提醒用户回复重要推文

---

## 3. 用户界面设计

### 3.1 插件入口
```
┌─────────────────────────────────────────────┐
│  [推文内容区域]                              │
│                                             │
│  原始推文文本...                             │
│                                             │
│  ♡ 💬 🔁 📤    [🤖 AI Reply]  ← 注入按钮    │
└─────────────────────────────────────────────┘
```

### 3.2 回复生成面板
```
┌─────────────────────────────────────────────┐
│  AI Reply Assistant                    [×]  │
├─────────────────────────────────────────────┤
│  📝 推文分析                                 │
│  主题: 技术讨论 | 语气: 积极 | 语言: 英文    │
├─────────────────────────────────────────────┤
│  💬 生成的回复 (点击选择)                    │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ 1. Great insight! This aligns with │   │
│  │    what I've been exploring...     │   │
│  └─────────────────────────────────────┘   │
│  ┌─────────────────────────────────────┐   │
│  │ 2. Interesting perspective! 🤔     │   │
│  │    Have you considered...          │   │
│  └─────────────────────────────────────┘   │
│  ┌─────────────────────────────────────┐   │
│  │ 3. This is exactly what the        │   │
│  │    community needs to discuss...   │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  [🔄 重新生成]  [⚙️ 调整风格]  [📋 复制]     │
└─────────────────────────────────────────────┘
```

### 3.3 设置页面结构
```
┌─────────────────────────────────────────────┐
│  ⚙️ Settings                                │
├─────────────────────────────────────────────┤
│  📌 API Configuration                       │
│  ├─ OpenAI API Key: [••••••••••]  [Test]   │
│  └─ Model: [GPT-4o-mini ▼]                 │
├─────────────────────────────────────────────┤
│  👤 Personal Profile                        │
│  ├─ Role: [AI Developer        ]           │
│  ├─ Expertise: [AI, Web Dev    ]           │
│  ├─ Bio: [分享AI趋势和开发心得  ]           │
│  └─ Language: [中文 ▼]                      │
├─────────────────────────────────────────────┤
│  🎨 Reply Style                             │
│  ├─ Tone: [○专业 ●友好 ○幽默 ○简洁]         │
│  ├─ Length: [○短 ●中 ○长]                   │
│  ├─ Emoji: [○无 ○少 ●适中 ○多]              │
│  └─ Custom Prompt: [                ]       │
├─────────────────────────────────────────────┤
│  📁 Style Templates                         │
│  ├─ [+ 新建模板]                            │
│  ├─ 🏢 Professional                         │
│  ├─ 😊 Casual                               │
│  └─ 🎯 Engagement                           │
└─────────────────────────────────────────────┘
```

---

## 4. 技术架构

### 4.1 技术栈
| 层级 | 技术选型 | 说明 |
|------|----------|------|
| 框架 | Plasmo / WXT | 现代浏览器插件开发框架 |
| 前端 | React + TypeScript | 类型安全，组件化开发 |
| 样式 | Tailwind CSS | 快速 UI 开发 |
| 状态管理 | Zustand | 轻量级状态管理 |
| 存储 | Chrome Storage API | 本地数据持久化 |
| AI | OpenAI API | GPT 模型调用 |

### 4.2 架构图
```
┌────────────────────────────────────────────────────────┐
│                    Browser Extension                    │
├────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Content    │  │  Background  │  │    Popup     │ │
│  │   Script     │  │   Service    │  │    Page      │ │
│  │              │  │   Worker     │  │              │ │
│  │ • DOM 注入   │  │ • API 调用   │  │ • 设置界面   │ │
│  │ • 事件监听   │  │ • 数据处理   │  │ • 快捷操作   │ │
│  │ • UI 渲染    │  │ • 存储管理   │  │              │ │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘ │
│         │                 │                 │          │
│         └────────────────┼─────────────────┘          │
│                          │                             │
│                   Chrome Storage                       │
│                   (Local + Sync)                       │
└────────────────────────────────────────────────────────┘
                           │
                           ▼
                   ┌───────────────┐
                   │  OpenAI API   │
                   │  (用户自有Key) │
                   └───────────────┘
```

### 4.3 数据模型

```typescript
// 用户配置
interface UserProfile {
  role: string;
  expertise: string[];
  bio: string;
  twitterHandle: string;
  preferredLanguage: 'zh' | 'en' | 'ja' | 'auto';
}

// 回复风格
interface ReplyStyle {
  tone: 'professional' | 'friendly' | 'humorous' | 'concise' | 'enthusiastic';
  length: 'short' | 'medium' | 'long';
  emojiLevel: 'none' | 'minimal' | 'moderate' | 'rich';
  customPrompt?: string;
}

// 风格模板
interface StyleTemplate {
  id: string;
  name: string;
  style: ReplyStyle;
  isDefault: boolean;
}

// API 配置
interface APIConfig {
  apiKey: string;
  model: 'gpt-4o' | 'gpt-4o-mini' | 'gpt-4-turbo';
  maxTokens: number;
}

// 推文数据
interface TweetData {
  id: string;
  author: string;
  authorHandle: string;
  content: string;
  language: string;
  timestamp: string;
  hasMedia: boolean;
  mediaDescriptions?: string[];
}

// 生成的回复
interface GeneratedReply {
  id: string;
  content: string;
  tweetId: string;
  styleUsed: ReplyStyle;
  createdAt: string;
  isFavorited: boolean;
}
```

### 4.4 Prompt 设计

```markdown
## System Prompt

You are a Twitter reply assistant. Generate thoughtful, engaging replies based on the user's profile and preferred style.

### User Profile:
- Role: {userProfile.role}
- Expertise: {userProfile.expertise}
- Bio: {userProfile.bio}

### Reply Style:
- Tone: {style.tone}
- Length: {style.length}
- Emoji usage: {style.emojiLevel}
{style.customPrompt ? `- Additional instructions: ${style.customPrompt}` : ''}

### Guidelines:
1. Match the language of the original tweet unless specified otherwise
2. Be authentic and avoid generic responses
3. Add value to the conversation
4. Stay within Twitter's character limit (280 chars recommended)
5. Respect the original author's perspective

## User Prompt

Original Tweet by @{tweet.authorHandle}:
"{tweet.content}"

Tweet Analysis:
- Topic: {analyzedTopic}
- Sentiment: {analyzedSentiment}
- Language: {tweet.language}

Generate {numberOfReplies} distinct reply options that:
1. Are relevant to the tweet's topic
2. Reflect the user's expertise when appropriate
3. Follow the specified tone and style
4. Encourage further engagement

Return as JSON array: [{"reply": "...", "strategy": "brief explanation"}]
```

---

## 5. 安全与隐私

### 5.1 数据安全
| 项目 | 措施 |
|------|------|
| API Key 存储 | 使用 Chrome Storage Sync 加密存储，仅存本地 |
| 数据传输 | 仅与 OpenAI API 直接通信，不经过中间服务器 |
| 推文数据 | 不持久化存储，仅在生成回复时临时使用 |
| 历史记录 | 存储在本地，用户可随时清除 |

### 5.2 隐私声明要点
- 插件不收集用户数据
- API Key 仅存储在用户本地浏览器
- 推文数据仅用于生成回复，不上传到任何第三方服务器
- 用户对自己的 OpenAI API 用量负责

---

## 6. 发布计划

### 6.1 MVP (Phase 1) - 2 周
- [x] 基础插件架构搭建
- [ ] 推文内容提取
- [ ] OpenAI API 集成
- [ ] 基础回复生成 (3 条)
- [ ] 简单的设置页面
- [ ] 一键填充功能

### 6.2 Beta (Phase 2) - 2 周
- [ ] 完整的用户资料设置
- [ ] 风格模板系统
- [ ] 回复历史记录
- [ ] UI/UX 优化
- [ ] 错误处理完善

### 6.3 正式版 (Phase 3) - 2 周
- [ ] 收藏功能
- [ ] 多语言界面支持
- [ ] 性能优化
- [ ] Chrome Web Store 上架
- [ ] 用户文档

### 6.4 后续迭代
- Firefox / Edge 支持
- 回复效果分析
- 更多 AI 模型支持 (Claude, Gemini)
- 团队协作功能

---

## 7. 成功指标

### 7.1 核心指标
| 指标 | 目标 | 衡量方式 |
|------|------|----------|
| 日活用户 (DAU) | 1000+ | 插件使用统计 |
| 回复生成次数 | 5000+/天 | 本地统计 (可选上报) |
| 回复采用率 | >60% | 生成后实际使用的比例 |
| 用户留存 (7日) | >40% | 安装后继续使用 |

### 7.2 用户体验指标
| 指标 | 目标 |
|------|------|
| 回复生成时间 | <3 秒 |
| 插件加载时间 | <1 秒 |
| 用户满意度 | >4.0/5.0 (商店评分) |

---

## 8. 风险与应对

| 风险 | 可能性 | 影响 | 应对措施 |
|------|--------|------|----------|
| Twitter DOM 结构变化 | 高 | 高 | 模块化选择器，快速迭代更新机制 |
| OpenAI API 变更 | 中 | 中 | 抽象 API 层，支持多模型切换 |
| 用户 API Key 泄露 | 低 | 高 | 本地加密存储，安全提示教育 |
| Twitter 政策限制 | 中 | 高 | 遵守平台规则，保持低调使用 |
| 竞品竞争 | 高 | 中 | 差异化功能，专注用户体验 |

---

## 9. 附录

### 9.1 竞品分析

| 产品 | 优势 | 劣势 | 差异化机会 |
|------|------|------|------------|
| Tweethunter | 功能全面 | 价格昂贵，需订阅 | 免费+自有API |
| Postwise | AI 质量高 | 不支持自定义风格 | 个性化风格 |
| Hypefury | 定时发布强 | 回复功能弱 | 专注回复场景 |

### 9.2 参考资源
- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Plasmo Framework](https://docs.plasmo.com/)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)
- [Twitter/X Developer Terms](https://developer.twitter.com/en/developer-terms)

---

*文档版本: 1.0*  
*最后更新: 2025-01-24*  
*作者: Claude AI Assistant*
