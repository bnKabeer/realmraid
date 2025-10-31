import { context, reddit } from '@devvit/web/server';

export const createPost = async () => {
  const { subredditName } = context;
  if (!subredditName) {
    throw new Error('subredditName is required');
  }

  return await reddit.submitCustomPost({
    splash: {
      // RealmRaid Splash Screen Configuration
      appDisplayName: 'RealmRaid',
      backgroundUri: 'default-splash.png',
      buttonLabel: '⚔️ Enter the Realm',
      description:
        'Unite your realm. Raid the Redditverse. Complete quests, earn Karma Power, and dominate the leaderboards!',
      heading: '🏰 Welcome to RealmRaid!',
      appIconUri: 'default-icon.png',
    },
    postData: {
      gameState: 'initial',
      realmName: `Realm of ${subredditName}`,
      karmaPower: 0,
    },
    subredditName: subredditName,
    title: '⚔️ RealmRaid: Unite Your Realm, Raid the Redditverse!',
  });
};
