import { memo, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Target, Calendar, TrendingUp } from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import { usePerformanceOptimization, useLazyLoad } from '../hooks/usePerformanceOptimization';
import HabitCard from './HabitCard';

// Мемоизированный компонент карточки привычки
const MemoizedHabitCard = memo(HabitCard);

// Мемоизированный компонент пустого состояния
const EmptyState = memo(({ onAddHabit }: { onAddHabit: () => void }) => {
  const { ref, isVisible } = useLazyLoad(0.1);
  
  return (
    <motion.div
      ref={ref}
      className="glass-effect p-12 rounded-2xl shadow-sm text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center mx-auto mb-6">
        <Target className="w-12 h-12 text-blue-600" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">
        Создайте свою первую привычку
      </h3>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        Начните свой путь к лучшей версии себя. Добавьте привычку и начните отслеживать свой прогресс.
      </p>
      <motion.button
        onClick={onAddHabit}
        className="btn-primary flex items-center space-x-2 mx-auto"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Plus className="w-5 h-5" />
        <span>Добавить привычку</span>
      </motion.button>
    </motion.div>
  );
});

// Мемоизированный компонент заголовка
const ListHeader = memo(({ 
  habitsCount, 
  onAddHabit 
}: { 
  habitsCount: number; 
  onAddHabit: () => void; 
}) => {
  const { } = usePerformanceOptimization();
  
  // Мемоизируем вычисления статистики
  const stats = useMemo(() => {
    if (habitsCount === 0) return null;
    
    return {
      today: new Date().toLocaleDateString('ru-RU', { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long' 
      }),
      habitsCount
    };
  }, [habitsCount]);
  
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
          <Target className="w-7 h-7 text-blue-600" />
          <span>Мои привычки</span>
        </h2>
        {stats && (
          <p className="text-gray-600 mt-1">
            {stats.habitsCount} {stats.habitsCount === 1 ? 'привычка' : 'привычек'} • {stats.today}
          </p>
        )}
      </div>
      {habitsCount > 0 && (
        <motion.button
          onClick={onAddHabit}
          className="btn-primary flex items-center space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="w-4 h-4" />
          <span>Добавить</span>
        </motion.button>
      )}
    </div>
  );
});

// Основной компонент списка привычек
interface OptimizedHabitListProps {
  onAddHabit: () => void;
}

const OptimizedHabitList = memo(({ onAddHabit }: OptimizedHabitListProps) => {
  const { state } = useHabits();
  const { optimizeListRendering, memoizedCalculations } = usePerformanceOptimization();
  
  // Мемоизируем оптимизированный список привычек
  const optimizedHabits = useMemo(() => {
    return optimizeListRendering(state.habits, 20); // Максимум 20 привычек для производительности
  }, [state.habits, optimizeListRendering]);
  
  // Мемоизируем вычисления статистики
  const stats = useMemo(() => {
    return memoizedCalculations.calculateStats(state.habits, state.records);
  }, [state.habits, state.records, memoizedCalculations]);
  
  // Мемоизируем обработчик добавления привычки
  const handleAddHabit = useCallback(() => {
    onAddHabit();
  }, [onAddHabit]);
  
  // Мемоизируем анимации
  const containerVariants = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }), []);
  
  const itemVariants = useMemo(() => ({
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }), []);
  
  if (state.habits.length === 0) {
    return <EmptyState onAddHabit={handleAddHabit} />;
  }
  
  return (
    <motion.div
      className="space-y-6"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <ListHeader 
        habitsCount={state.habits.length} 
        onAddHabit={handleAddHabit} 
      />
      
      {/* Быстрая статистика */}
      {stats && (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
          variants={itemVariants}
        >
          <div className="glass-effect p-4 rounded-xl">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Выполнено сегодня</p>
                <p className="text-xl font-bold text-gray-900">
                  {stats.completedToday}/{stats.totalHabits}
                </p>
              </div>
            </div>
          </div>
          
          <div className="glass-effect p-4 rounded-xl">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Процент выполнения</p>
                <p className="text-xl font-bold text-gray-900">
                  {stats.completionRate.toFixed(0)}%
                </p>
              </div>
            </div>
          </div>
          
          <div className="glass-effect p-4 rounded-xl">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Всего привычек</p>
                <p className="text-xl font-bold text-gray-900">
                  {stats.totalHabits}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Список привычек с виртуализацией */}
      <motion.div
        className="space-y-4"
        variants={containerVariants}
      >
        <AnimatePresence>
          {optimizedHabits.map((habit) => (
            <motion.div
              key={habit.id}
              variants={itemVariants}
              layout
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <MemoizedHabitCard habit={habit} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {/* Показать больше кнопка для больших списков */}
      {state.habits.length > 20 && (
        <motion.div
          className="text-center"
          variants={itemVariants}
        >
          <button className="btn-secondary">
            Показать все привычки ({state.habits.length})
          </button>
        </motion.div>
      )}
    </motion.div>
  );
});

OptimizedHabitList.displayName = 'OptimizedHabitList';

export default OptimizedHabitList;
