import React, { createContext, useContext, useReducer, useEffect, useRef, useCallback, useMemo } from 'react';
import { Habit, HabitRecord, HabitStats, UserProgress, StreakData } from '../types/habit';
import { NotificationProps } from '../components/Notification';
import { differenceInDays, isSameDay, parseISO, format } from 'date-fns';
import { generateUUID } from '../utils/uuid';
import motivationService from '../services/motivationService';

// Debounce функция для оптимизации localStorage
function debounce<T extends (...args: any[]) => void>(func: T, wait: number): T {
  let timeout: NodeJS.Timeout | null = null;
  return ((...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  }) as T;
}

// XP calculation based on habit frequency
function calculateXP(frequency: 'daily' | 'weekly' | 'monthly'): number {
  switch (frequency) {
    case 'daily': return 10;
    case 'weekly': return 15;
    case 'monthly': return 20;
    default: return 10;
  }
}

// Streak calculation logic
function calculateStreak(
  habitId: string,
  currentDate: string,
  records: HabitRecord[],
  existingStreak: StreakData | undefined
): StreakData {
  const habitRecords = records
    .filter(r => r.habitId === habitId && r.completed)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (habitRecords.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: currentDate,
    };
  }

  const today = parseISO(currentDate);
  today.setHours(0, 0, 0, 0);

  // Calculate current streak from today backwards
  let currentStreak = 0;
  for (let i = 0; i < habitRecords.length; i++) {
    const recordDate = parseISO(habitRecords[i].date);
    recordDate.setHours(0, 0, 0, 0);
    
    const expectedDate = new Date(today);
    expectedDate.setDate(today.getDate() - currentStreak);
    
    if (isSameDay(recordDate, expectedDate)) {
      currentStreak++;
    } else {
      // If there's a gap, streak is broken
      break;
    }
  }

  // Calculate longest streak from all records
  let longestStreak = existingStreak?.longestStreak || 0;
  let tempStreak = 1;
  
  // Sort records chronologically for longest streak calculation
  const sortedRecords = [...habitRecords].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  if (sortedRecords.length > 0) {
    for (let i = 1; i < sortedRecords.length; i++) {
      const prevDate = parseISO(sortedRecords[i - 1].date);
      const currDate = parseISO(sortedRecords[i].date);
      const daysDiff = differenceInDays(currDate, prevDate);

      if (daysDiff === 1) {
        tempStreak++;
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 1;
      }
    }
    longestStreak = Math.max(longestStreak, tempStreak, currentStreak);
  } else {
    longestStreak = Math.max(longestStreak, currentStreak);
  }

  return {
    currentStreak,
    longestStreak,
    lastCompletedDate: currentDate,
  };
}

interface HabitState {
  habits: Habit[];
  records: HabitRecord[];
  stats: HabitStats[];
  loading: boolean;
  notifications: NotificationProps[];
  userProgress: UserProgress | null;
}

type HabitAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_HABITS'; payload: Habit[] }
  | { type: 'ADD_HABIT'; payload: Habit }
  | { type: 'UPDATE_HABIT'; payload: Habit }
  | { type: 'DELETE_HABIT'; payload: string }
  | { type: 'SET_RECORDS'; payload: HabitRecord[] }
  | { type: 'ADD_RECORD'; payload: HabitRecord }
  | { type: 'UPDATE_RECORD'; payload: HabitRecord }
  | { type: 'SET_STATS'; payload: HabitStats[] }
  | { type: 'ADD_NOTIFICATION'; payload: NotificationProps }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'ADD_XP'; payload: number }
  | { type: 'UPDATE_STREAK'; payload: { habitId: string; streakData: StreakData } }
  | { type: 'SET_USER_PROGRESS'; payload: UserProgress };

const initialState: HabitState = {
  habits: [],
  records: [],
  stats: [],
  loading: false,
  notifications: [],
  userProgress: null,
};

