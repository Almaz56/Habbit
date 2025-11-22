import { 
  TELEGRAM_CONFIG, 
  TelegramUser, 
  TelegramWebApp, 
  TelegramNotification,
  TelegramHabitReminder,
  MESSAGE_TEMPLATES,
  BOT_COMMANDS
} from '../config/telegramConfig';
import { Habit } from '../types/habit';

class TelegramService {
  private botToken: string;
  private apiUrl: string;
  private webAppUrl: string;

  constructor() {
    this.botToken = TELEGRAM_CONFIG.botToken;
    this.apiUrl = TELEGRAM_CONFIG.apiUrl;
    this.webAppUrl = TELEGRAM_CONFIG.webAppUrl;
  }

  // Инициализация Telegram Web App
  initializeWebApp(): TelegramWebApp | null {
    if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
      const webApp = (window as any).Telegram.WebApp;
      webApp.ready();
      webApp.expand();
      return webApp;
    }
    return null;
  }

  // Получение пользователя из Telegram
  getUser(): TelegramUser | null {
    const webApp = this.initializeWebApp();
    return webApp?.initDataUnsafe?.user || null;
  }

  // Отправка уведомления
  async sendNotification(notification: TelegramNotification): Promise<boolean> {
    try {
      const response = await fetch(`${this.apiUrl}${this.botToken}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: notification.chatId,
          text: notification.message,
          parse_mode: notification.parseMode || 'HTML',
          reply_markup: notification.replyMarkup
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Ошибка отправки уведомления:', error);
      return false;
    }
  }

  // Отправка напоминания о привычке
  async sendHabitReminder(reminder: TelegramHabitReminder): Promise<boolean> {
    const message = MESSAGE_TEMPLATES.habitReminder(
      reminder.habitName,
      reminder.scheduledTime.toLocaleTimeString('ru-RU')
    );

    return this.sendNotification({
      chatId: reminder.userId,
      message,
      replyMarkup: {
        inline_keyboard: [[
          {
            text: '✅ Выполнено',
            callback_data: `complete_${reminder.habitId}`
          },
          {
            text: '⏰ Напомнить позже',
            callback_data: `remind_later_${reminder.habitId}`
          }
        ]]
      }
    });
  }

  // Уведомление о выполнении привычки
  async sendHabitCompleted(habitName: string, streak: number, userId: number): Promise<boolean> {
    const message = MESSAGE_TEMPLATES.habitCompleted(habitName, streak);
    
    return this.sendNotification({
      chatId: userId,
      message,
      replyMarkup: {
        inline_keyboard: [[
          {
            text: '📊 Статистика',
            callback_data: 'show_stats'
          },
          {
            text: '🎯 Мои привычки',
            callback_data: 'show_habits'
          }
        ]]
      }
    });
  }

  // Уведомление о разблокировке достижения
  async sendAchievementUnlocked(achievement: string, userId: number): Promise<boolean> {
    const message = MESSAGE_TEMPLATES.achievementUnlocked(achievement);
    
    return this.sendNotification({
      chatId: userId,
      message,
      replyMarkup: {
        inline_keyboard: [[
          {
            text: '🏆 Все достижения',
            callback_data: 'show_achievements'
          }
        ]]
      }
    });
  }

  // Ежедневный отчет
  async sendDailyReport(completed: number, total: number, streak: number, userId: number): Promise<boolean> {
    const message = MESSAGE_TEMPLATES.dailyReport(completed, total, streak);
    
    return this.sendNotification({
      chatId: userId,
      message,
      replyMarkup: {
        inline_keyboard: [[
          {
            text: '📈 Подробная статистика',
            callback_data: 'detailed_stats'
          }
        ]]
      }
    });
  }

  // Недельный отчет
  async sendWeeklyReport(habits: Habit[], improvements: string[], userId: number): Promise<boolean> {
    const message = MESSAGE_TEMPLATES.weeklyReport(habits, improvements);
    
    return this.sendNotification({
      chatId: userId,
      message,
      replyMarkup: {
        inline_keyboard: [[
          {
            text: '📊 Недельная аналитика',
            callback_data: 'weekly_analytics'
          }
        ]]
      }
    });
  }

  // Отправка списка привычек
  async sendHabitsList(habits: Habit[], userId: number): Promise<boolean> {
    let message = '🎯 Ваши привычки:\n\n';
    
    habits.forEach((habit, index) => {
      message += `${index + 1}. ${habit.title}\n`;
      message += `   📅 ${habit.frequency}\n`;
      message += `   🎯 Цель: ${habit.target} раз\n\n`;
    });

    message += '💡 Используйте /start для открытия приложения';

    return this.sendNotification({
      chatId: userId,
      message,
      replyMarkup: {
        inline_keyboard: [[
          {
            text: '📱 Открыть приложение',
            url: this.webAppUrl
          }
        ]]
      }
    });
  }

  // Отправка статистики
  async sendStats(stats: any, userId: number): Promise<boolean> {
    const message = `📊 Ваша статистика:

✅ Выполнено сегодня: ${stats.completedToday}/${stats.totalHabits}
🔥 Лучшая серия: ${stats.bestStreak} дней
📈 Процент выполнения: ${stats.completionRate}%
⭐ Уровень: ${stats.level}
💎 Опыт: ${stats.totalXp} XP

🏆 Достижения: ${stats.achievements} из ${stats.totalAchievements}`;

    return this.sendNotification({
      chatId: userId,
      message,
      replyMarkup: {
        inline_keyboard: [[
          {
            text: '📱 Открыть приложение',
            url: this.webAppUrl
          },
          {
            text: '🎯 Мои привычки',
            callback_data: 'show_habits'
          }
        ]]
      }
    });
  }

  // Настройка команд бота
  async setBotCommands(): Promise<boolean> {
    try {
      const response = await fetch(`${this.apiUrl}${this.botToken}/setMyCommands`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          commands: BOT_COMMANDS
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Ошибка настройки команд:', error);
      return false;
    }
  }

  // Настройка webhook
  async setWebhook(webhookUrl: string): Promise<boolean> {
    try {
      const response = await fetch(`${this.apiUrl}${this.botToken}/setWebhook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: webhookUrl,
          allowed_updates: ['message', 'callback_query']
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Ошибка настройки webhook:', error);
      return false;
    }
  }

  // Обработка callback query
  async answerCallbackQuery(queryId: string, text?: string, showAlert: boolean = false): Promise<boolean> {
    try {
      const response = await fetch(`${this.apiUrl}${this.botToken}/answerCallbackQuery`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          callback_query_id: queryId,
          text,
          show_alert: showAlert
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Ошибка ответа на callback:', error);
      return false;
    }
  }

  // Планирование напоминаний
  scheduleReminder(reminder: TelegramHabitReminder): void {
    const now = new Date();
    const scheduledTime = new Date(reminder.scheduledTime);
    
    if (scheduledTime > now) {
      const delay = scheduledTime.getTime() - now.getTime();
      
      setTimeout(async () => {
        await this.sendHabitReminder(reminder);
      }, delay);
    }
  }

  // Отправка приветственного сообщения
  async sendWelcomeMessage(userId: number): Promise<boolean> {
    return this.sendNotification({
      chatId: userId,
      message: MESSAGE_TEMPLATES.welcome,
      replyMarkup: {
        inline_keyboard: [[
          {
            text: '🚀 Начать',
            url: this.webAppUrl
          }
        ]]
      }
    });
  }
}

export default TelegramService;
