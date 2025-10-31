// Base API Response Types
export interface BaseResponse {
  type: string;
  postId: string;
}

// Legacy counter types (keeping for compatibility)
export interface InitResponse extends BaseResponse {
  type: 'init';
  count: number;
  username: string;
}

export interface IncrementResponse extends BaseResponse {
  type: 'increment';
  count: number;
}

export interface DecrementResponse extends BaseResponse {
  type: 'decrement';
  count: number;
}

// RealmRaid Game Types
export interface Realm {
  id: string;
  name: string;
  subreddit: string;
  karmaPower: number;
  memberCount: number;
  level: number;
  badges: string[];
  color: string;
  lastActive: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: 'knowledge' | 'meme' | 'comment' | 'karma' | 'creative';
  difficulty: 'easy' | 'medium' | 'hard' | 'legendary';
  reward: number;
  timeLimit: number; // minutes
  isActive: boolean;
  completedBy: string[];
  createdAt: string;
  expiresAt: string;
  data?: Record<string, unknown>; // Quest-specific data (questions, prompts, etc.)
}

export interface Raid {
  id: string;
  title: string;
  description: string;
  attackingRealm: string;
  defendingRealm: string;
  quests: Quest[];
  status: 'active' | 'completed' | 'expired';
  startTime: string;
  endTime: string;
  winner?: string;
  karmaPowerPrize: number;
}

export interface Player {
  username: string;
  realm: string;
  karmaPower: number;
  level: number;
  badges: string[];
  questsCompleted: number;
  raidsWon: number;
  joinedAt: string;
  lastActive: string;
}

export interface Leaderboard {
  topRealms: Realm[];
  topPlayers: Player[];
  recentRaids: Raid[];
  activeQuests: Quest[];
}

// API Response Types
export interface GameInitResponse extends BaseResponse {
  type: 'game_init';
  player: Player;
  realm: Realm;
  leaderboard: Leaderboard;
  activeRaids: Raid[];
}

export interface JoinRealmResponse extends BaseResponse {
  type: 'join_realm';
  success: boolean;
  player: Player;
  realm: Realm;
  message: string;
}

export interface StartRaidResponse extends BaseResponse {
  type: 'start_raid';
  success: boolean;
  raid: Raid;
  message: string;
}

export interface CompleteQuestResponse extends BaseResponse {
  type: 'complete_quest';
  success: boolean;
  quest: Quest;
  player: Player;
  karmaPowerEarned: number;
  message: string;
}

export interface LeaderboardResponse extends BaseResponse {
  type: 'leaderboard';
  leaderboard: Leaderboard;
}

// API Request Types
export interface JoinRealmRequest {
  realmId: string;
}

export interface StartRaidRequest {
  targetRealmId: string;
  questTypes: Quest['type'][];
}

export interface CompleteQuestRequest {
  questId: string;
  answer?: string | number | boolean;
  submission?: string;
}
