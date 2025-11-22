import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  Star, 
  Target, 
  Crown, 
  Medal, 
  Gift,
  CheckCircle,
  Lock,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { useGamification } from '../context/GamificationContext';
import { useCharacter } from '../context/CharacterContext';
import BadgeDisplay from './BadgeDisplay';

export default function GamificationHub() {
  console.log('🏆 GamificationHub: Рендеринг компонента');
  
  const {
    state, 
    equipTitle, 
    equipItem,
    getLeaderboard,
    getUnlockedBadges,
    getActiveChallenges,
    getAvailableQuests
  } = useGamification();
  
  const { state: characterState } = useCharacter();
  const [activeTab, setActiveTab] = useState<'badges' | 'challenges' | 'titles' | 'items' | 'quests' | 'leaderboard'>('badges');
  const [selectedLeaderboard, setSelectedLeaderboard] = useState<{ type: string; period: string } | null>(null);

  const tabs = [
    { id: 'badges', label: 'Бейджи', icon: Medal, count: getUnlockedBadges().length },
    { id: 'challenges', label: 'Челленджи', icon: Target, count: getActiveChallenges().length },
    { id: 'titles', label: 'Титулы', icon: Crown, count: state.titles.filter(t => t.isUnlocked).length },
    { id: 'items', label: 'Предметы', icon: Gift, count: state.specialItems.filter(i => i.isUnlocked).length },
    { id: 'quests', label: 'Квесты', icon: Star, count: getAvailableQuests().length },
    { id: 'leaderboard', label: 'Рейтинг', icon: TrendingUp, count: 0 }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-600 bg-gray-100';
      case 'rare': return 'text-blue-600 bg-blue-100';
      case 'epic': return 'text-purple-600 bg-purple-100';
      case 'legendary': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-300';
      case 'rare': return 'border-blue-300';
      case 'epic': return 'border-purple-300';
      case 'legendary': return 'border-yellow-300';
      default: return 'border-gray-300';
    }
  };

  const handleLeaderboardSelect = async (type: string, period: string) => {
    setSelectedLeaderboard({ type, period });
    await getLeaderboard(type, period);
  };

  return (
    <motion.div
      className="glass-effect p-6 rounded-2xl shadow-sm mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
          <Trophy className="w-7 h-7 text-yellow-600" />
          <span>Геймификация</span>
        </h2>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>Уровень {characterState.level}</span>
          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
          <span>{characterState.totalXp} XP</span>
        </div>
      </div>

      {/* Табы */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                  {tab.count}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Контент табов */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'badges' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Бейджи</h3>
                <div className="text-sm text-gray-600">
                  Разблокировано: {getUnlockedBadges().length} / {state.badges.length}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {state.badges.map((badge) => (
                  <BadgeDisplay
                    key={badge.id}
                    badge={badge}
                    unlocked={badge.isUnlocked}
                    progress={badge.progress}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'challenges' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Челленджи</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.challenges.map((challenge) => (
                  <motion.div
                    key={challenge.id}
                    className={`p-4 rounded-xl border-2 ${
                      challenge.isCompleted ? 'border-green-300 bg-green-50' : 'border-blue-300 bg-blue-50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-gray-900">{challenge.title}</h4>
                        <p className="text-sm text-gray-600">{challenge.description}</p>
                      </div>
                      {challenge.isCompleted && (
                        <CheckCircle className="w-6 h-6 text-green-500" />
                      )}
                    </div>
                    
                    <div className="space-y-2 mb-3">
                      {challenge.requirements.map((req, index) => (
                        <div key={index} className="text-xs text-gray-600">
                          • {req.description}
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        challenge.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                        challenge.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        challenge.difficulty === 'hard' ? 'bg-red-100 text-red-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {challenge.difficulty}
                      </span>
                      <span className="text-xs text-gray-500">
                        {challenge.participants} участников
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'titles' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Титулы</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {state.titles.map((title) => (
                  <motion.div
                    key={title.id}
                    className={`p-4 rounded-xl border-2 ${getRarityBorder(title.rarity)} ${
                      title.isUnlocked ? 'bg-white' : 'bg-gray-50'
                    } ${title.isEquipped ? 'ring-2 ring-blue-500' : ''}`}
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="text-2xl">{title.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{title.name}</h4>
                          {title.isUnlocked ? (
                            title.isEquipped ? (
                              <Crown className="w-5 h-5 text-yellow-500" />
                            ) : (
                              <CheckCircle className="w-5 h-5 text-green-500" />
                            )
                          ) : (
                            <Lock className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{title.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <span className={`text-xs px-2 py-1 rounded-full ${getRarityColor(title.rarity)}`}>
                            {title.rarity}
                          </span>
                          {title.isUnlocked && !title.isEquipped && (
                            <button
                              onClick={() => equipTitle(title.id)}
                              className="text-xs bg-blue-500 text-white px-3 py-1 rounded-full hover:bg-blue-600 transition-colors"
                            >
                              Надеть
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'items' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Предметы</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {state.specialItems.map((item) => (
                  <motion.div
                    key={item.id}
                    className={`p-4 rounded-xl border-2 ${getRarityBorder(item.rarity)} ${
                      item.isUnlocked ? 'bg-white' : 'bg-gray-50'
                    } ${item.isEquipped ? 'ring-2 ring-purple-500' : ''}`}
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="text-2xl">{item.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{item.name}</h4>
                          {item.isUnlocked ? (
                            item.isEquipped ? (
                              <Sparkles className="w-5 h-5 text-purple-500" />
                            ) : (
                              <CheckCircle className="w-5 h-5 text-green-500" />
                            )
                          ) : (
                            <Lock className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <span className={`text-xs px-2 py-1 rounded-full ${getRarityColor(item.rarity)}`}>
                            {item.rarity}
                          </span>
                          {item.isUnlocked && (
                            <button
                              onClick={() => equipItem(item.id)}
                              className={`text-xs px-3 py-1 rounded-full transition-colors ${
                                item.isEquipped 
                                  ? 'bg-purple-500 text-white hover:bg-purple-600' 
                                  : 'bg-gray-500 text-white hover:bg-gray-600'
                              }`}
                            >
                              {item.isEquipped ? 'Снято' : 'Надеть'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'quests' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Квесты</h3>
              <div className="grid grid-cols-1 gap-4">
                {state.quests.map((quest) => (
                  <motion.div
                    key={quest.id}
                    className={`p-4 rounded-xl border-2 ${
                      quest.isCompleted ? 'border-green-300 bg-green-50' : 'border-blue-300 bg-blue-50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-gray-900">{quest.title}</h4>
                        <p className="text-sm text-gray-600">{quest.description}</p>
                      </div>
                      {quest.isCompleted && (
                        <CheckCircle className="w-6 h-6 text-green-500" />
                      )}
                    </div>
                    
                    <div className="space-y-2 mb-3">
                      {quest.objectives.map((objective) => (
                        <div key={objective.id} className="flex items-center space-x-2">
                          {objective.isCompleted ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
                          )}
                          <span className="text-sm text-gray-600">{objective.description}</span>
                          <span className="text-xs text-gray-500">
                            ({objective.current}/{objective.target})
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${quest.progress}%` }}
                      ></div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {quest.progress.toFixed(0)}% выполнено
                      </span>
                      <div className="flex space-x-2">
                        {quest.rewards.map((reward, index) => (
                          <span key={index} className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                            {reward.description}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'leaderboard' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Рейтинг</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[
                  { type: 'xp', period: 'weekly', label: 'XP за неделю' },
                  { type: 'streaks', period: 'weekly', label: 'Серии за неделю' },
                  { type: 'habits', period: 'monthly', label: 'Привычки за месяц' },
                  { type: 'challenges', period: 'monthly', label: 'Челленджи за месяц' }
                ].map((board) => (
                  <motion.button
                    key={`${board.type}_${board.period}`}
                    onClick={() => handleLeaderboardSelect(board.type, board.period)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedLeaderboard?.type === board.type && selectedLeaderboard?.period === board.period
                        ? 'border-blue-300 bg-blue-50'
                        : 'border-gray-300 bg-white hover:bg-gray-50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="text-center">
                      <TrendingUp className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                      <p className="text-sm font-medium text-gray-900">{board.label}</p>
                    </div>
                  </motion.button>
                ))}
              </div>

              {selectedLeaderboard && (
                <motion.div
                  className="bg-white rounded-xl border-2 border-gray-200 p-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h4 className="font-medium text-gray-900 mb-4">
                    Рейтинг: {selectedLeaderboard.type} - {selectedLeaderboard.period}
                  </h4>
                  
                  <div className="space-y-3">
                    {state.leaderboards
                      .find(l => l.type === selectedLeaderboard.type && l.period === selectedLeaderboard.period)
                      ?.entries.map((entry) => (
                        <div
                          key={entry.userId}
                          className={`flex items-center space-x-3 p-3 rounded-lg ${
                            entry.isCurrentUser ? 'bg-blue-50 border-2 border-blue-300' : 'bg-gray-50'
                          }`}
                        >
                          <div className="text-2xl font-bold text-gray-600">#{entry.rank}</div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-gray-900">{entry.username}</span>
                              {entry.badge && <span className="text-lg">{entry.badge}</span>}
                              {entry.isCurrentUser && (
                                <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded-full">
                                  Вы
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-gray-900">{entry.score}</div>
                            <div className="text-xs text-gray-500">очков</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