function habitReducer(state: HabitState, action: HabitAction): HabitState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_HABITS':
      // Устанавливаем привычки только если текущее состояние пустое или если загружаем больше данных
      // Это предотвращает перезапись новых данных старыми из localStorage
      if (state.habits.length === 0 || action.payload.length >= state.habits.length) {
        return { ...state, habits: action.payload };
      } else {
        return state;
      }
    
    case 'ADD_HABIT':
      return { ...state, habits: [...state.habits, action.payload] };
    
    case 'UPDATE_HABIT':
      return {
        ...state,
        habits: state.habits.map(habit =>
          habit.id === action.payload.id ? action.payload : habit
        ),
      };
    
    case 'DELETE_HABIT':
      const updatedStreaks = { ...state.userProgress?.streaks };
      delete updatedStreaks[action.payload];
      return {
        ...state,
        habits: state.habits.filter(habit => habit.id !== action.payload),
        records: state.records.filter(record => record.habitId !== action.payload),
        stats: state.stats.filter(stat => stat.habitId !== action.payload),
        userProgress: state.userProgress
          ? { ...state.userProgress, streaks: updatedStreaks }
          : null,
      };
    
    case 'SET_RECORDS':
      return { ...state, records: action.payload };
    
    case 'ADD_RECORD':
      return { ...state, records: [...state.records, action.payload] };
    
    case 'UPDATE_RECORD':
      return {
        ...state,
        records: state.records.map(record =>
          record.id === action.payload.id ? action.payload : record
        ),
      };
    
    case 'SET_STATS':
      return { ...state, stats: action.payload };
    
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [...state.notifications, action.payload] };
    
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(notification => notification.id !== action.payload),
      };
    
    case 'ADD_XP':
      return {
        ...state,
        userProgress: state.userProgress
          ? { ...state.userProgress, totalXP: state.userProgress.totalXP + action.payload }
          : { totalXP: action.payload, streaks: {} },
      };
    
    case 'UPDATE_STREAK':
      if (!state.userProgress) {
        return {
          ...state,
          userProgress: {
            totalXP: 0,
            streaks: { [action.payload.habitId]: action.payload.streakData },
          },
        };
      }
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          streaks: {
            ...state.userProgress.streaks,
            [action.payload.habitId]: action.payload.streakData,
          },
        },
      };
    
    case 'SET_USER_PROGRESS':
      return {
        ...state,
        userProgress: action.payload,
      };
    
    default:
      return state;
  }
}

interface HabitContextType {
  state: HabitState;
  dispatch: React.Dispatch<HabitAction>;
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateHabit: (habit: Habit) => void;
  deleteHabit: (id: string) => void;
  toggleHabitRecord: (habitId: string, date: string) => void;
  getHabitRecords: (habitId: string) => HabitRecord[];
  getHabitStats: (habitId: string) => HabitStats | undefined;
  isHabitCompleted: (habitId: string, date: string) => boolean;
  isHabitDoneToday: (habitId: string, date: string) => boolean;
  getHabitProgress: (habitId: string, date: string) => { value: number; completed: boolean };
  addNotification: (notification: Omit<NotificationProps, 'id' | 'onClose'>) => void;
  removeNotification: (id: string) => void;
  setCharacterRef: (ref: { addExperience?: (amount: number, reason: string) => void; checkAchievements?: () => void }) => void;
  setGamificationRef: (ref: { checkAchievements?: () => void }) => void;
  getTotalXP: () => number;
  getHabitStreak: (habitId: string) => StreakData | undefined;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(habitReducer, initialState);
  const characterRef = useRef<{ addExperience?: (amount: number, reason: string) => void; checkAchievements?: () => void }>({});
  const gamificationRef = useRef<{ checkAchievements?: () => void }>({});
  const notificationRef = useRef<{ addNotification?: (notification: Omit<NotificationProps, 'id' | 'onClose'>) => void }>({});
  const isInitialized = useRef(false);

  // Debounced функции для сохранения в localStorage
  const debouncedSaveHabits = useMemo(
    () => debounce((habits: Habit[]) => {
      try {
        localStorage.setItem('habits', JSON.stringify(habits));
      } catch (error) {
        console.error('Ошибка сохранения привычек:', error);
      }
    }, 500),
    []
  );

  const debouncedSaveRecords = useMemo(
    () => debounce((records: HabitRecord[]) => {
      try {
        localStorage.setItem('habitRecords', JSON.stringify(records));
      } catch (error) {
        console.error('Ошибка сохранения записей:', error);
      }
    }, 500),
    []
  );

  const debouncedSaveStats = useMemo(
    () => debounce((stats: HabitStats[]) => {
      try {
        localStorage.setItem('habitStats', JSON.stringify(stats));
      } catch (error) {
        console.error('Ошибка сохранения статистик:', error);
      }
    }, 500),
    []
  );

  const debouncedSaveUserProgress = useMemo(
    () => debounce((userProgress: UserProgress) => {
      try {
        localStorage.setItem('userProgress', JSON.stringify(userProgress));
      } catch (error) {
        console.error('Ошибка сохранения прогресса:', error);
      }
    }, 500),
    []
  );

