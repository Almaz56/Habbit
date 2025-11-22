import { motion } from 'framer-motion';
import { 
  User, 
  Award, 
  TrendingUp, 
  Calendar, 
  Target,
  BarChart3,
  Sparkles,
  CheckCircle
} from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import { useCharacter } from '../context/CharacterContext';
import { useGamification } from '../context/GamificationContext';
import { memo, useMemo } from 'react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

const UserProfile = memo(function UserProfile() {
  const { state } = useHabits();
  const { state: characterState } = useCharacter();
  const { state: gamificationState } = useGamification();
  
  const character = characterState.character;
  const level = characterState.level;
  const totalXp = characterState.totalXp;
  const xpProgress = characterState.xpProgress;
  const badges = gamificationState.badges.filter(b => b.isUnlocked);

  // Статистика пользователя
  const stats = useMemo(() => {
    const totalHabits = state.habits.length;
    const totalRecords = state.records.length;
    const completedRecords = state.records.filter(r => r.completed).length;
    const completionRate = totalRecords > 0 
      ? Math.round((completedRecords / totalRecords) * 100) 
      : 0;
    
    // Самая длинная серия
    const longestStreak = Object.values(state.userProgress?.streaks || {}).reduce(
      (max, streak) => Math.max(max, streak.longestStreak || 0),
      0
    );

    // Дней использования
    const uniqueDates = new Set(state.records.map(r => r.date));
    const daysActive = uniqueDates.size;

    return {
      totalHabits,
      totalRecords,
      completedRecords,
      completionRate,
      longestStreak,
      daysActive,
    };
  }, [state.habits, state.records, state.userProgress]);

  // Дата регистрации (примерная - первая запись)
  const registrationDate = useMemo(() => {
    if (state.records.length === 0) return new Date();
    const dates = state.records.map(r => new Date(r.date));
    return new Date(Math.min(...dates.map(d => d.getTime())));
  }, [state.records]);

  return (
    <div className="pb-20 space-y-6">
      {/* Заголовок профиля */}
      <motion.div
        className="glass-effect p-6 rounded-2xl shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">Профиль</h2>
            <p className="text-sm text-gray-600">
              Уровень {level} • {totalXp} XP
            </p>
            <div className="mt-2">
              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                <span>Прогресс до следующего уровня</span>
                <span>{xpProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${xpProgress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Основная статистика */}
      <motion.div
        className="glass-effect p-6 rounded-2xl shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-primary-600" />
          <span>Статистика</span>
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="flex items-center space-x-2 mb-2">
              <Target className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-gray-600">Привычек</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalHabits}</p>
          </div>

          <div className="p-4 bg-green-50 rounded-xl border border-green-200">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm text-gray-600">Выполнено</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.completedRecords}</p>
          </div>

          <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-4 h-4 text-purple-600" />
              <span className="text-sm text-gray-600">Успешность</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.completionRate}%</p>
          </div>

          <div className="p-4 bg-orange-50 rounded-xl border border-orange-200">
            <div className="flex items-center space-x-2 mb-2">
              <Sparkles className="w-4 h-4 text-orange-600" />
              <span className="text-sm text-gray-600">Серия</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.longestStreak}</p>
            <p className="text-xs text-gray-500">дней</p>
          </div>
        </div>
      </motion.div>

      {/* Достижения */}
      <motion.div
        className="glass-effect p-6 rounded-2xl shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <Award className="w-5 h-5 text-primary-600" />
          <span>Достижения</span>
        </h3>
        
        <div className="space-y-3">
          {badges.length > 0 ? (
            <div className="grid grid-cols-3 gap-3">
              {badges.slice(0, 6).map((badge) => (
                <motion.div
                  key={badge.id}
                  className="p-3 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl border border-yellow-200 text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <p className="text-xs font-medium text-gray-700">{badge.name}</p>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 text-center py-4">
              Продолжайте выполнять привычки, чтобы получить достижения!
            </p>
          )}
        </div>
      </motion.div>

      {/* Информация о персонаже */}
      {character && (
        <motion.div
          className="glass-effect p-6 rounded-2xl shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-primary-600" />
            <span>Персонаж</span>
          </h3>
          
          <div className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl border border-primary-200">
            <div className="flex items-center space-x-4">
              <div className="text-4xl">{character.stage.emoji}</div>
              <div>
                <p className="font-semibold text-gray-900">{character.name}</p>
                <p className="text-sm text-gray-600">Этап: {character.stage.name}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {character.stage.description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Информация об аккаунте */}
      <motion.div
        className="glass-effect p-6 rounded-2xl shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-primary-600" />
          <span>Информация</span>
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span className="text-sm text-gray-600">Дней активности</span>
            <span className="font-semibold text-gray-900">{stats.daysActive}</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span className="text-sm text-gray-600">С нами с</span>
            <span className="font-semibold text-gray-900">
              {format(registrationDate, 'd MMMM yyyy', { locale: ru })}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
});

export default UserProfile;

