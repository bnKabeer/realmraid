---
name: 'Daily Quest Generator'
description: 'Automatically generate new daily quests for RealmRaid'
trigger: 'schedule'
schedule: '0 0 * * *' # Daily at midnight
---

# Daily Quest Generator Hook

This hook automatically generates new daily quests for RealmRaid every day at midnight.

## Functionality

1. **Quest Generation**: Creates 3-5 new quests daily with varying difficulties
2. **Trending Topics**: Uses Reddit's trending topics to create relevant quests
3. **Quest Types**: Rotates between knowledge, karma, creative, meme, and comment quests
4. **Difficulty Balance**: Ensures a mix of easy, medium, hard, and legendary quests

## Implementation

```typescript
// This hook would call the server endpoint to generate new quests
// and clean up expired quests from the previous day

const generateDailyQuests = async () => {
  // Fetch trending Reddit topics
  const trendingTopics = await fetchTrendingTopics();

  // Generate quest templates based on trends
  const questTemplates = createQuestTemplates(trendingTopics);

  // Create quests in Redis
  await GameEngine.generateDailyQuests(questTemplates);

  // Clean up expired quests
  await cleanupExpiredQuests();

  // Notify active players
  await notifyPlayersOfNewQuests();
};
```

## Quest Templates

- **Knowledge Quests**: Reddit history, trending news, subreddit facts
- **Karma Quests**: Engagement challenges, upvote goals
- **Creative Quests**: Meme creation, art challenges, writing prompts
- **Meme Wars**: Template-based meme competitions
- **Comment Chains**: Collaborative storytelling, discussion threads
