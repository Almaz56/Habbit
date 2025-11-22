// Конфигурация для Telegram Bot API

export interface TelegramConfig {
  botToken: string;
  webAppUrl: string;
  apiUrl: string;
  webhookUrl?: string;
}

export const TELEGRAM_CONFIG: TelegramConfig = {
  botToken: import.meta.env.VITE_TELEGRAM_BOT_TOKEN || '',
  webAppUrl: import.meta.env.VITE_WEB_APP_URL || 'https://your-domain.com',
  apiUrl: 'https://api.telegram.org/bot',
  webhookUrl: import.meta.env.VITE_WEBHOOK_URL
};

// Типы для Telegram API
export interface TelegramUser {
  id: number;
  is_bot: boolean;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
}

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: {
    query_id?: string;
    user?: TelegramUser;
    auth_date?: number;
    hash?: string;
  };
  version: string;
  platform: string;
  colorScheme: 'light' | 'dark';
  themeParams: {
    link_color?: string;
    button_color?: string;
    button_text_color?: string;
    secondary_bg_color?: string;
    hint_color?: string;
    bg_color?: string;
    text_color?: string;
  };
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  headerColor: string;
  backgroundColor: string;
  isClosingConfirmationEnabled: boolean;
  isVerticalSwipesEnabled: boolean;
}

export interface TelegramNotification {
  chatId: number;
  message: string;
  parseMode?: 'HTML' | 'Markdown' | 'MarkdownV2';
  replyMarkup?: any;
}

export interface TelegramHabitReminder {
  userId: number;
  habitId: string;
  habitName: string;
  scheduledTime: Date;
  message: string;
  isCompleted: boolean;
  completedAt?: Date;
}

// Команды бота
export const BOT_COMMANDS = [
  { command: 'start', description: 'Запустить приложение' },
  { command: 'habits', description: 'Мои привычки' },
  { command: 'stats', description: 'Статистика' },
  { command: 'remind', description: 'Напоминания' },
  { command: 'settings', description: 'Настройки' },
  { command: 'help', description: 'Помощь' }
];

// Шаблоны сообщений
export const MESSAGE_TEMPLATES = {
  welcome: `🎯 Добро пожаловать в Habbit!

Я помогу вам формировать полезные привычки и отслеживать прогресс.

📱 Откройте приложение: /start
📊 Посмотрите статистику: /stats
⚙️ Настройки: /settings`,

  habitCompleted: (habitName: string, streak: number) => 
    `✅ Отлично! Выполнена привычка "${habitName}"
🔥 Серия: ${streak} дней
💪 Продолжайте в том же духе!`,

  habitReminder: (habitName: string, time: string) =>
    `⏰ Напоминание о привычке "${habitName}"
🕐 Время: ${time}
💡 Не забудьте выполнить!`,

  streakBroken: (habitName: string, streak: number) =>
    `😔 Серия прервана: "${habitName}"
📉 Было: ${streak} дней
🔄 Начните заново!`,

  achievementUnlocked: (achievement: string) =>
    `🏆 Достижение разблокировано!
🎖️ ${achievement}
⭐ Поздравляем!`,

  dailyReport: (completed: number, total: number, streak: number) =>
    `📊 Ежедневный отчет
✅ Выполнено: ${completed}/${total} привычек
🔥 Лучшая серия: ${streak} дней
💪 Отличная работа!`,

  weeklyReport: (habits: any[], improvements: string[]) =>
    `📈 Недельный отчет
📊 Привычек: ${habits.length}
📈 Улучшения: ${improvements.join(', ')}
🎯 Продолжайте развиваться!`
};
