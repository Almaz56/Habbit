import React, { createContext, useContext, useReducer, useEffect, useMemo, useRef } from 'react';
import { SmartReminder, ContextData, ReminderSettings, Reminder } from '../types/reminders';
import { HabitRecord } from '../types/habit';
import ReminderService from '../services/reminderService';
import AIService from '../services/aiService';
import { useHabits } from './HabitContext';

// Debounce function
function debounce<T extends (...args: any[]) => void>(func: T, wait: number): T {
  let timeout: NodeJS.Timeout | null = null;
  return ((...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  }) as T;
}

interface ReminderState {
  reminders: SmartReminder[];
  simpleReminders: Reminder[]; // Story 1.7: Simple reminders with optimal time
  settings: ReminderSettings;
  isLoading: boolean;
  context: ContextData | null;
  todayReminders: SmartReminder[];
  notificationPermission: NotificationPermission; // Story 1.7: Track notification permission
}

type ReminderAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_REMINDERS'; payload: SmartReminder[] }
  | { type: 'ADD_REMINDER'; payload: SmartReminder }
  | { type: 'UPDATE_REMINDER'; payload: SmartReminder }
  | { type: 'SET_SETTINGS'; payload: ReminderSettings }
  | { type: 'SET_CONTEXT'; payload: ContextData }
  | { type: 'SET_TODAY_REMINDERS'; payload: SmartReminder[] }
  | { type: 'MARK_REMINDER_SENT'; payload: string }
  | { type: 'MARK_REMINDER_COMPLETED'; payload: string }
  // Story 1.7: Actions for simple reminders
  | { type: 'SET_SIMPLE_REMINDERS'; payload: Reminder[] }
  | { type: 'ADD_SIMPLE_REMINDER'; payload: Reminder }
  | { type: 'UPDATE_SIMPLE_REMINDER'; payload: Reminder }
  | { type: 'DELETE_SIMPLE_REMINDER'; payload: string }
  | { type: 'SET_NOTIFICATION_PERMISSION'; payload: NotificationPermission };

const initialState: ReminderState = {
  reminders: [],
  simpleReminders: [], // Story 1.7
  settings: {
    enabled: true,
    maxPerDay: 5,
    quietHours: { start: '22:00', end: '07:00' },
    preferredTone: 'encouraging',
    smartTiming: true,
    contextAware: true,
    adaptive: true,
    notifications: { push: true, email: false, sms: false }
  },
  isLoading: false,
  context: null,
  todayReminders: [],
  notificationPermission: 'default' // Story 1.7
};

function reminderReducer(state: ReminderState, action: ReminderAction): ReminderState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_REMINDERS':
      return { ...state, reminders: action.payload };
    
    case 'ADD_REMINDER':
      return { ...state, reminders: [...state.reminders, action.payload] };
    
    case 'UPDATE_REMINDER':
      return {
        ...state,
        reminders: state.reminders.map(reminder =>
          reminder.id === action.payload.id ? action.payload : reminder
        )
      };
    
    case 'SET_SETTINGS':
      return { ...state, settings: action.payload };
    
    case 'SET_CONTEXT':
      return { ...state, context: action.payload };
    
    case 'SET_TODAY_REMINDERS':
      return { ...state, todayReminders: action.payload };
    
    case 'MARK_REMINDER_SENT':
      return {
        ...state,
        reminders: state.reminders.map(reminder =>
          reminder.id === action.payload
            ? { ...reminder, status: 'sent', sentAt: new Date() }
            : reminder
        )
      };
    
    case 'MARK_REMINDER_COMPLETED':
      return {
        ...state,
        reminders: state.reminders.map(reminder =>
          reminder.id === action.payload
            ? { ...reminder, status: 'completed', completedAt: new Date() }
            : reminder
        )
      };
    
    // Story 1.7: Simple reminder actions
    case 'SET_SIMPLE_REMINDERS':
      return { ...state, simpleReminders: action.payload };
    
    case 'ADD_SIMPLE_REMINDER':
      return { ...state, simpleReminders: [...state.simpleReminders, action.payload] };
    
    case 'UPDATE_SIMPLE_REMINDER':
      return {
        ...state,
        simpleReminders: state.simpleReminders.map(r =>
          r.id === action.payload.id ? action.payload : r
        )
      };
    
    case 'DELETE_SIMPLE_REMINDER':
      return {
        ...state,
        simpleReminders: state.simpleReminders.filter(r => r.id !== action.payload)
      };
    
    case 'SET_NOTIFICATION_PERMISSION':
      return { ...state, notificationPermission: action.payload };
    
    default:
      return state;
  }
}

