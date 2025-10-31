import { redis, context } from '@devvit/web/server';
import { Realm, Quest, Raid, Player, Leaderboard } from '../../shared/types/api';

// Game Constants
const REALM_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'];
const QUEST_REWARDS = { easy: 10, medium: 25, hard: 50, legendary: 100 };
const LEVEL_THRESHOLDS = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500];

export class GameEngine {
  // Initialize or get existing realm for subreddit
  static async getOrCreateRealm(subredditName: string): Promise<Realm> {
    const realmKey = `realm:${subredditName}`;
    const existingRealm = await redis.get(realmKey);

    if (existingRealm) {
      return JSON.parse(existingRealm);
    }

    // Create new realm
    const realm: Realm = {
      id: subredditName,
      name: `Realm of ${subredditName}`,
      subreddit: subredditName,
      karmaPower: 0,
      memberCount: 0,
      level: 1,
      badges: [],
      color: REALM_COLORS[Math.floor(Math.random() * REALM_COLORS.length)] || '#4ECDC4',
      lastActive: new Date().toISOString(),
    };

    await redis.set(realmKey, JSON.stringify(realm));
    await this.addToGlobalRealms(realm);

    return realm;
  }

  // Initialize or get existing player
  static async getOrCreatePlayer(username: string, subredditName: string): Promise<Player> {
    const playerKey = `player:${username}`;
    const existingPlayer = await redis.get(playerKey);

    if (existingPlayer) {
      const player = JSON.parse(existingPlayer);
      // Update last active
      player.lastActive = new Date().toISOString();
      await redis.set(playerKey, JSON.stringify(player));
      return player;
    }

    // Create new player
    const player: Player = {
      username,
      realm: subredditName,
      karmaPower: 0,
      level: 1,
      badges: ['Realm Recruit'],
      questsCompleted: 0,
      raidsWon: 0,
      joinedAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
    };

    await redis.set(playerKey, JSON.stringify(player));
    await this.incrementRealmMemberCount(subredditName);

    return player;
  }

  // Generate daily quests
  static async generateDailyQuests(): Promise<Quest[]> {
    const questTemplates = [
      {
        type: 'knowledge' as const,
        title: 'Reddit Trivia Challenge',
        description: 'Test your knowledge of Reddit history and culture!',
        difficulty: 'medium' as const,
        data: {
          question: 'What year was Reddit founded?',
          options: ['2003', '2005', '2007', '2009'],
          correct: '2005',
        },
      },
      {
        type: 'karma' as const,
        title: 'Karma Collector',
        description: 'Earn karma for your realm by engaging with the community!',
        difficulty: 'easy' as const,
        data: {
          target: 50,
          description: 'Get 50 combined upvotes on comments or posts',
        },
      },
      {
        type: 'creative' as const,
        title: 'Meme Master',
        description: 'Create an original meme that represents your realm!',
        difficulty: 'hard' as const,
        data: {
          prompt: "Create a meme about your subreddit's unique culture",
          requirements: ['Original content', 'Realm-themed', 'Funny or clever'],
        },
      },
    ];

    const quests: Quest[] = [];
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    for (let i = 0; i < questTemplates.length; i++) {
      const template = questTemplates[i];
      if (!template) continue;

      const quest: Quest = {
        id: `quest_${Date.now()}_${i}`,
        title: template.title,
        description: template.description,
        type: template.type,
        difficulty: template.difficulty,
        reward: QUEST_REWARDS[template.difficulty],
        timeLimit: 1440, // 24 hours in minutes
        isActive: true,
        completedBy: [],
        createdAt: now.toISOString(),
        expiresAt: tomorrow.toISOString(),
        data: template.data,
      };

      quests.push(quest);
      await redis.set(`quest:${quest.id}`, JSON.stringify(quest));
    }

    // Store active quests list
    await redis.set('active_quests', JSON.stringify(quests.map((q) => q.id)));

    return quests;
  }

