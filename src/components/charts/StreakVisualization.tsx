import { motion } from 'framer-motion';
import { StreakVisualizationData } from '../../services/analyticsService';
import { Flame, Trophy } from 'lucide-react';

interface StreakVisualizationProps {
  data: StreakVisualizationData[];
  isLoading?: boolean;
}

// Story 1.6: Streak visualization component
export default function StreakVisualization({ data, isLoading }: StreakVisualizationProps) {
  if (isLoading) {
    return (
      <div className="glass-effect p-6 rounded-xl">
        <div className="h-48 bg-gray-100 rounded animate-pulse"></div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="glass-effect p-6 rounded-xl text-center">
        <p className="text-gray-500">Нет активных серий</p>
        <p className="text-sm text-gray-400 mt-2">Выполняйте привычки ежедневно, чтобы начать серию!</p>
      </div>
    );
  }

  const maxStreak = Math.max(...data.map(d => d.currentStreak), 1);

  return (
    <motion.div
      className="glass-effect p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center space-x-2 mb-4">
        <Flame className="w-5 h-5 text-orange-600" />
        <h3 className="text-lg font-semibold text-gray-900">Активные серии</h3>
      </div>

      <div className="space-y-3">
        {data.map((item, index) => {
          const currentPercentage = maxStreak > 0 ? (item.currentStreak / maxStreak) * 100 : 0;
          const longestPercentage = item.longestStreak > 0 && maxStreak > 0 
            ? (item.longestStreak / maxStreak) * 100 
            : 0;

          return (
            <motion.div
              key={item.habitId}
              className="p-4 bg-gray-50 rounded-lg border border-gray-200"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{item.habitName}</h4>
                <div className="flex items-center space-x-2">
                  {item.currentStreak >= 7 && (
                    <Trophy className="w-4 h-4 text-yellow-500" />
                  )}
                  <span className="text-sm font-bold text-orange-600">
                    {item.currentStreak} 🔥
                  </span>
                </div>
              </div>

              {/* Current streak bar */}
              <div className="mb-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-600">Текущая серия</span>
                  <span className="text-xs font-semibold text-gray-900">{item.currentStreak} дней</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className="bg-orange-500 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${currentPercentage}%` }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Longest streak bar */}
              {item.longestStreak > item.currentStreak && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">Рекорд</span>
                    <span className="text-xs font-semibold text-gray-900">{item.longestStreak} дней</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="bg-yellow-400 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${longestPercentage}%` }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                    />
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Summary */}
      {data.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Всего активных серий:</span>
            <span className="text-lg font-bold text-orange-600">{data.length}</span>
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm text-gray-600">Самая длинная серия:</span>
            <span className="text-lg font-bold text-gray-900">
              {Math.max(...data.map(d => d.currentStreak), 0)} дней
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
}

