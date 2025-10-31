# RealmRaid Data Models Specification

## Overview

This specification defines the data models and schemas for the RealmRaid game system.

## Core Entities

### Realm

Represents a Reddit community transformed into a fantasy realm.

```typescript
interface Realm {
  id: string; // Subreddit name
  name: string; // Display name (e.g., "Realm of AskReddit")
  subreddit: string; // Original subreddit name
  karmaPower: number; // Total karma power accumulated
  memberCount: number; // Number of active players
  level: number; // Realm level (1-10)
  badges: string[]; // Earned achievements
  color: string; // Realm theme color
  lastActive: string; // ISO timestamp of last activity
}
```

### Player

Represents an individual Reddit user participating in RealmRaid.

```typescript
interface Player {
  username: string; // Reddit username
  realm: string; // Associated realm ID
  karmaPower: number; // Individual karma power
  level: number; // Player level (1-50)
  badges: string[]; // Earned badges
  questsCompleted: number; // Total quests completed
  raidsWon: number; // Raids participated in and won
  joinedAt: string; // ISO timestamp of first join
  lastActive: string; // ISO timestamp of last activity
}
```

### Quest

Represents a challenge or task that players can complete.

```typescript
interface Quest {
  id: string; // Unique quest identifier
  title: string; // Quest display name
  description: string; // Quest description
  type: QuestType; // Quest category
  difficulty: QuestDifficulty; // Difficulty level
  reward: number; // Karma power reward
  timeLimit: number; // Time limit in minutes
  isActive: boolean; // Whether quest is available
  completedBy: string[]; // Usernames who completed it
  createdAt: string; // ISO timestamp of creation
  expiresAt: string; // ISO timestamp of expiration
  data?: Record<string, unknown>; // Quest-specific data
}

type QuestType = 'knowledge' | 'meme' | 'comment' | 'karma' | 'creative';
type QuestDifficulty = 'easy' | 'medium' | 'hard' | 'legendary';
```

### Raid

Represents a competitive event between realms.

```typescript
interface Raid {
  id: string; // Unique raid identifier
  title: string; // Raid display name
  description: string; // Raid description
  attackingRealm: string; // Initiating realm ID
  defendingRealm: string; // Target realm ID
  quests: Quest[]; // Associated quests
  status: RaidStatus; // Current raid status
  startTime: string; // ISO timestamp of start
  endTime: string; // ISO timestamp of end
  winner?: string; // Winning realm ID (if completed)
  karmaPowerPrize: number; // Total karma power at stake
}

type RaidStatus = 'active' | 'completed' | 'expired';
```

## Data Storage Strategy

### Redis Keys

- `realm:{subredditName}` - Individual realm data
- `player:{username}` - Individual player data
- `quest:{questId}` - Individual quest data
- `raid:{raidId}` - Individual raid data
- `global_realms` - Array of all realms
- `active_quests` - Array of active quest IDs
- `active_raids` - Array of active raid IDs
- `leaderboard_realms` - Sorted realm leaderboard
- `leaderboard_players` - Sorted player leaderboard

### Data Relationships

- Players belong to one realm (their subreddit)
- Quests can be completed by multiple players
- Raids involve two realms and multiple quests
- Leaderboards aggregate data from all entities

## Game Mechanics

### Karma Power System

- Base rewards: Easy (10), Medium (25), Hard (50), Legendary (100)
- Bonus multipliers for consecutive completions
- Realm karma power = sum of all member contributions

### Level Progression

- Player levels: 1-50 (based on individual karma power)
- Realm levels: 1-10 (based on total realm karma power)
- Level thresholds: [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500]

### Badge System

- Automatic badges: "Realm Recruit", "Level X Warrior"
- Achievement badges: "Quest Master", "Karma Collector", "Meme Lord"
- Seasonal badges: "Weekly Champion", "Monthly Legend"

## API Endpoints

### Game Initialization

- `GET /api/game/init` - Initialize game state for user
- Returns: Player, Realm, Leaderboard, Active Raids

### Quest Management

- `POST /api/game/quest/complete` - Complete a quest
- `GET /api/game/quests/active` - Get active quests

### Leaderboards

- `GET /api/game/leaderboard` - Get current leaderboards
- `GET /api/game/realm/{id}` - Get specific realm data

### Raid System (Future)

- `POST /api/game/raid/start` - Initiate a raid
- `POST /api/game/raid/join` - Join an active raid
- `GET /api/game/raids/active` - Get active raids
