import { motion } from 'framer-motion';
import { Plus, Target } from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import HabitCard from './HabitCard';
import { memo, useCallback } from 'react';

interface SimpleHabitListProps {
  onAddHabit: () => void;
}

const SimpleHabitList = memo(function SimpleHabitList({ onAddHabit }: SimpleHabitListProps) {
  const { state } = useHabits();

  return (
    <motion.div
      className="glass-effect p-6 rounded-2xl shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Мои привычки</h2>
        <motion.button
          onClick={onAddHabit}
          className="btn-primary flex items-center space-x-2 px-4 py-2 rounded-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="w-5 h-5" />
          <span>Добавить привычку</span>
        </motion.button>
      </div>

      {state.habits.length === 0 ? (
        <motion.div
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Пока нет привычек
          </h3>
          <p className="text-gray-600 mb-6">
            Добавьте свою первую привычку, чтобы начать отслеживать прогресс
          </p>
          <motion.button
            onClick={onAddHabit}
            className="btn-primary px-6 py-3 rounded-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Создать первую привычку
          </motion.button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.habits.map((habit) => (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <HabitCard habit={habit} />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
});

export default SimpleHabitList;
