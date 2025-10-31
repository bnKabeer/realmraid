---
name: 'Leaderboard Updater'
description: 'Refresh leaderboards and calculate realm rankings'
trigger: 'schedule'
schedule: '*/15 * * * *' # Every 15 minutes
---

# Leaderboard Updater Hook

This hook automatically updates leaderboards and recalculates realm rankings every 15 minutes.

## Functionality

1. **Realm Rankings**: Sorts realms by karma power and activity
2. **Player Stats**: Updates individual player statistics
3. **Achievement Detection**: Checks for new badges and milestones
4. **Activity Feed**: Generates recent activity notifications

## Implementation

```typescript
const updateLeaderboards = async () => {
  // Fetch all realm data
  const realms = await getAllRealms();

  // Calculate rankings
  const sortedRealms = realms.sort((a, b) => {
    // Primary: Karma Power
    if (b.karmaPower !== a.karmaPower) {
      return b.karmaPower - a.karmaPower;
    }
    // Secondary: Activity (recent quest completions)
    return calculateRecentActivity(b) - calculateRecentActivity(a);
  });

  // Update global leaderboard
  await redis.set('global_leaderboard', JSON.stringify(sortedRealms));

  // Check for achievements
  await checkAchievements(sortedRealms);

  // Generate activity feed
  await updateActivityFeed();
};
```

## Achievement System

- **Realm Milestones**: First to 1000 karma power, most active realm
- **Player Achievements**: Quest master, karma collector, meme lord
- **Seasonal Rewards**: Weekly champions, monthly legends
- **Special Events**: Holiday quests, community challenges
