import React, { createContext, useContext, useEffect, useState } from 'react';
import TelegramService from '../services/telegramService';
import { TelegramUser, TelegramWebApp } from '../config/telegramConfig';
import { useHabits } from './HabitContext';

interface TelegramState {
  isTelegram: boolean;
  user: TelegramUser | null;
  webApp: TelegramWebApp | null;
  isInitialized: boolean;
  notifications: {
    enabled: boolean;
    reminders: boolean;
    achievements: boolean;
    dailyReports: boolean;
    weeklyReports: boolean;
  };
  chatId: number | null;
}

interface TelegramContextType {
  state: TelegramState;
  sendNotification: (message: string) => Promise<boolean>;
  sendHabitReminder: (habitId: string, habitName: string, scheduledTime: Date) => Promise<boolean>;
  sendHabitCompleted: (habitName: string, streak: number) => Promise<boolean>;
  sendAchievement: (achievement: string) => Promise<boolean>;
  sendDailyReport: () => Promise<boolean>;
  sendWeeklyReport: () => Promise<boolean>;
  updateNotificationSettings: (settings: Partial<TelegramState['notifications']>) => void;
  openMainButton: (text: string, callback: () => void) => void;
  closeMainButton: () => void;
  showAlert: (message: string) => void;
  showConfirm: (message: string, callback: (confirmed: boolean) => void) => void;
  hapticFeedback: (type: 'impact' | 'notification' | 'selection') => void;
}

const initialState: TelegramState = {
  isTelegram: false,
  user: null,
  webApp: null,
  isInitialized: false,
  notifications: {
    enabled: true,
    reminders: true,
    achievements: true,
    dailyReports: true,
    weeklyReports: false
  },
  chatId: null
};

const TelegramContext = createContext<TelegramContextType | undefined>(undefined);