  // Загрузка данных из localStorage при инициализации (только один раз)
  useEffect(() => {
    if (isInitialized.current) return;
    
    const savedHabits = localStorage.getItem('habits');
    const savedRecords = localStorage.getItem('habitRecords');
    const savedStats = localStorage.getItem('habitStats');

    if (savedHabits) {
      try {
        const parsedHabits = JSON.parse(savedHabits);
        const habits = parsedHabits.map((habit: any) => ({
          ...habit,
          createdAt: habit.createdAt ? new Date(habit.createdAt) : new Date(),
          updatedAt: habit.updatedAt ? new Date(habit.updatedAt) : new Date(),
        }));
        dispatch({ type: 'SET_HABITS', payload: habits });
      } catch (error) {
        console.error('Ошибка загрузки привычек:', error);
      }
    }
    
    if (savedRecords) {
      try {
        const parsedRecords = JSON.parse(savedRecords);
        const records = parsedRecords.map((record: any) => ({
          ...record,
          createdAt: record.createdAt ? new Date(record.createdAt) : new Date(),
        }));
        dispatch({ type: 'SET_RECORDS', payload: records });
      } catch (error) {
        console.error('Ошибка загрузки записей:', error);
      }
    }
    
    if (savedStats) {
      try {
        const parsedStats = JSON.parse(savedStats);
        const stats = parsedStats.map((stat: any) => ({
          ...stat,
          lastCompleted: stat.lastCompleted ? new Date(stat.lastCompleted) : undefined,
        }));
        dispatch({ type: 'SET_STATS', payload: stats });
      } catch (error) {
        console.error('Ошибка загрузки статистик:', error);
      }
    }

    // Load userProgress from localStorage
    const savedUserProgress = localStorage.getItem('userProgress');
    if (savedUserProgress) {
      try {
        const parsedProgress = JSON.parse(savedUserProgress);
        dispatch({ type: 'SET_USER_PROGRESS', payload: parsedProgress });
      } catch (error) {
        console.error('Ошибка загрузки прогресса:', error);
        // Initialize with default values if loading fails
        dispatch({ type: 'SET_USER_PROGRESS', payload: { totalXP: 0, streaks: {} } });
      }
    } else {
      // Initialize with default values for new users
      dispatch({ type: 'SET_USER_PROGRESS', payload: { totalXP: 0, streaks: {} } });
    }
    
    isInitialized.current = true;
  }, []);

  // Сохранение данных в localStorage при изменениях (только после инициализации, с debouncing)
  useEffect(() => {
    if (!isInitialized.current) return;
    debouncedSaveHabits(state.habits);
  }, [state.habits, debouncedSaveHabits]);

  useEffect(() => {
    if (!isInitialized.current) return;
    debouncedSaveRecords(state.records);
  }, [state.records, debouncedSaveRecords]);

  useEffect(() => {
    if (!isInitialized.current) return;
    debouncedSaveStats(state.stats);
  }, [state.stats, debouncedSaveStats]);

  useEffect(() => {
    if (!isInitialized.current || !state.userProgress) return;
    debouncedSaveUserProgress(state.userProgress);
  }, [state.userProgress, debouncedSaveUserProgress]);

