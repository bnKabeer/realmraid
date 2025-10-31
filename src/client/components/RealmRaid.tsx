import { useState, useEffect } from 'react';
import {
  GameInitResponse,
  CompleteQuestResponse,
  LeaderboardResponse,
  Quest,
  Realm,
  Player,
  Leaderboard,
} from '../../shared/types/api';

interface GameState {
  player: Player | null;
  realm: Realm | null;
  leaderboard: Leaderboard | null;
  loading: boolean;
  error: string | null;
  selectedQuest: Quest | null;
  showLeaderboard: boolean;
}

export const RealmRaid = () => {
  const [gameState, setGameState] = useState<GameState>({
    player: null,
    realm: null,
    leaderboard: null,
    loading: true,
    error: null,
    selectedQuest: null,
    showLeaderboard: false,
  });

  const [questAnswer, setQuestAnswer] = useState<string>('');
  const [completingQuest, setCompletingQuest] = useState(false);

  // Initialize game
  useEffect(() => {
    void initializeGame();
  }, []);

  const initializeGame = async () => {
    try {
      setGameState((prev) => ({ ...prev, loading: true, error: null }));

      const response = await fetch('/api/game/init');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to initialize game');
      }

      const gameData = data as GameInitResponse;

      setGameState((prev) => ({
        ...prev,
        player: gameData.player,
        realm: gameData.realm,
        leaderboard: gameData.leaderboard,
        loading: false,
      }));
    } catch (error) {
      console.error('Game initialization error:', error);
      setGameState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to load game',
      }));
    }
  };

  const completeQuest = async (quest: Quest, answer?: string) => {
    if (!quest) return;

    try {
      setCompletingQuest(true);

      const response = await fetch('/api/game/quest/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questId: quest.id,
          answer: answer || questAnswer,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to complete quest');
      }

      const questData = data as CompleteQuestResponse;

      // Update game state with new player data
      setGameState((prev) => ({
        ...prev,
        player: questData.player,
        selectedQuest: null,
      }));

      setQuestAnswer('');

      // Show success message
      alert(`🎉 ${questData.message}`);

      // Refresh leaderboard
      void refreshLeaderboard();
    } catch (error) {
      console.error('Quest completion error:', error);
      alert(error instanceof Error ? error.message : 'Failed to complete quest');
    } finally {
      setCompletingQuest(false);
    }
  };

  const refreshLeaderboard = async () => {
    try {
      const response = await fetch('/api/game/leaderboard');
      const data = await response.json();

      if (response.ok) {
        const leaderboardData = data as LeaderboardResponse;
        setGameState((prev) => ({
          ...prev,
          leaderboard: leaderboardData.leaderboard,
        }));
      }
    } catch (error) {
      console.error('Failed to refresh leaderboard:', error);
    }
  };

  const getDifficultyColor = (difficulty: Quest['difficulty']) => {
    switch (difficulty) {
      case 'easy':
        return 'text-green-600 bg-green-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'hard':
        return 'text-red-600 bg-red-100';
      case 'legendary':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getQuestTypeIcon = (type: Quest['type']) => {
    switch (type) {
      case 'knowledge':
        return '🧠';
      case 'karma':
        return '⬆️';
      case 'creative':
        return '🎨';
      case 'meme':
        return '😂';
      case 'comment':
        return '💬';
      default:
        return '⚔️';
    }
  };

  if (gameState.loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-white mb-2">Loading RealmRaid...</h2>
          <p className="text-blue-200">Preparing your realm for battle</p>
        </div>
      </div>
    );
  }

  if (gameState.error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-red-900">
        <div className="text-center bg-red-800 bg-opacity-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-white mb-4">⚠️ Error</h2>
          <p className="text-red-200 mb-4">{gameState.error}</p>
          <button
            onClick={initializeGame}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const { player, realm, leaderboard } = gameState;

  if (!player || !realm || !leaderboard) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-white">Game data not available</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Header */}
      <div className="bg-black bg-opacity-30 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              ⚔️ RealmRaid
            </h1>
            <p className="text-blue-200">Unite your realm. Raid the Redditverse.</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-blue-200">Welcome back,</div>
            <div className="font-bold text-lg">{player.username}</div>
            <div className="text-yellow-400">⚡ {player.karmaPower} Karma Power</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-4">
        {/* Realm Info */}
        <div className="bg-black bg-opacity-30 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold" style={{ color: realm.color }}>
                🏰 {realm.name}
              </h2>
              <p className="text-blue-200">
                Level {realm.level} • {realm.memberCount} Warriors
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-yellow-400">⚡ {realm.karmaPower}</div>
              <div className="text-sm text-blue-200">Realm Power</div>
            </div>
          </div>

          {/* Player Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            <div className="bg-blue-800 bg-opacity-50 p-3 rounded">
              <div className="text-lg font-bold">{player.level}</div>
              <div className="text-sm text-blue-200">Level</div>
            </div>
            <div className="bg-green-800 bg-opacity-50 p-3 rounded">
              <div className="text-lg font-bold">{player.questsCompleted}</div>
              <div className="text-sm text-green-200">Quests</div>
            </div>
            <div className="bg-purple-800 bg-opacity-50 p-3 rounded">
              <div className="text-lg font-bold">{player.raidsWon}</div>
              <div className="text-sm text-purple-200">Raids Won</div>
            </div>
            <div className="bg-yellow-800 bg-opacity-50 p-3 rounded">
              <div className="text-lg font-bold">{player.badges.length}</div>
              <div className="text-sm text-yellow-200">Badges</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setGameState((prev) => ({ ...prev, showLeaderboard: false }))}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              !gameState.showLeaderboard
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            🎯 Active Quests
          </button>
          <button
            onClick={() => setGameState((prev) => ({ ...prev, showLeaderboard: true }))}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              gameState.showLeaderboard
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            🏆 Leaderboard
          </button>
        </div>

        {/* Content */}
        {!gameState.showLeaderboard ? (
          /* Active Quests */
          <div className="grid gap-6">
            <h3 className="text-xl font-bold text-yellow-400">⚔️ Available Quests</h3>
            {leaderboard.activeQuests.length === 0 ? (
              <div className="bg-gray-800 bg-opacity-50 p-8 rounded-lg text-center">
                <p className="text-gray-400">No active quests available. Check back later!</p>
              </div>
            ) : (
              leaderboard.activeQuests.map((quest) => (
                <div key={quest.id} className="bg-black bg-opacity-30 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{getQuestTypeIcon(quest.type)}</span>
                        <h4 className="text-xl font-bold">{quest.title}</h4>
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${getDifficultyColor(quest.difficulty)}`}
                        >
                          {quest.difficulty.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-blue-200 mb-3">{quest.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-yellow-400">⚡ {quest.reward} Karma Power</span>
                        <span className="text-green-400">
                          ✅ {quest.completedBy.length} completed
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quest Actions */}
                  {quest.completedBy.includes(player.username) ? (
                    <div className="bg-green-800 bg-opacity-50 p-3 rounded text-center">
                      <span className="text-green-200">✅ Quest Completed!</span>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {quest.type === 'knowledge' && quest.data && 'question' in quest.data && (
                        <div className="bg-blue-800 bg-opacity-30 p-4 rounded">
                          <p className="font-semibold mb-3">{String(quest.data.question)}</p>
                          {quest.data.options && Array.isArray(quest.data.options) ? (
                            <div className="grid grid-cols-2 gap-2">
                              {quest.data.options.map((option: unknown, index: number) => (
                                <button
                                  key={index}
                                  onClick={() => completeQuest(quest, String(option))}
                                  disabled={completingQuest}
                                  className="bg-blue-700 hover:bg-blue-600 p-2 rounded text-left transition-colors disabled:opacity-50"
                                >
                                  {String(option)}
                                </button>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      )}

                      {quest.type !== 'knowledge' && (
                        <button
                          onClick={() => completeQuest(quest)}
                          disabled={completingQuest}
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 p-3 rounded-lg font-semibold transition-colors disabled:opacity-50"
                        >
                          {completingQuest ? 'Completing...' : 'Complete Quest'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        ) : (
          /* Leaderboard */
          <div className="grid md:grid-cols-2 gap-6">
            {/* Top Realms */}
            <div className="bg-black bg-opacity-30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-yellow-400 mb-4">🏰 Top Realms</h3>
              <div className="space-y-3">
                {leaderboard.topRealms.slice(0, 5).map((topRealm, index) => (
                  <div
                    key={topRealm.id}
                    className="flex items-center justify-between p-3 bg-gray-800 bg-opacity-50 rounded"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-yellow-400">#{index + 1}</span>
                      <div>
                        <div className="font-semibold" style={{ color: topRealm.color }}>
                          {topRealm.name}
                        </div>
                        <div className="text-sm text-gray-400">Level {topRealm.level}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-yellow-400">⚡ {topRealm.karmaPower}</div>
                      <div className="text-sm text-gray-400">{topRealm.memberCount} warriors</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-black bg-opacity-30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-yellow-400 mb-4">⚡ Recent Activity</h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-800 bg-opacity-30 rounded">
                  <p className="text-sm">🎯 New quest available: Reddit Trivia Challenge</p>
                  <p className="text-xs text-gray-400">2 minutes ago</p>
                </div>
                <div className="p-3 bg-green-800 bg-opacity-30 rounded">
                  <p className="text-sm">✅ {player.username} completed a quest!</p>
                  <p className="text-xs text-gray-400">5 minutes ago</p>
                </div>
                <div className="p-3 bg-purple-800 bg-opacity-30 rounded">
                  <p className="text-sm">
                    🏆 {realm.name} reached Level {realm.level}!
                  </p>
                  <p className="text-xs text-gray-400">1 hour ago</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
