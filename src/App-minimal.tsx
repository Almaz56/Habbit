import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, CheckCircle, TrendingUp, CalendarDays, Trash2 } from 'lucide-react';

// Минимальная версия с localStorage
interface Habit {
  id: string;
  title: string;
  target: number;
  frequency: 'daily' | 'weekly' | 'monthly';
  icon: string;
  createdAt: Date;
}

interface HabitRecord {
  id: string;
  habitId: string;
  date: string;
  completed: boolean;
  value: number;
}

function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [records, setRecords] = useState<HabitRecord[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newHabit, setNewHabit] = useState({ title: '', target: 1, frequency: 'daily' as const, icon: '🎯' });

  // Загрузка данных из localStorage
  useEffect(() => {
    const savedHabits = localStorage.getItem('habits');
    const savedRecords = localStorage.getItem('habitRecords');
    
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
    }
    if (savedRecords) {
      setRecords(JSON.parse(savedRecords));
    }
  }, []);

  // Сохранение данных в localStorage
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('habitRecords', JSON.stringify(records));
  }, [records]);

  const addHabit = () => {
    if (!newHabit.title.trim()) return;
    
    const habit: Habit = {
      id: Date.now().toString(),
      title: newHabit.title,
      target: newHabit.target,
      frequency: newHabit.frequency,
      icon: newHabit.icon,
      createdAt: new Date()
    };
    
    setHabits([...habits, habit]);
    setNewHabit({ title: '', target: 1, frequency: 'daily', icon: '🎯' });
    setShowAddModal(false);
  };

  const toggleHabit = (habitId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const existingRecord = records.find(r => r.habitId === habitId && r.date === today);
    
    if (existingRecord) {
      // Уже выполнено сегодня
      return;
    }
    
    const record: HabitRecord = {
      id: Date.now().toString(),
      habitId,
      date: today,
      completed: true,
      value: 1
    };
    
    setRecords([...records, record]);
  };

  const deleteHabit = (habitId: string) => {
    setHabits(habits.filter(h => h.id !== habitId));
    setRecords(records.filter(r => r.habitId !== habitId));
  };

  const isHabitDoneToday = (habitId: string) => {
    const today = new Date().toISOString().split('T')[0];
    return records.some(r => r.habitId === habitId && r.date === today && r.completed);
  };

  const getHabitProgress = (habitId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const todayRecords = records.filter(r => r.habitId === habitId && r.date === today);
    return todayRecords.reduce((sum, r) => sum + r.value, 0);
  };

  const completedToday = records.filter(r => {
    const today = new Date().toISOString().split('T')[0];
    return r.date === today && r.completed;
  }).length;

  const totalHabits = habits.length;
  const completionPercentage = totalHabits > 0 ? (completedToday / totalHabits) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">
              🎯 Habbit
            </h1>
            <motion.button
              onClick={() => setShowAddModal(true)}
              className="btn-primary p-3 rounded-full"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Plus className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Dashboard */}
        <motion.div
          className="glass-effect p-6 rounded-2xl shadow-sm mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Дашборд</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <motion.div
              className="glass-effect p-4 rounded-xl flex items-center space-x-4 border border-blue-200"
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-3 bg-blue-100 rounded-full">
                <CheckCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Выполнено сегодня</p>
                <p className="text-xl font-bold text-gray-900">{completedToday} / {totalHabits}</p>
              </div>
            </motion.div>

            <motion.div
              className="glass-effect p-4 rounded-xl flex items-center space-x-4 border border-green-200"
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-3 bg-green-100 rounded-full">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Прогресс сегодня</p>
                <p className="text-xl font-bold text-gray-900">{completionPercentage.toFixed(0)}%</p>
              </div>
            </motion.div>

            <motion.div
              className="glass-effect p-4 rounded-xl flex items-center space-x-4 border border-purple-200"
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-3 bg-purple-100 rounded-full">
                <CalendarDays className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Всего привычек</p>
                <p className="text-xl font-bold text-gray-900">{totalHabits}</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Habits List */}
        <motion.div
          className="glass-effect p-6 rounded-2xl shadow-sm mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Мои привычки</h2>
            <motion.button
              onClick={() => setShowAddModal(true)}
              className="btn-primary p-2 rounded-full"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Plus className="w-5 h-5" />
            </motion.button>
          </div>

          {habits.length === 0 ? (
            <motion.div
              className="glass-effect p-8 rounded-2xl shadow-sm text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Начните отслеживать свои привычки!
              </h3>
              <p className="text-gray-600 mb-6">
                Добавьте свою первую привычку, чтобы начать путь к самосовершенствованию.
              </p>
              <motion.button
                onClick={() => setShowAddModal(true)}
                className="btn-primary flex items-center space-x-2 mx-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus className="w-4 h-4" />
                <span>Добавить привычку</span>
              </motion.button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {habits.map((habit) => {
                const isDone = isHabitDoneToday(habit.id);
                const progress = getHabitProgress(habit.id);
                
                return (
                  <motion.div
                    key={habit.id}
                    className={`glass-effect p-4 rounded-xl border transition-all ${
                      isDone ? 'border-green-300 bg-green-50' : 'border-gray-200 hover:border-blue-300'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className="text-3xl">{habit.icon}</span>
                        <div>
                          <h3 className="font-semibold text-gray-900">{habit.title}</h3>
                          <p className="text-sm text-gray-600">
                            {habit.frequency === 'daily' && 'Ежедневно'}
                            {habit.frequency === 'weekly' && 'Еженедельно'}
                            {habit.frequency === 'monthly' && 'Ежемесячно'}
                            {habit.target > 1 && ` • ${progress}/${habit.target} в день`}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <motion.button
                          onClick={() => toggleHabit(habit.id)}
                          disabled={isDone}
                          className={`px-4 py-2 rounded-lg transition-colors ${
                            isDone 
                              ? 'bg-green-500 text-white cursor-not-allowed opacity-75' 
                              : 'btn-primary'
                          }`}
                          whileHover={!isDone ? { scale: 1.05 } : {}}
                          whileTap={!isDone ? { scale: 0.95 } : {}}
                        >
                          {isDone ? 'Выполнено' : 'Отметить выполнение'}
                        </motion.button>
                        
                        <motion.button
                          onClick={() => deleteHabit(habit.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </main>

      {/* Add Habit Modal */}
      {showAddModal && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowAddModal(false)}
        >
          <motion.div
            className="glass-effect p-8 rounded-3xl shadow-xl w-full max-w-md"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Добавить привычку</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Название привычки
                </label>
                <input
                  type="text"
                  value={newHabit.title}
                  onChange={(e) => setNewHabit({...newHabit, title: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Например: Утренняя зарядка"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Цель в день
                </label>
                <input
                  type="number"
                  min="1"
                  value={newHabit.target}
                  onChange={(e) => setNewHabit({...newHabit, target: parseInt(e.target.value) || 1})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Частота
                </label>
                <select
                  value={newHabit.frequency}
                  onChange={(e) => setNewHabit({...newHabit, frequency: e.target.value as any})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="daily">Ежедневно</option>
                  <option value="weekly">Еженедельно</option>
                  <option value="monthly">Ежемесячно</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Иконка
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {['🎯', '🏃‍♂️', '📚', '🧘‍♀️', '💧', '🥗', '💪', '🌅', '📝', '🎵', '🏋️‍♀️', '🧠'].map(icon => (
                    <button
                      key={icon}
                      onClick={() => setNewHabit({...newHabit, icon})}
                      className={`p-3 text-2xl rounded-lg border-2 transition-colors ${
                        newHabit.icon === icon ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Отмена
              </button>
              <button
                onClick={addHabit}
                className="btn-primary px-6 py-2 rounded-lg"
              >
                Добавить
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default App;
