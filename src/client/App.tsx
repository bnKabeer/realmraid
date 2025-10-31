import { useState } from 'react';
import { RealmRaid } from './components/RealmRaid';

export const App = () => {
  const [gameStarted, setGameStarted] = useState(false);

  if (gameStarted) {
    return <RealmRaid />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
      {/* Splash Screen */}
      <div className="text-center max-w-2xl mx-auto p-8">
        {/* Logo and Title */}
        <div className="mb-8">
          <div className="text-6xl mb-4">⚔️</div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent mb-4">
            RealmRaid
          </h1>
          <p className="text-xl text-blue-200 font-semibold">
            Unite your realm. Raid the Redditverse.
          </p>
        </div>

        {/* Game Description */}
        <div className="bg-black bg-opacity-30 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">🏰 Transform Your Community</h2>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-blue-800 bg-opacity-50 p-4 rounded">
              <div className="text-2xl mb-2">🎯</div>
              <h3 className="font-bold text-blue-200 mb-2">Complete Quests</h3>
              <p className="text-blue-100">
                Answer trivia, create memes, and engage with your community
              </p>
            </div>
            <div className="bg-purple-800 bg-opacity-50 p-4 rounded">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-bold text-purple-200 mb-2">Earn Karma Power</h3>
              <p className="text-purple-100">
                Build your realm's strength and climb the leaderboards
              </p>
            </div>
            <div className="bg-green-800 bg-opacity-50 p-4 rounded">
              <div className="text-2xl mb-2">🏆</div>
              <h3 className="font-bold text-green-200 mb-2">Dominate Realms</h3>
              <p className="text-green-100">Compete with other subreddits for ultimate glory</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-yellow-400 mb-4">🌟 Game Features</h3>
          <div className="grid md:grid-cols-2 gap-3 text-left">
            <div className="flex items-center gap-3 text-white">
              <span className="text-xl">🧠</span>
              <span>Knowledge Raids & Trivia Challenges</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <span className="text-xl">😂</span>
              <span>Meme Wars & Creative Contests</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <span className="text-xl">📊</span>
              <span>Real-time Leaderboards</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <span className="text-xl">🎖️</span>
              <span>Collectible Badges & Rewards</span>
            </div>
          </div>
        </div>

        {/* Play Button */}
        <button
          onClick={() => setGameStarted(true)}
          className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 animate-pulse"
        >
          🚀 Enter the Realm
        </button>

        {/* Footer */}
        <div className="mt-8 text-sm text-blue-300">
          <p>Built for Reddit • Powered by Devvit • Enhanced by Kiro AI</p>
        </div>
      </div>
    </div>
  );
};
