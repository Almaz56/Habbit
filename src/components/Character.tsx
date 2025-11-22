import { motion, AnimatePresence } from 'framer-motion';
import { useCharacter } from '../context/CharacterContext';
import { Trophy, Star, Crown, X } from 'lucide-react';

export default function Character() {
  console.log('🎭 Character: Рендеринг компонента');
  const { state, dismissLevelUp, dismissNewAchievements } = useCharacter();
  console.log('🎭 Character: Context загружен', { hasCharacter: !!state.character });

  if (!state.character) {
    return (
      <motion.div
        className="glass-effect p-6 rounded-2xl shadow-sm text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">🥚</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Создайте персонажа
        </h3>
        <p className="text-gray-600">
          Ваш AI-компаньон будет расти вместе с вами
        </p>
      </motion.div>
    );
  }

  const { character } = state;
  
  // Story 1.3: Use level and XP progress from state (calculated from userProgress)
  const currentLevel = state.level || character.level;
  const totalXP = state.totalXp || character.experience;
  const xpProgress = state.xpProgress || 0;
  const emotion = state.emotion || character.appearance.emotion || 'encouraging';
  
  // Calculate XP thresholds for display
  const thresholds = [0, 100, 250, 500, 1000];
  const currentThreshold = thresholds[currentLevel - 1] || 0;
  const nextThreshold = thresholds[currentLevel] || 1000;
  const expInCurrentLevel = totalXP - currentThreshold;
  const expToNext = nextThreshold - currentThreshold;
  
  // Emotion display configuration
  const emotionConfig = {
    happy: { icon: '😊', color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Радостный' },
    encouraging: { icon: '💪', color: 'text-blue-600', bg: 'bg-blue-100', label: 'Поддерживающий' },
    concerned: { icon: '🤔', color: 'text-orange-600', bg: 'bg-orange-100', label: 'Обеспокоенный' }
  };
  
  const currentEmotion = emotionConfig[emotion] || emotionConfig.encouraging;

  return (
    <div className="space-y-6">
      {/* Основная карточка персонажа */}
      <motion.div
        className="glass-effect p-6 rounded-2xl shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <motion.div
              className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
              style={{ backgroundColor: character.stage.color + '20' }}
              whileHover={{ scale: 1.1 }}
              animate={{ 
                rotate: [0, 5, -5, 0],
                transition: { duration: 2, repeat: Infinity, repeatDelay: 3 }
              }}
            >
              {character.appearance.avatar}
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{character.name}</h3>
              <p className="text-sm text-gray-600">{character.stage.name}</p>
              <div className="flex items-center space-x-2 mt-1 flex-wrap gap-1">
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                  Уровень {currentLevel}
                </span>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  {character.stage.emoji}
                </span>
                {/* Story 1.3: Emotion indicator */}
                <span className={`text-xs ${currentEmotion.bg} ${currentEmotion.color} px-2 py-1 rounded-full flex items-center space-x-1`}>
                  <span>{currentEmotion.icon}</span>
                  <span>{currentEmotion.label}</span>
                </span>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">{totalXP}</div>
            <div className="text-sm text-gray-600">XP</div>
          </div>
        </div>

        {/* Прогресс-бар уровня */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Прогресс до следующего уровня</span>
            <span className="text-sm text-gray-600">
              {Math.max(0, expInCurrentLevel)} / {expToNext} XP ({Math.round(xpProgress)}%)
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <motion.div
              className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Статистика */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">{character.stats.totalHabits}</div>
            <div className="text-xs text-gray-600">Привычек</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">{character.stats.currentStreak}</div>
            <div className="text-xs text-gray-600">Серия</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">{Math.round(character.stats.consistency)}%</div>
            <div className="text-xs text-gray-600">Последовательность</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">{character.stats.perfectDays}</div>
            <div className="text-xs text-gray-600">Идеальных дней</div>
          </div>
        </div>
      </motion.div>

      {/* Достижения */}
      <motion.div
        className="glass-effect p-6 rounded-2xl shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Trophy className="w-5 h-5 mr-2 text-yellow-600" />
          Достижения
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {character.achievements.map((achievement) => (
            <motion.div
              key={achievement.id}
              className={`p-3 rounded-lg border-2 transition-all ${
                achievement.unlocked
                  ? 'bg-green-50 border-green-200'
                  : 'bg-gray-50 border-gray-200'
              }`}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center space-x-3">
                <div className={`text-2xl ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <h4 className={`font-medium ${achievement.unlocked ? 'text-green-900' : 'text-gray-600'}`}>
                    {achievement.title}
                  </h4>
                  <p className={`text-sm ${achievement.unlocked ? 'text-green-700' : 'text-gray-500'}`}>
                    {achievement.description}
                  </p>
                  {achievement.unlocked && achievement.unlockedAt && (
                    <p className="text-xs text-green-600 mt-1">
                      Получено: {new Date(achievement.unlockedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
                {achievement.unlocked && (
                  <Star className="w-4 h-4 text-yellow-500" />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Уведомления */}
      <AnimatePresence>
        {/* Повышение уровня */}
        {state.levelUpNotification && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass-effect p-8 rounded-3xl shadow-xl max-w-md w-full text-center"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
            >
              <motion.div
                className="w-20 h-20 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center mx-auto mb-4"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ duration: 0.6 }}
              >
                <Crown className="w-10 h-10 text-white" />
              </motion.div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Поздравляем! 🎉
              </h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {state.levelUpNotification.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {state.levelUpNotification.description}
              </p>
              <p className="text-sm text-gray-500 mb-6">
                {state.levelUpNotification.rewards.message}
              </p>
              
              <motion.button
                onClick={dismissLevelUp}
                className="btn-primary w-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Продолжить
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {/* Новые достижения */}
        {state.newAchievements.length > 0 && (
          <motion.div
            className="fixed top-4 right-4 z-50"
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
          >
            <div className="glass-effect p-4 rounded-xl shadow-lg max-w-sm">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">Новое достижение!</h4>
                  <p className="text-sm text-gray-600">
                    {state.newAchievements[0].title}
                  </p>
                </div>
                <button
                  onClick={dismissNewAchievements}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