  // Complete a quest
  static async completeQuest(
    questId: string,
    username: string,
    answer?: string | number | boolean
  ): Promise<{ success: boolean; karmaPowerEarned: number; message: string }> {
    const questKey = `quest:${questId}`;
    const questData = await redis.get(questKey);

    if (!questData) {
      return { success: false, karmaPowerEarned: 0, message: 'Quest not found' };
    }

    const quest: Quest = JSON.parse(questData);

    if (!quest.isActive) {
      return { success: false, karmaPowerEarned: 0, message: 'Quest is no longer active' };
    }

    if (quest.completedBy.includes(username)) {
      return { success: false, karmaPowerEarned: 0, message: 'Quest already completed' };
    }

    // Check if quest has expired
    if (new Date() > new Date(quest.expiresAt)) {
      quest.isActive = false;
      await redis.set(questKey, JSON.stringify(quest));
      return { success: false, karmaPowerEarned: 0, message: 'Quest has expired' };
    }

    // Validate answer for knowledge quests
    if (quest.type === 'knowledge' && quest.data && 'correct' in quest.data) {
      if (answer !== quest.data.correct) {
        return { success: false, karmaPowerEarned: 0, message: 'Incorrect answer. Try again!' };
      }
    }

    // Mark quest as completed by user
    quest.completedBy.push(username);
    await redis.set(questKey, JSON.stringify(quest));

    // Award karma power to player
    const player = await this.getOrCreatePlayer(username, context.subredditName || 'unknown');
    const karmaPowerEarned = quest.reward;
    player.karmaPower += karmaPowerEarned;
    player.questsCompleted += 1;

    // Check for level up
    const newLevel = this.calculateLevel(player.karmaPower);
    if (newLevel > player.level) {
      player.level = newLevel;
      player.badges.push(`Level ${newLevel} Warrior`);
    }

    await redis.set(`player:${username}`, JSON.stringify(player));

    // Add karma power to realm
    await this.addKarmaPowerToRealm(player.realm, karmaPowerEarned);

    return {
      success: true,
      karmaPowerEarned,
      message: `Quest completed! Earned ${karmaPowerEarned} Karma Power!`,
    };
  }

  // Get leaderboard data
  static async getLeaderboard(): Promise<Leaderboard> {
    // Get top realms
    const realmsData = await redis.get('global_realms');
    let topRealms: Realm[] = [];
    if (realmsData) {
      const allRealms: Realm[] = JSON.parse(realmsData);
      topRealms = allRealms.sort((a, b) => b.karmaPower - a.karmaPower).slice(0, 10);
    }

    // Get top players (simplified - in production would scan all players)
    const topPlayers: Player[] = [];

    // Get active quests
    const activeQuestsData = await redis.get('active_quests');
    const activeQuests: Quest[] = [];
    if (activeQuestsData) {
      const questIds: string[] = JSON.parse(activeQuestsData);
      for (const questId of questIds) {
        const questData = await redis.get(`quest:${questId}`);
        if (questData) {
          const quest: Quest = JSON.parse(questData);
          if (quest.isActive && new Date() < new Date(quest.expiresAt)) {
            activeQuests.push(quest);
          }
        }
      }
    }

    // Get recent raids (placeholder)
    const recentRaids: Raid[] = [];

    return {
      topRealms,
      topPlayers,
      recentRaids,
      activeQuests,
    };
  }

  // Helper methods
  private static async addToGlobalRealms(realm: Realm): Promise<void> {
    const realmsData = await redis.get('global_realms');
    const realms: Realm[] = realmsData ? JSON.parse(realmsData) : [];
    realms.push(realm);
    await redis.set('global_realms', JSON.stringify(realms));
  }

  private static async incrementRealmMemberCount(subredditName: string): Promise<void> {
    const realmKey = `realm:${subredditName}`;
    const realmData = await redis.get(realmKey);
    if (realmData) {
      const realm: Realm = JSON.parse(realmData);
      realm.memberCount += 1;
      await redis.set(realmKey, JSON.stringify(realm));
      await this.updateGlobalRealm(realm);
    }
  }

  private static async addKarmaPowerToRealm(
    subredditName: string,
    karmaPower: number
  ): Promise<void> {
    const realmKey = `realm:${subredditName}`;
    const realmData = await redis.get(realmKey);
    if (realmData) {
      const realm: Realm = JSON.parse(realmData);
      realm.karmaPower += karmaPower;
      realm.level = this.calculateLevel(realm.karmaPower);
      realm.lastActive = new Date().toISOString();
      await redis.set(realmKey, JSON.stringify(realm));
      await this.updateGlobalRealm(realm);
    }
  }

  private static async updateGlobalRealm(updatedRealm: Realm): Promise<void> {
    const realmsData = await redis.get('global_realms');
    if (realmsData) {
      const realms: Realm[] = JSON.parse(realmsData);
      const index = realms.findIndex((r) => r.id === updatedRealm.id);
      if (index !== -1) {
        realms[index] = updatedRealm;
        await redis.set('global_realms', JSON.stringify(realms));
      }
    }
  }

  private static calculateLevel(karmaPower: number): number {
    for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
      const threshold = LEVEL_THRESHOLDS[i];
      if (threshold !== undefined && karmaPower >= threshold) {
        return i + 1;
      }
    }
    return 1;
  }
}