  const addHabit = useCallback((habitData: Omit<Habit, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newHabit: Habit = {
        ...habitData,
        id: generateUUID(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      dispatch({ type: 'ADD_HABIT', payload: newHabit });
      
      // Начисляем XP за создание привычки (with delay to avoid state update during render)
      if (characterRef.current.addExperience) {
        setTimeout(() => {
          characterRef.current.addExperience?.(25, `Создание привычки "${newHabit.title}"`);
        }, 0);
      }
      
      // Проверяем достижения после добавления привычки
      if (characterRef.current.checkAchievements) {
        setTimeout(() => characterRef.current.checkAchievements?.(), 100);
      }
      
      if (gamificationRef.current.checkAchievements) {
        setTimeout(() => gamificationRef.current.checkAchievements?.(), 100);
      }
    } catch (error) {
      console.error('[HabitContext] Ошибка при добавлении привычки:', error);
      throw error;
    }
  }, []);

  const updateHabit = useCallback((habit: Habit) => {
    const updatedHabit = { ...habit, updatedAt: new Date() };
    dispatch({ type: 'UPDATE_HABIT', payload: updatedHabit });
  }, []);

  const deleteHabit = useCallback((id: string) => {
    dispatch({ type: 'DELETE_HABIT', payload: id });
  }, []);

  const toggleHabitRecord = useCallback((habitId: string, date: string) => {
    const habit = state.habits.find(h => h.id === habitId);
    if (!habit) return;

    const existingRecord = state.records.find(
      record => record.habitId === habitId && record.date === date
    );

    // Если привычка уже была выполнена сегодня (есть запись), не позволяем повторное выполнение
    if (existingRecord) return;

    // Создаем новую запись - одно выполнение в день
    const newRecord: HabitRecord = {
      id: generateUUID(),
      habitId,
      date,
      completed: habit.target === 1, // Если цель = 1, то сразу выполнено
      value: 1,
      createdAt: new Date(),
    };
    dispatch({ type: 'ADD_RECORD', payload: newRecord });
    
    // Calculate and add XP based on habit frequency
    const xpReward = calculateXP(habit.frequency);
    dispatch({ type: 'ADD_XP', payload: xpReward });
    
    // Calculate and update streak
    const updatedRecords = [...state.records, newRecord];
    const existingStreak = state.userProgress?.streaks[habitId];
    const previousStreak = existingStreak?.currentStreak || 0;
    const streakData = calculateStreak(habitId, date, updatedRecords, existingStreak);
    dispatch({ type: 'UPDATE_STREAK', payload: { habitId, streakData } });
    
    // Проверяем, была ли прервана серия и восстановилась ли она
    const currentStreak = streakData.currentStreak;
    const today = format(new Date(), 'yyyy-MM-dd');
    const wasStreakBroken = previousStreak > 0 && currentStreak === 1 && 
      motivationService.isStreakBroken(previousStreak, existingStreak?.lastCompletedDate, today);
    
    // Если серия была прервана и пользователь вернулся - показываем мотивационное сообщение
    if (wasStreakBroken && notificationRef.current.addNotification) {
      setTimeout(() => {
        const recoveryMessage = motivationService.getRecoveryMessage();
        notificationRef.current.addNotification?.({
          type: 'info',
          title: recoveryMessage.title,
          message: recoveryMessage.message,
          duration: 6000
        });
      }, 500);
    }
    
    // Празднование маленьких побед (Tiny Habits принцип)
    if (notificationRef.current.addNotification && currentStreak > 0) {
      // Показываем специальные сообщения для важных вех
      if (currentStreak === 7 || currentStreak === 30 || currentStreak === 66) {
        setTimeout(() => {
          const celebration = motivationService.getCelebrationMessage(currentStreak);
          notificationRef.current.addNotification?.({
            type: 'success',
            title: celebration.title,
            message: celebration.message,
            duration: 5000
          });
        }, wasStreakBroken ? 2000 : 500);
      } else if (currentStreak > 0 && Math.random() < 0.3) {
        // Иногда показываем обычные мотивационные сообщения (30% вероятность)
        setTimeout(() => {
          const celebration = motivationService.getCelebrationMessage(currentStreak);
          notificationRef.current.addNotification?.({
            type: 'success',
            title: celebration.title,
            message: celebration.message,
            duration: 4000
          });
        }, wasStreakBroken ? 2000 : 500);
      }
    }
    
    // Вызываем начисление XP в CharacterContext (через реф, чтобы избежать циклических зависимостей)
    if (characterRef.current.addExperience) {
      characterRef.current.addExperience(xpReward, `Выполнение привычки "${habit.title}"`);
    }
    
    // Проверяем достижения
    if (characterRef.current.checkAchievements) {
      setTimeout(() => characterRef.current.checkAchievements?.(), 100);
    }
    
    if (gamificationRef.current.checkAchievements) {
      setTimeout(() => gamificationRef.current.checkAchievements?.(), 100);
    }
  }, [state.habits, state.records, state.userProgress]);

  const getHabitRecords = useCallback((habitId: string) => {
    return state.records.filter(record => record.habitId === habitId);
  }, [state.records]);

  const getHabitStats = useCallback((habitId: string) => {
    return state.stats.find(stat => stat.habitId === habitId);
  }, [state.stats]);

  const isHabitCompleted = useCallback((habitId: string, date: string) => {
    const record = state.records.find(
      record => record.habitId === habitId && record.date === date
    );
    return record?.completed || false;
  }, [state.records]);

  const isHabitDoneToday = useCallback((habitId: string, date: string) => {
    const record = state.records.find(
      record => record.habitId === habitId && record.date === date
    );
    // Привычка "сделана сегодня" если есть запись (независимо от того, достигнута ли цель)
    return !!record;
  }, [state.records]);

  const getHabitProgress = useCallback((habitId: string, date: string) => {
    const record = state.records.find(
      record => record.habitId === habitId && record.date === date
    );
    return {
      value: record?.value || 0,
      completed: record?.completed || false
    };
  }, [state.records]);

  const removeNotification = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  }, []);

  const addNotification = useCallback((notification: Omit<NotificationProps, 'id' | 'onClose'>) => {
    const newNotification: NotificationProps = {
      ...notification,
      id: generateUUID(),
      onClose: removeNotification,
    };
    dispatch({ type: 'ADD_NOTIFICATION', payload: newNotification });
  }, [removeNotification]);

  // Регистрируем addNotification в реф для использования в других функциях
  useEffect(() => {
    notificationRef.current.addNotification = addNotification;
  }, [addNotification]);

  // Проверка пропущенных дней и показ мотивационных сообщений (на основе исследований)
  // Показываем поддержку пользователям, которые пропустили день
  useEffect(() => {
    if (!isInitialized.current || !state.habits.length || !state.userProgress) return;
    if (!notificationRef.current.addNotification) return;
    
    const today = format(new Date(), 'yyyy-MM-dd');
    const yesterday = format(new Date(Date.now() - 24 * 60 * 60 * 1000), 'yyyy-MM-dd');
    
    // Проверяем каждую привычку на пропуски
    state.habits.forEach(habit => {
      const streak = state.userProgress?.streaks[habit.id];
      if (!streak) return;
      
      // Проверяем, была ли привычка выполнена вчера
      const yesterdayRecord = state.records.find(
        r => r.habitId === habit.id && r.date === yesterday && r.completed
      );
      
      // Проверяем, была ли привычка выполнена сегодня
      const todayRecord = state.records.find(
        r => r.habitId === habit.id && r.date === today && r.completed
      );
      
      // Если была серия >0, но вчера не выполнено и сегодня тоже не выполнено - показываем поддержку
      // Но только если серия была прервана (currentStreak = 0)
      if (streak.currentStreak === 0 && streak.longestStreak > 0 && !todayRecord) {
        // Показываем сообщение только один раз в день
        const lastRecoveryKey = `recovery_${habit.id}_${today}`;
        if (!localStorage.getItem(lastRecoveryKey)) {
          setTimeout(() => {
            const recoveryMessage = motivationService.getRecoveryMessage();
            notificationRef.current.addNotification?.({
              type: 'info',
              title: recoveryMessage.title,
              message: `Для привычки "${habit.title}": ${recoveryMessage.message}`,
              duration: 6000
            });
            localStorage.setItem(lastRecoveryKey, 'true');
          }, 3000); // Показываем через 3 секунды после загрузки
        }
      }
    });
  }, [state.habits, state.records, state.userProgress]);

  const setCharacterRef = useCallback((ref: { addExperience?: (amount: number, reason: string) => void; checkAchievements?: () => void }) => {
    characterRef.current = ref;
  }, []);

  const setGamificationRef = useCallback((ref: { checkAchievements?: () => void }) => {
    gamificationRef.current = ref;
  }, []);

  const getTotalXP = useCallback(() => {
    return state.userProgress?.totalXP || 0;
  }, [state.userProgress]);

  const getHabitStreak = useCallback((habitId: string) => {
    return state.userProgress?.streaks[habitId];
  }, [state.userProgress]);

  // Мемоизируем значение контекста для предотвращения лишних re-renders
  const value: HabitContextType = useMemo(() => ({
    state,
    dispatch,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitRecord,
    getHabitRecords,
    getHabitStats,
    isHabitCompleted,
    isHabitDoneToday,
    getHabitProgress,
    addNotification,
    removeNotification,
    setCharacterRef,
    setGamificationRef,
    getTotalXP,
    getHabitStreak,
  }), [
    state,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitRecord,
    getHabitRecords,
    getHabitStats,
    isHabitCompleted,
    isHabitDoneToday,
    getHabitProgress,
    addNotification,
    removeNotification,
    setCharacterRef,
    setGamificationRef,
    getTotalXP,
    getHabitStreak,
  ]);

  return (
    <HabitContext.Provider value={value}>
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const context = useContext(HabitContext);
  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
}
