# ⚔️ RealmRaid

**Unite your realm. Raid the Redditverse.**

RealmRaid is an interactive, multiplayer Reddit-native game that transforms communities into rival kingdoms competing through fun, karma-based quests. Built for the Reddit Hackathon with Devvit Web and enhanced by Kiro AI.

## 🎮 Game Overview

RealmRaid transforms Reddit communities into fantasy-inspired "realms" that compete through collaborative quests, challenges, and creative missions. Each subreddit becomes a team fighting for karma, glory, and dominance across the Redditverse.

### Core Features

- **🏰 Realm System**: Every subreddit becomes a fantasy realm with its own identity
- **🎯 Daily Quests**: Knowledge challenges, meme wars, karma battles, and creative contests
- **⚡ Karma Power**: Earn points for your realm by completing quests and engaging
- **🏆 Leaderboards**: Real-time rankings of top realms and players
- **🎖️ Achievement System**: Collectible badges and rewards for milestones
- **📱 Mobile-First**: Responsive design optimized for Reddit's mobile users

## 🛠️ Technology Stack

- **Devvit Web**: Reddit's developer platform for native Reddit apps
- **React + TypeScript**: Modern frontend with strict type safety
- **Express**: Server-side API handling
- **Redis**: Fast data persistence via Devvit
- **Tailwind CSS**: Utility-first styling
- **Kiro AI**: Development automation and AI-assisted features

## 🚀 Getting Started

### Prerequisites

- Node.js 22.2.0 or higher
- Reddit Developer Account
- Devvit CLI installed

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/realmraid.git
cd realmraid
```

2. Install dependencies:

```bash
npm install
```

3. Login to Devvit:

```bash
npm run login
```

4. Start development server:

```bash
npm run dev
```

5. Open the playtest URL provided by Devvit to test the game

### Development Commands

```bash
# Development (runs client, server, and devvit in parallel)
npm run dev

# Build for production
npm run build

# Deploy to Reddit
npm run deploy

# Publish for review
npm run launch

# Code quality checks
npm run check
```

## 🎯 Game Mechanics

### Quest Types

- **🧠 Knowledge Raids**: Answer trivia questions about Reddit and trending topics
- **😂 Meme Wars**: Create and vote on original memes representing your realm
- **💬 Comment Chains**: Build collaborative stories and discussions
- **⬆️ Karma Battles**: Earn upvotes and engagement for your community
- **🎨 Creative Challenges**: Art, writing, and multimedia contests

### Progression System

- **Player Levels**: 1-50 based on individual Karma Power earned
- **Realm Levels**: 1-10 based on total community Karma Power
- **Badges**: Automatic and achievement-based rewards
- **Leaderboards**: Real-time rankings updated every 15 minutes

### Karma Power Rewards

- Easy Quests: 10 Karma Power
- Medium Quests: 25 Karma Power
- Hard Quests: 50 Karma Power
- Legendary Quests: 100 Karma Power

## 🤖 Kiro AI Integration

RealmRaid showcases advanced Kiro AI integration for enhanced developer experience:

### Automated Systems

- **Daily Quest Generation**: AI generates new quests based on trending Reddit topics
- **Leaderboard Updates**: Automatic ranking calculations every 15 minutes
- **Achievement Detection**: Smart badge and milestone tracking
- **Content Moderation**: AI-assisted quest validation and community safety

### Kiro Features Used

- **📋 Specs**: Structured data models and API documentation
- **🔗 Hooks**: Automated daily quest generation and leaderboard updates
- **🎯 Steering**: AI-guided development with game-specific best practices
- **🧠 AI Assistance**: Dynamic quest creation based on Reddit trends

## 📁 Project Structure

```
src/
├── client/          # React frontend
│   ├── components/  # Game UI components
│   └── App.tsx     # Main app with splash screen
├── server/          # Express backend
│   ├── core/       # Game logic and post creation
│   └── index.ts    # API endpoints
└── shared/          # Shared TypeScript types

.kiro/
├── specs/          # Data models and API specs
├── hooks/          # Automation hooks
└── steering/       # Development guidelines
```

## 🎨 Design Philosophy

### Mobile-First Approach

- Touch-friendly controls and responsive layouts
- Fast loading times with optimized assets
- Smooth animations and visual feedback

### Reddit Integration

- Native Reddit authentication and user context
- Seamless subreddit-to-realm transformation
- Community-focused gameplay mechanics

### Accessibility

- High contrast color schemes for readability
- Clear typography and intuitive navigation
- Screen reader compatible interface elements

## 🏆 Hackathon Goals

RealmRaid was built to compete for:

- **🎮 Best Game – Community Play**: Engaging multiplayer experience that brings Reddit communities together
- **⚡ Best Kiro Developer Experience**: Showcasing advanced AI automation and development acceleration

## 🔧 API Documentation

### Game Endpoints

- `GET /api/game/init` - Initialize game state for authenticated user
- `POST /api/game/quest/complete` - Complete a quest with optional answer
- `GET /api/game/leaderboard` - Fetch current realm and player rankings

### Data Models

See `.kiro/specs/realmraid-data-models.md` for complete API documentation and data schemas.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the BSD-3-Clause License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Reddit Devvit team for the amazing platform
- Kiro AI for development acceleration
- Reddit communities for inspiration and testing
- Open source contributors and the developer community

---

**Ready to raid?** Install RealmRaid in your subreddit and transform your community into a legendary realm! ⚔️🏰
# realmraid
