import { motion } from 'framer-motion';
import { useHabits } from '../context/HabitContext';
import { useCharacter } from '../context/CharacterContext';
import { useGamification } from '../context/GamificationContext';
import { format } from 'date-fns';
import { CheckCircle, Circle, MoreVertical, Trash2, Edit, Flame } from 'lucide-react';
import { useState, useMemo, memo, useCallback } from 'react';
import { Habit } from '../types/habit';

interface HabitCardProps {
  habit: Habit;
}

const HabitCard = memo(function HabitCard({ habit }: HabitCardProps) {
  const { isHabitCompleted, toggleHabitRecord, deleteHabit, addNotification, getHabitProgress, isHabitDoneToday, state } = useHabits();
  const { state: gamificationState } = useGamification();
  const [showMenu, setShowMenu] = useState(false);
  const today = format(new Date(), 'yyyy-MM-dd');
  const isCompleted = isHabitCompleted(habit.id, today);
  const isDoneToday = isHabitDoneToday(habit.id, today);
  const progress = getHabitProgress(habit.id, today);

  // Вычисляем текущую серию для этой привычки
  const currentStreak = useMemo(() => {
    const habitRecords = state.records
      .filter(r => r.habitId === habit.id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    if (habitRecords.length === 0) return 0;
    
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < habitRecords.length; i++) {
      const recordDate = new Date(habitRecords[i].date);
      recordDate.setHours(0, 0, 0, 0);
      
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);
      
      if (recordDate.getTime() === expectedDate.getTime()) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  }, [state.records, habit.id]);

  const handleToggle = useCallback(() => {
    // Если привычка уже была выполнена сегодня, не выполняем действие
    if (isDoneToday) {
      return;
    }
    
    toggleHabitRecord(habit.id, today);
    
    // XP уже начисляется автоматически в HabitContext, поэтому здесь только уведомление
    if (habit.target > 1) {
      addNotification({
        type: 'info',
        title: 'Прогресс!',
        message: `Привычка "${habit.title}": 1/${habit.target} (+10 XP)`,
      });
    } else {
      addNotification({
        type: 'success',
        title: 'Отлично!',
        message: `Привычка "${habit.title}" выполнена! (+10 XP)`,
      });
    }
  }, [isDoneToday, toggleHabitRecord, habit.id, today, habit.target, habit.title, addNotification]);

  const handleDelete = useCallback(() => {
    if (window.confirm('Вы уверены, что хотите удалить эту привычку?')) {
      deleteHabit(habit.id);
      addNotification({
        type: 'info',
        title: 'Привычка удалена',
        message: `"${habit.title}" была удалена из вашего списка.`,
      });
    }
    setShowMenu(false);
  }, [habit.id, habit.title, deleteHabit, addNotification]);

  const getFrequencyText = () => {
    switch (habit.frequency) {
      case 'daily':
        return 'Ежедневно';
      case 'weekly':
        return 'Еженедельно';
      case 'monthly':
        return 'Ежемесячно';
      default:
        return 'Ежедневно';
    }
  };

  return (
    <motion.div
      className="bg-white rounded-2xl p-6 relative shadow-lg border border-gray-200"
      style={{ 
        minHeight: '200px'
      }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      {/* Меню действий */}
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
        
        {showMenu && (
          <motion.div
            className="absolute right-0 top-8 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <button
              onClick={() => setShowMenu(false)}
              className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full"
            >
              <Edit className="w-4 h-4" />
              <span>Редактировать</span>
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full"
            >
              <Trash2 className="w-4 h-4" />
              <span>Удалить</span>
            </button>
          </motion.div>
        )}
      </div>

      {/* Иконка и цвет */}
      <div className="flex items-center space-x-4 mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
          style={{ backgroundColor: habit.color }}
        >
          <span className="text-xl">{habit.icon}</span>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{habit.title}</h3>
          <p className="text-sm text-gray-600">{getFrequencyText()}</p>
        </div>
      </div>

      {/* Описание */}
      {habit.description && (
        <p className="text-gray-600 text-sm mb-4">{habit.description}</p>
      )}

      {/* Серия (Streak) */}
      {currentStreak > 0 && (
        <div className="mb-4 flex items-center space-x-2">
          <Flame className="w-5 h-5 text-orange-500" />
          <span className="text-sm font-medium text-orange-600">
            Серия: <span className="font-bold">{currentStreak}</span> {currentStreak === 1 ? 'день' : currentStreak < 5 ? 'дня' : 'дней'}
          </span>
        </div>
      )}

      {/* Цель */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Прогресс</span>
          {habit.target > 1 ? (
            <span className="text-sm text-gray-600">
              {progress.value} / {habit.target} {habit.frequency === 'daily' ? 'в день' : habit.frequency === 'weekly' ? 'в неделю' : 'в месяц'}
            </span>
          ) : (
            <span className="text-sm text-gray-600">
              {habit.frequency === 'daily' ? 'Ежедневно' : habit.frequency === 'weekly' ? 'Еженедельно' : 'Ежемесячно'}
            </span>
          )}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all duration-300"
            style={{
              backgroundColor: habit.color,
              width: habit.target > 1 ? `${Math.min((progress.value / habit.target) * 100, 100)}%` : (isCompleted ? '100%' : '0%')
            }}
          />
        </div>
      </div>

      {/* Кнопка выполнения */}
      <motion.button
        onClick={handleToggle}
        disabled={isDoneToday}
        className={`w-full py-3 px-4 rounded-xl font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
          isDoneToday
            ? 'bg-green-100 text-green-700 border-2 border-green-200 cursor-not-allowed opacity-75'
            : 'bg-gray-100 text-gray-700 border-2 border-gray-200 hover:bg-gray-200'
        }`}
        whileHover={isDoneToday ? {} : { scale: 1.02 }}
        whileTap={isDoneToday ? {} : { scale: 0.98 }}
      >
        {isDoneToday ? (
          <>
            <CheckCircle className="w-5 h-5" />
            <span>
              {habit.target > 1 ? `Выполнено (${progress.value}/${habit.target})` : 'Выполнено'}
            </span>
          </>
        ) : (
          <>
            <Circle className="w-5 h-5" />
            <span>
              {habit.target > 1 ? `Отметить выполнение (${progress.value}/${habit.target})` : 'Отметить выполнение'}
            </span>
          </>
        )        }
      </motion.button>
    </motion.div>
  );
});

export default HabitCard;
