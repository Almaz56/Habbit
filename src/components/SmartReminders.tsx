import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReminders } from '../context/ReminderContext';
import { useHabits } from '../context/HabitContext';
import { Bell, Settings, Clock, Sun, Moon, Zap, CheckCircle, AlertCircle, X, Plus, Edit2 } from 'lucide-react';

export default function SmartReminders() {
  const { 
    state, 
    createSmartReminders, 
    updateSettings, 
    markReminderCompleted,
    // Story 1.7: Simple reminder functions
    createReminder,
    updateReminder,
    deleteReminder,
    toggleReminder,
    requestNotificationPermission,
    scheduleReminderNotifications
  } = useReminders();
  const { state: habitState } = useHabits();
  const [showSettings, setShowSettings] = useState(false);
  const [editingReminder, setEditingReminder] = useState<string | null>(null);
  const [editingTime, setEditingTime] = useState<string>('');

  const handleCreateReminders = async () => {
    console.log('🔔 Создание напоминаний для привычек:', habitState.habits);
    if (habitState.habits.length === 0) {
      alert('Сначала добавьте привычки!');
      return;
    }
    await createSmartReminders(habitState.habits);
  };

  const handleToggleReminder = (reminderId: string) => {
    markReminderCompleted(reminderId);
  };

  const getReminderIcon = (type: string) => {
    switch (type) {
      case 'morning': return <Sun className="w-4 h-4" />;
      case 'evening': return <Moon className="w-4 h-4" />;
      case 'work': return <Clock className="w-4 h-4" />;
      case 'health': return <Zap className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'border-red-200 bg-red-50';
      case 'high': return 'border-orange-200 bg-orange-50';
      case 'medium': return 'border-blue-200 bg-blue-50';
      case 'low': return 'border-gray-200 bg-gray-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600';
      case 'sent': return 'text-blue-600';
      case 'pending': return 'text-gray-600';
      case 'dismissed': return 'text-gray-400';
      default: return 'text-gray-600';
    }
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Заголовок с настройками */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
            <Bell className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Умные напоминания</h2>
            <p className="text-sm text-gray-600">Персонализированные уведомления</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <motion.button
            onClick={handleCreateReminders}
            className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Zap className="w-4 h-4 inline mr-1" />
            Создать
          </motion.button>
          
          <motion.button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Settings className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* Настройки */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            className="glass-effect p-6 rounded-2xl shadow-sm"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Настройки напоминаний</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Включить напоминания</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.settings.enabled}
                    onChange={(e) => updateSettings({ enabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Умное время</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.settings.smartTiming}
                    onChange={(e) => updateSettings({ smartTiming: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Учитывать контекст</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.settings.contextAware}
                    onChange={(e) => updateSettings({ contextAware: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Самообучение</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.settings.adaptive}
                    onChange={(e) => updateSettings({ adaptive: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Состояние загрузки */}
      {state.isLoading && (
        <motion.div
          className="glass-effect p-6 rounded-2xl shadow-sm text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Создание умных напоминаний...
          </h3>
          <p className="text-gray-600">
            AI анализирует ваши привычки и создает персонализированные напоминания
          </p>
        </motion.div>
      )}

      {/* Список напоминаний */}
      {!state.isLoading && state.todayReminders.length > 0 ? (
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {state.todayReminders.map((reminder, index) => (
            <motion.div
              key={reminder.id}
              className={`p-4 rounded-xl border-2 transition-all ${getPriorityColor(reminder.priority)}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    {getReminderIcon(reminder.type)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{reminder.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{reminder.message}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-xs text-gray-500">
                        {reminder.scheduledFor.toLocaleTimeString()}
                      </span>
                      <span className={`text-xs font-medium ${getStatusColor(reminder.status)}`}>
                        {reminder.status === 'pending' && 'Ожидает'}
                        {reminder.status === 'sent' && 'Отправлено'}
                        {reminder.status === 'completed' && 'Выполнено'}
                        {reminder.status === 'dismissed' && 'Отклонено'}
                      </span>
                    </div>
                  </div>
                </div>
                
                {reminder.status === 'sent' && (
                  <motion.button
                    onClick={() => handleToggleReminder(reminder.id)}
                    className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <CheckCircle className="w-5 h-5" />
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : !state.isLoading ? (
        <motion.div
          className="glass-effect p-8 rounded-2xl shadow-sm text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
            <Bell className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Создайте умные напоминания
          </h3>
          <p className="text-gray-600 mb-4">
            AI проанализирует ваши привычки и создаст персонализированные напоминания
          </p>
          <motion.button
            onClick={handleCreateReminders}
            className="btn-primary flex items-center space-x-2 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Zap className="w-4 h-4" />
            <span>Создать напоминания</span>
          </motion.button>
        </motion.div>
      ) : null}

      {/* Story 1.7: Simple Reminders with Optimal Time */}
      <div className="glass-effect p-6 rounded-2xl shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Напоминания с оптимальным временем</h3>
            <p className="text-sm text-gray-600">Напоминания на основе ваших паттернов выполнения</p>
          </div>
          {state.notificationPermission !== 'granted' && (
            <motion.button
              onClick={async () => {
                const permission = await requestNotificationPermission();
                if (permission === 'granted') {
                  scheduleReminderNotifications();
                }
              }}
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Bell className="w-4 h-4 inline mr-1" />
              Разрешить уведомления
            </motion.button>
          )}
        </div>

        {/* Notification permission status */}
        {state.notificationPermission === 'denied' && (
          <motion.div
            className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start space-x-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-yellow-800">Уведомления отключены</p>
              <p className="text-xs text-yellow-700 mt-1">
                Разрешите уведомления в настройках браузера, чтобы получать напоминания
              </p>
            </div>
          </motion.div>
        )}

        {/* Reminders list */}
        {state.simpleReminders.length > 0 ? (
          <div className="space-y-3">
            {state.simpleReminders.map((reminder) => {
              const habit = habitState.habits.find(h => h.id === reminder.habitId);
              if (!habit) return null;

              const isEditing = editingReminder === reminder.id;

              return (
                <motion.div
                  key={reminder.id}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ backgroundColor: habit.color + '20' }}>
                          {habit.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{habit.title}</h4>
                          {isEditing ? (
                            <div className="flex items-center space-x-2 mt-2">
                              <input
                                type="time"
                                value={editingTime || reminder.time}
                                onChange={(e) => setEditingTime(e.target.value)}
                                className="px-2 py-1 border border-gray-300 rounded text-sm"
                              />
                              <motion.button
                                onClick={() => {
                                  if (editingTime) {
                                    updateReminder({ ...reminder, time: editingTime, type: 'user-selected', updatedAt: new Date() });
                                  }
                                  setEditingReminder(null);
                                  setEditingTime('');
                                }}
                                className="px-2 py-1 bg-green-500 text-white rounded text-xs"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                Сохранить
                              </motion.button>
                              <motion.button
                                onClick={() => {
                                  setEditingReminder(null);
                                  setEditingTime('');
                                }}
                                className="px-2 py-1 bg-gray-300 text-gray-700 rounded text-xs"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                Отмена
                              </motion.button>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-4 mt-1">
                              <div className="flex items-center space-x-1 text-sm text-gray-600">
                                <Clock className="w-4 h-4" />
                                <span className="font-medium">{reminder.time}</span>
                                {reminder.type === 'optimal' && reminder.optimalTime && (
                                  <span className="text-xs text-gray-500">
                                    (оптимальное: {reminder.optimalTime})
                                  </span>
                                )}
                              </div>
                              {reminder.type === 'optimal' && (
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                  Оптимальное время
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {!isEditing && (
                        <>
                          <motion.button
                            onClick={() => {
                              setEditingReminder(reminder.id);
                              setEditingTime(reminder.time);
                            }}
                            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Edit2 className="w-4 h-4" />
                          </motion.button>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={reminder.enabled}
                              onChange={() => toggleReminder(reminder.id)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                          </label>
                          <motion.button
                            onClick={() => deleteReminder(reminder.id)}
                            className="p-2 text-red-400 hover:text-red-600 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <X className="w-4 h-4" />
                          </motion.button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8">
            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600 mb-4">Нет настроенных напоминаний</p>
            <motion.button
              onClick={() => {
                // Create reminders for all habits
                habitState.habits.forEach(habit => {
                  const existingReminder = state.simpleReminders.find(r => r.habitId === habit.id);
                  if (!existingReminder) {
                    createReminder(habit.id);
                  }
                });
              }}
              className="btn-primary flex items-center space-x-2 mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-4 h-4" />
              <span>Создать напоминания для всех привычек</span>
            </motion.button>
          </div>
        )}

        {/* Add reminder for specific habit */}
        {habitState.habits.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Добавить напоминание для привычки:</p>
            <div className="flex flex-wrap gap-2">
              {habitState.habits
                .filter(habit => !state.simpleReminders.find(r => r.habitId === habit.id))
                .map(habit => (
                  <motion.button
                    key={habit.id}
                    onClick={() => createReminder(habit.id)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm flex items-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span style={{ color: habit.color }}>{habit.icon}</span>
                    <span>{habit.title}</span>
                  </motion.button>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Контекстная информация */}
      {state.context && (
        <motion.div
          className="glass-effect p-4 rounded-xl shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h4 className="text-sm font-medium text-gray-900 mb-2">Текущий контекст</h4>
          <div className="flex items-center space-x-4 text-xs text-gray-600">
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{state.context.time.toLocaleTimeString()}</span>
            </div>
            {state.context.mood && (
              <div className="flex items-center space-x-1">
                <span>😊</span>
                <span>{state.context.mood}</span>
              </div>
            )}
            {state.context.activity && (
              <div className="flex items-center space-x-1">
                <Zap className="w-3 h-3" />
                <span>{state.context.activity}</span>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
