# RealmRaid Deployment Guide

## Pre-Deployment Checklist

### Code Quality

- [ ] All TypeScript errors resolved
- [ ] ESLint and Prettier checks pass
- [ ] Build completes successfully
- [ ] Game functionality tested in playtest environment

### Game Features

- [ ] Splash screen displays correctly with RealmRaid branding
- [ ] Game initialization works for new users
- [ ] Quest completion system functional
- [ ] Leaderboards update properly
- [ ] Mobile responsiveness verified

### Devvit Configuration

- [ ] `devvit.json` configured with correct entry points
- [ ] Post creation uses RealmRaid branding
- [ ] Menu items configured for moderators
- [ ] App install trigger creates initial post

## Deployment Commands

```bash
# Final build and quality check
npm run check
npm run build

# Deploy to Reddit
npm run deploy

# Publish for review (for subreddits >200 members)
npm run launch
```

## Post-Deployment

### Testing

1. Install app in test subreddit
2. Verify post creation with correct splash screen
3. Test game initialization and quest completion
4. Check leaderboard functionality
5. Verify mobile experience

### Monitoring

- Monitor Redis usage and performance
- Check server logs for errors
- Track user engagement metrics
- Monitor quest completion rates

### Community Management

- Respond to user feedback
- Monitor for inappropriate content
- Adjust quest difficulty based on completion rates
- Engage with active realms and players

## Troubleshooting

### Common Issues

- **Game won't load**: Check server endpoints and Redis connectivity
- **Quests not appearing**: Verify daily quest generation hook
- **Leaderboard not updating**: Check leaderboard update hook schedule
- **Mobile display issues**: Test responsive design on various devices

### Performance Optimization

- Monitor Redis key usage and cleanup expired data
- Optimize quest generation algorithms
- Cache frequently accessed leaderboard data
- Minimize API response sizes