export function TelegramProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<TelegramState>(initialState);
  const { state: habitState } = useHabits();
  // const { state: characterState } = useCharacter();
  const telegramService = new TelegramService();

  // Инициализация Telegram Web App
  useEffect(() => {
    const initTelegram = () => {
      const webApp = telegramService.initializeWebApp();
      const user = telegramService.getUser();
      
      if (webApp && user) {
        setState(prev => ({
          ...prev,
          isTelegram: true,
          user,
          webApp,
          isInitialized: true,
          chatId: user.id
        }));

        // Настройка темы Telegram
        if (webApp.colorScheme === 'dark') {
          document.body.classList.add('dark');
        }

        // Отправка приветственного сообщения
        telegramService.sendWelcomeMessage(user.id);
      }
    };

    // Проверяем, что мы в Telegram
    if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
      initTelegram();
    }
  }, []);

  // Отправка уведомления
  const sendNotification = async (message: string): Promise<boolean> => {
    if (!state.chatId || !state.notifications.enabled) return false;
    
    return telegramService.sendNotification({
      chatId: state.chatId,
      message
    });
  };

  // Отправка напоминания о привычке
  const sendHabitReminder = async (habitId: string, habitName: string, scheduledTime: Date): Promise<boolean> => {
    if (!state.chatId || !state.notifications.reminders) return false;
    
    return telegramService.sendHabitReminder({
      userId: state.chatId,
      habitId,
      habitName,
      scheduledTime,
      message: '',
      isCompleted: false
    });
  };

  // Уведомление о выполнении привычки
  const sendHabitCompleted = async (habitName: string, streak: number): Promise<boolean> => {
    if (!state.chatId || !state.notifications.enabled) return false;
    
    return telegramService.sendHabitCompleted(habitName, streak, state.chatId);
  };

  // Уведомление о достижении
  const sendAchievement = async (achievement: string): Promise<boolean> => {
    if (!state.chatId || !state.notifications.achievements) return false;
    
    return telegramService.sendAchievementUnlocked(achievement, state.chatId);
  };

  // Ежедневный отчет
  const sendDailyReport = async (): Promise<boolean> => {
    if (!state.chatId || !state.notifications.dailyReports) return false;
    
    const completedToday = habitState.records.filter(r => {
      const today = new Date().toISOString().split('T')[0];
      return r.date === today;
    }).length;

    return telegramService.sendDailyReport(
      completedToday,
      habitState.habits.length,
      Math.max(...habitState.habits.map(h => {
        const habitRecords = habitState.records.filter(r => r.habitId === h.id);
        // Простой расчет серии
        return habitRecords.length;
      }), 0),
      state.chatId
    );
  };

  // Недельный отчет
  const sendWeeklyReport = async (): Promise<boolean> => {
    if (!state.chatId || !state.notifications.weeklyReports) return false;
    
    const improvements = habitState.habits
      .filter(h => {
        const habitRecords = habitState.records.filter(r => r.habitId === h.id);
        return habitRecords.length > 0;
      })
      .map(h => h.title);

    return telegramService.sendWeeklyReport(habitState.habits, improvements, state.chatId);
  };

  // Обновление настроек уведомлений
  const updateNotificationSettings = (settings: Partial<TelegramState['notifications']>) => {
    setState(prev => ({
      ...prev,
      notifications: { ...prev.notifications, ...settings }
    }));
  };

  // Работа с главной кнопкой
  const openMainButton = (text: string, callback: () => void) => {
    if (state.webApp && (state.webApp as any).MainButton) {
      (state.webApp as any).MainButton.setText(text);
      (state.webApp as any).MainButton.onClick(callback);
      (state.webApp as any).MainButton.show();
    }
  };

  const closeMainButton = () => {
    if (state.webApp && (state.webApp as any).MainButton) {
      (state.webApp as any).MainButton.hide();
    }
  };

  // Показ алерта
  const showAlert = (message: string) => {
    if (state.webApp && (state.webApp as any).showAlert) {
      (state.webApp as any).showAlert(message);
    } else {
      alert(message);
    }
  };

  // Показ подтверждения
  const showConfirm = (message: string, callback: (confirmed: boolean) => void) => {
    if (state.webApp && (state.webApp as any).showConfirm) {
      (state.webApp as any).showConfirm(message, callback);
    } else {
      const confirmed = confirm(message);
      callback(confirmed);
    }
  };

  // Тактильная обратная связь
  const hapticFeedback = (type: 'impact' | 'notification' | 'selection') => {
    if (state.webApp && (state.webApp as any).HapticFeedback) {
      switch (type) {
        case 'impact':
          (state.webApp as any).HapticFeedback.impactOccurred('medium');
          break;
        case 'notification':
          (state.webApp as any).HapticFeedback.notificationOccurred('success');
          break;
        case 'selection':
          (state.webApp as any).HapticFeedback.selectionChanged();
          break;
      }
    }
  };

  // Автоматическая отправка отчетов
  useEffect(() => {
    if (state.isInitialized && state.notifications.dailyReports) {
      // Отправляем ежедневный отчет в 21:00
      const now = new Date();
      const reportTime = new Date();
      reportTime.setHours(21, 0, 0, 0);
      
      if (now < reportTime) {
        const delay = reportTime.getTime() - now.getTime();
        setTimeout(() => {
          sendDailyReport();
        }, delay);
      }
    }
  }, [state.isInitialized, state.notifications.dailyReports]);

  const value: TelegramContextType = {
    state,
    sendNotification,
    sendHabitReminder,
    sendHabitCompleted,
    sendAchievement,
    sendDailyReport,
    sendWeeklyReport,
    updateNotificationSettings,
    openMainButton,
    closeMainButton,
    showAlert,
    showConfirm,
    hapticFeedback
  };

  return (
    <TelegramContext.Provider value={value}>
      {children}
    </TelegramContext.Provider>
  );
}

export function useTelegram() {
  const context = useContext(TelegramContext);
  if (context === undefined) {
    throw new Error('useTelegram must be used within a TelegramProvider');
  }
  return context;
}
