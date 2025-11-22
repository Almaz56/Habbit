import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Bell, 
  Settings, 
  CheckCircle,
  X,
  Smartphone,
  MessageSquare,
  Zap
} from 'lucide-react';
import { useTelegram } from '../context/TelegramContext';

export default function TelegramSettings() {
  const { 
    state, 
    sendNotification, 
    updateNotificationSettings,
    showAlert,
    hapticFeedback 
  } = useTelegram();
  
  const [showSettings, setShowSettings] = useState(false);
  const [testMessage, setTestMessage] = useState('');

  const handleTestNotification = async () => {
    if (!testMessage.trim()) {
      showAlert('Введите сообщение для тестирования');
      return;
    }

    const success = await sendNotification(testMessage);
    if (success) {
      showAlert('✅ Уведомление отправлено!');
      hapticFeedback('notification');
      setTestMessage('');
    } else {
      showAlert('❌ Ошибка отправки уведомления');
    }
  };

  const handleToggleNotifications = () => {
    updateNotificationSettings({ enabled: !state.notifications.enabled });
    hapticFeedback('selection');
  };

  const handleToggleReminders = () => {
    updateNotificationSettings({ reminders: !state.notifications.reminders });
    hapticFeedback('selection');
  };

  const handleToggleAchievements = () => {
    updateNotificationSettings({ achievements: !state.notifications.achievements });
    hapticFeedback('selection');
  };

  const handleToggleDailyReports = () => {
    updateNotificationSettings({ dailyReports: !state.notifications.dailyReports });
    hapticFeedback('selection');
  };

  const handleToggleWeeklyReports = () => {
    updateNotificationSettings({ weeklyReports: !state.notifications.weeklyReports });
    hapticFeedback('selection');
  };

  if (!state.isTelegram) {
    return null; // Скрываем компонент, если не в Telegram
  }

  return (
    <>
      {/* Кнопка настроек Telegram */}
      <motion.button
        onClick={() => setShowSettings(true)}
        className="fixed bottom-20 right-6 w-14 h-14 bg-blue-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 transition-colors z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Send className="w-6 h-6" />
      </motion.button>

      {/* Модальное окно настроек */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSettings(false)}
          >
            <motion.div
              className="glass-effect p-8 rounded-3xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                  <MessageSquare className="w-7 h-7 text-blue-600" />
                  <span>Telegram</span>
                </h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Информация о пользователе */}
              {state.user && (
                <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {state.user.first_name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {state.user.first_name} {state.user.last_name || ''}
                      </h3>
                      <p className="text-sm text-gray-600">
                        @{state.user.username || 'без username'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Настройки уведомлений */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                    <Bell className="w-5 h-5 text-blue-600" />
                    <span>Уведомления</span>
                  </h3>
                  
                  <div className="space-y-4">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <Bell className="w-5 h-5 text-gray-600" />
                        <span className="text-gray-700">Включить уведомления</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={state.notifications.enabled}
                        onChange={handleToggleNotifications}
                        className="toggle toggle-primary"
                      />
                    </label>

                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <Zap className="w-5 h-5 text-gray-600" />
                        <span className="text-gray-700">Напоминания о привычках</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={state.notifications.reminders}
                        onChange={handleToggleReminders}
                        disabled={!state.notifications.enabled}
                        className="toggle toggle-primary"
                      />
                    </label>

                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-gray-600" />
                        <span className="text-gray-700">Достижения</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={state.notifications.achievements}
                        onChange={handleToggleAchievements}
                        disabled={!state.notifications.enabled}
                        className="toggle toggle-primary"
                      />
                    </label>

                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <Smartphone className="w-5 h-5 text-gray-600" />
                        <span className="text-gray-700">Ежедневные отчеты</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={state.notifications.dailyReports}
                        onChange={handleToggleDailyReports}
                        disabled={!state.notifications.enabled}
                        className="toggle toggle-primary"
                      />
                    </label>

                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <Settings className="w-5 h-5 text-gray-600" />
                        <span className="text-gray-700">Недельные отчеты</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={state.notifications.weeklyReports}
                        onChange={handleToggleWeeklyReports}
                        disabled={!state.notifications.enabled}
                        className="toggle toggle-primary"
                      />
                    </label>
                  </div>
                </div>

                {/* Тестирование уведомлений */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Тестирование
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Тестовое сообщение
                      </label>
                      <textarea
                        value={testMessage}
                        onChange={(e) => setTestMessage(e.target.value)}
                        placeholder="Введите сообщение для тестирования..."
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows={3}
                      />
                    </div>
                    
                    <button
                      onClick={handleTestNotification}
                      disabled={!testMessage.trim() || !state.notifications.enabled}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>Отправить тестовое уведомление</span>
                    </button>
                  </div>
                </div>

                {/* Статус подключения */}
                <div className="p-4 bg-green-50 rounded-xl">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-green-800 font-medium">
                      Подключено к Telegram
                    </span>
                  </div>
                  <p className="text-sm text-green-600 mt-1">
                    Уведомления будут приходить в этот чат
                  </p>
                </div>
              </div>

              {/* Кнопки действий */}
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowSettings(false)}
                  className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Закрыть
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