interface ReminderContextType {
  state: ReminderState;
  dispatch: React.Dispatch<ReminderAction>;
  createSmartReminders: (habits: any[]) => Promise<void>;
  updateContext: (context: Partial<ContextData>) => void;
  markReminderSent: (reminderId: string) => void;
  markReminderCompleted: (reminderId: string) => void;
  updateSettings: (settings: Partial<ReminderSettings>) => void;
  getTodayReminders: () => SmartReminder[];
  sendNotification: (reminder: SmartReminder) => void;
  // Story 1.7: Simple reminder management
  createReminder: (habitId: string, userTime?: string) => void;
  updateReminder: (reminder: Reminder) => void;
  deleteReminder: (reminderId: string) => void;
  toggleReminder: (reminderId: string) => void;
  requestNotificationPermission: () => Promise<NotificationPermission>;
  scheduleReminderNotifications: () => void;
}

const ReminderContext = createContext<ReminderContextType | undefined>(undefined);

export function ReminderProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reminderReducer, initialState);
  const { state: habitState } = useHabits();
  const isInitialized = useRef(false);
  const scheduledNotificationsRef = useRef<Map<string, NodeJS.Timeout>>(new Map());
  
  // Инициализация сервисов
  const aiService = useMemo(() => new AIService(), []);
  const reminderService = useMemo(() => new ReminderService(aiService), [aiService]);

  // Debounced save function for simple reminders
  const debouncedSaveReminders = useMemo(
    () => debounce((reminders: Reminder[]) => {
      try {
        localStorage.setItem('reminders', JSON.stringify(reminders));
      } catch (error) {
        console.error('Ошибка сохранения напоминаний:', error);
      }
    }, 500),
    []
  );

  // Создание умных напоминаний
  const createSmartReminders = async (habits: any[]) => {
    console.log('🔔 createSmartReminders вызвана с привычками:', habits);
    
    if (!state.settings.enabled) {
      console.log('❌ Напоминания отключены в настройках');
      return;
    }
    
    if (habits.length === 0) {
      console.log('❌ Нет привычек для создания напоминаний');
      return;
    }
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      const context = state.context || getDefaultContext();
      console.log('🔔 Контекст для напоминаний:', context);
      
      const reminders = await reminderService.planDailyReminders(habits, context);
      console.log('🔔 Созданы напоминания:', reminders);
      
      dispatch({ type: 'SET_REMINDERS', payload: reminders });
      dispatch({ type: 'SET_TODAY_REMINDERS', payload: reminders });
      
      // Планируем отправку напоминаний
      reminders.forEach(reminder => {
        scheduleReminder(reminder);
      });
      
      console.log('✅ Напоминания успешно созданы и запланированы');
      
    } catch (error) {
      console.error('❌ Ошибка создания умных напоминаний:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Обновление контекста
  const updateContext = (contextUpdate: Partial<ContextData>) => {
    const newContext = { ...state.context, ...contextUpdate } as ContextData;
    dispatch({ type: 'SET_CONTEXT', payload: newContext });
  };

  // Отметка напоминания как отправленного
  const markReminderSent = (reminderId: string) => {
    dispatch({ type: 'MARK_REMINDER_SENT', payload: reminderId });
  };

  // Отметка напоминания как выполненного
  const markReminderCompleted = (reminderId: string) => {
    dispatch({ type: 'MARK_REMINDER_COMPLETED', payload: reminderId });
  };

  // Обновление настроек
  const updateSettings = (newSettings: Partial<ReminderSettings>) => {
    const updatedSettings = { ...state.settings, ...newSettings };
    dispatch({ type: 'SET_SETTINGS', payload: updatedSettings });
    reminderService.updateSettings(updatedSettings);
  };

  // Получение напоминаний на сегодня
  const getTodayReminders = (): SmartReminder[] => {
    const today = new Date().toDateString();
    return state.reminders.filter(reminder => 
      reminder.scheduledFor.toDateString() === today
    );
  };

  // Отправка уведомления
  const sendNotification = (reminder: SmartReminder) => {
    if (!state.settings.notifications.push) return;
    
    // Проверяем тихие часы
    if (isQuietHours()) return;
    
    // Отправляем уведомление
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(reminder.title, {
        body: reminder.message,
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        tag: reminder.id,
        requireInteraction: true
      });
    }
    
    markReminderSent(reminder.id);
  };

  // Планирование напоминания
  const scheduleReminder = (reminder: SmartReminder) => {
    const now = new Date();
    const delay = reminder.scheduledFor.getTime() - now.getTime();
    
    if (delay > 0) {
      setTimeout(() => {
        sendNotification(reminder);
      }, delay);
    }
  };

  // Проверка тихих часов
  const isQuietHours = (): boolean => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    const [startHour, startMin] = state.settings.quietHours.start.split(':').map(Number);
    const [endHour, endMin] = state.settings.quietHours.end.split(':').map(Number);
    
    const startTime = startHour * 60 + startMin;
    const endTime = endHour * 60 + endMin;
    
    return currentTime >= startTime || currentTime <= endTime;
  };

  // Получение контекста по умолчанию
  const getDefaultContext = (): ContextData => {
    const now = new Date();
    return {
      time: now,
      mood: 'happy',
      activity: 'rest',
      device: {
        batteryLevel: 100,
        isCharging: false,
        isConnected: true
      }
    };
  };

  // Story 1.7: Load reminders from localStorage on initialization
  useEffect(() => {
    if (isInitialized.current) return;

    const savedReminders = localStorage.getItem('reminders');
    if (savedReminders) {
      try {
        const reminders: Reminder[] = JSON.parse(savedReminders).map((r: any) => ({
          ...r,
          createdAt: new Date(r.createdAt),
          updatedAt: new Date(r.updatedAt)
        }));
        dispatch({ type: 'SET_SIMPLE_REMINDERS', payload: reminders });
      } catch (error) {
        console.error('Ошибка загрузки напоминаний:', error);
      }
    }

    // Check notification permission
    if ('Notification' in window) {
      dispatch({ type: 'SET_NOTIFICATION_PERMISSION', payload: Notification.permission });
    }

    isInitialized.current = true;
  }, []);

  // Story 1.7: Save reminders to localStorage when they change
  useEffect(() => {
    if (!isInitialized.current) return;
    debouncedSaveReminders(state.simpleReminders);
  }, [state.simpleReminders, debouncedSaveReminders]);

  // Story 1.7: Create reminder with optimal time
  const createReminder = (habitId: string, userTime?: string) => {
    const reminder = reminderService.createReminder(habitId, habitState?.records || [], userTime);
    dispatch({ type: 'ADD_SIMPLE_REMINDER', payload: reminder });
    
    // Schedule notification if enabled
    if (reminder.enabled && state.notificationPermission === 'granted') {
      scheduleReminderNotification(reminder);
    }
  };

  // Story 1.7: Update reminder
  const updateReminder = (reminder: Reminder) => {
    // Update optimal time if needed
    const updatedReminder = reminderService.updateOptimalTime(reminder, habitState?.records || []);
    dispatch({ type: 'UPDATE_SIMPLE_REMINDER', payload: updatedReminder });
    
    // Reschedule notification
    cancelReminderNotification(reminder.id);
    if (updatedReminder.enabled && state.notificationPermission === 'granted') {
      scheduleReminderNotification(updatedReminder);
    }
  };

  // Story 1.7: Delete reminder
  const deleteReminder = (reminderId: string) => {
    cancelReminderNotification(reminderId);
    dispatch({ type: 'DELETE_SIMPLE_REMINDER', payload: reminderId });
  };

  // Story 1.7: Toggle reminder enabled/disabled
  const toggleReminder = (reminderId: string) => {
    const reminder = state.simpleReminders.find(r => r.id === reminderId);
    if (!reminder) return;

    const updatedReminder = { ...reminder, enabled: !reminder.enabled, updatedAt: new Date() };
    dispatch({ type: 'UPDATE_SIMPLE_REMINDER', payload: updatedReminder });

    if (updatedReminder.enabled && state.notificationPermission === 'granted') {
      scheduleReminderNotification(updatedReminder);
    } else {
      cancelReminderNotification(reminderId);
    }
  };

  // Story 1.7: Request notification permission
  const requestNotificationPermission = async (): Promise<NotificationPermission> => {
    if (!('Notification' in window)) {
      return 'denied';
    }

    if (Notification.permission === 'default') {
      const permission = await Notification.requestPermission();
      dispatch({ type: 'SET_NOTIFICATION_PERMISSION', payload: permission });
      return permission;
    }

    return Notification.permission;
  };

  // Story 1.7: Schedule browser notification for reminder
  const scheduleReminderNotification = (reminder: Reminder) => {
    if (!reminder.enabled || state.notificationPermission !== 'granted') return;

    const [hours, minutes] = reminder.time.split(':').map(Number);
    const now = new Date();
    const scheduledTime = new Date();
    scheduledTime.setHours(hours, minutes, 0, 0);

    // If time has passed today, schedule for tomorrow
    if (scheduledTime <= now) {
      scheduledTime.setDate(scheduledTime.getDate() + 1);
    }

    const delay = scheduledTime.getTime() - now.getTime();

    if (delay > 0) {
      const timeoutId = setTimeout(() => {
        const habit = habitState?.habits?.find(h => h.id === reminder.habitId);
        if (habit && 'Notification' in window) {
          new Notification(`Напоминание: ${habit.title}`, {
            body: `Время выполнить вашу привычку "${habit.title}"!`,
            icon: '/vite.svg',
            badge: '/vite.svg',
            tag: reminder.id,
            requireInteraction: false
          });
        }
      }, delay);

      scheduledNotificationsRef.current.set(reminder.id, timeoutId);
    }
  };

  // Story 1.7: Cancel scheduled notification
  const cancelReminderNotification = (reminderId: string) => {
    const timeoutId = scheduledNotificationsRef.current.get(reminderId);
    if (timeoutId) {
      clearTimeout(timeoutId);
      scheduledNotificationsRef.current.delete(reminderId);
    }
  };

  // Story 1.7: Schedule all enabled reminders
  const scheduleReminderNotifications = () => {
    // Cancel all existing notifications
    scheduledNotificationsRef.current.forEach((timeoutId) => clearTimeout(timeoutId));
    scheduledNotificationsRef.current.clear();

    // Schedule all enabled reminders
    state.simpleReminders.forEach(reminder => {
      if (reminder.enabled) {
        scheduleReminderNotification(reminder);
      }
    });
  };

  // Story 1.7: Update optimal times when records change
  useEffect(() => {
    if (!isInitialized.current) return;
    if (!habitState?.records) return;

    // Update optimal times for all reminders
    const updatedReminders = state.simpleReminders.map(reminder => {
      if (reminder.type === 'optimal') {
        return reminderService.updateOptimalTime(reminder, habitState.records || []);
      }
      return reminder;
    });

    if (updatedReminders.some((r, i) => r.optimalTime !== state.simpleReminders[i]?.optimalTime)) {
      updatedReminders.forEach(reminder => {
        dispatch({ type: 'UPDATE_SIMPLE_REMINDER', payload: reminder });
      });
    }
  }, [habitState?.records?.length]);

  // Story 1.7: Reschedule notifications when reminders change
  useEffect(() => {
    if (!isInitialized.current) return;
    scheduleReminderNotifications();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.simpleReminders.length, state.notificationPermission, state.simpleReminders]);

  // Запрос разрешения на уведомления (original)
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      // Don't auto-request, let user request it manually
    }
  }, []);

  // Обновление контекста каждую минуту
  useEffect(() => {
    const updateContextInterval = setInterval(() => {
      const now = new Date();
      const hour = now.getHours();
      
      // Определяем активность на основе времени
      let activity: 'work' | 'exercise' | 'social' | 'learning' | 'rest' = 'rest';
      if (hour >= 9 && hour <= 17) activity = 'work';
      if (hour >= 6 && hour <= 8) activity = 'exercise';
      if (hour >= 18 && hour <= 22) activity = 'social';
      
      // Определяем настроение на основе времени
      let mood: 'happy' | 'tired' | 'stressed' | 'focused' | 'relaxed' = 'happy';
      if (hour >= 6 && hour <= 10) mood = 'focused';
      if (hour >= 18 && hour <= 22) mood = 'relaxed';
      if (hour >= 22 || hour <= 6) mood = 'tired';
      
      updateContext({
        time: now,
        activity,
        mood
      });
    }, 60000); // каждую минуту
    
    return () => clearInterval(updateContextInterval);
  }, []);

  const value: ReminderContextType = {
    state,
    dispatch,
    createSmartReminders,
    updateContext,
    markReminderSent,
    markReminderCompleted,
    updateSettings,
    getTodayReminders,
    sendNotification,
    // Story 1.7: Simple reminder management
    createReminder,
    updateReminder,
    deleteReminder,
    toggleReminder,
    requestNotificationPermission,
    scheduleReminderNotifications
  };

  return (
    <ReminderContext.Provider value={value}>
      {children}
    </ReminderContext.Provider>
  );
}

export function useReminders() {
  const context = useContext(ReminderContext);
  if (context === undefined) {
    throw new Error('useReminders must be used within a ReminderProvider');
  }
  return context;
}
