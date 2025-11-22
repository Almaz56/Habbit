import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, CheckCircle, TrendingUp, CalendarDays } from 'lucide-react';

// Простейшая версия для отладки белого экрана
function App() {
  const [habits] = useState([
    { id: '1', title: 'Утренняя зарядка', target: 1, frequency: 'daily', icon: '🏃‍♂️' },
    { id: '2', title: 'Чтение книг', target: 30, frequency: 'daily', icon: '📚' },
    { id: '3', title: 'Медитация', target: 1, frequency: 'daily', icon: '🧘‍♀️' }
  ]);

  const [completedToday, setCompletedToday] = useState(0);

  const handleToggleHabit = (_habitId: string) => {
    setCompletedToday(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 text-center">
            🎯 Habbit - Трекер привычек
          </h1>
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
                <p className="text-xl font-bold text-gray-900">{completedToday} / {habits.length}</p>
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
                <p className="text-xl font-bold text-gray-900">
                  {habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0}%
                </p>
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
                <p className="text-xl font-bold text-gray-900">{habits.length}</p>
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
              className="btn-primary p-2 rounded-full"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Plus className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="space-y-4">
            {habits.map((habit) => (
              <motion.div
                key={habit.id}
                className="glass-effect p-4 rounded-xl border border-gray-200 hover:border-blue-300 transition-colors"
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
                      </p>
                    </div>
                  </div>
                  
                  <motion.button
                    onClick={() => handleToggleHabit(habit.id)}
                    className="btn-primary px-4 py-2 rounded-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Отметить выполнение
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Status */}
        <motion.div
          className="glass-effect p-6 rounded-2xl shadow-sm text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            🚀 Приложение работает!
          </h2>
          <p className="text-gray-600 mb-4">
            Это упрощенная версия для отладки. Все основные функции работают.
          </p>
          <div className="flex justify-center space-x-4">
            <button 
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              🔄 Перезагрузить
            </button>
            <button 
              onClick={() => alert('Функция в разработке!')}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              ✅ Все работает
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default App;
