import React, { createContext, useContext, useReducer, useEffect, useMemo, useCallback, useRef } from 'react';
import { Character, CharacterStage, Achievement, LevelReward, CHARACTER_STAGES, ACHIEVEMENTS, LEVEL_REWARDS, CharacterProgress } from '../types/character';
import { useHabits } from './HabitContext';
import { StreakData } from '../types/habit';

interface CharacterState {
  character: Character | null;
  isLoading: boolean;
  levelUpNotification: LevelReward | null;
  newAchievements: Achievement[];
  level: number;
  totalXp: number;
  emotion: 'happy' | 'encouraging' | 'concerned'; // Story 1.3
  xpProgress: number; // XP progress to next level (0-100)
}

type CharacterAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_CHARACTER'; payload: Character }
  | { type: 'UPDATE_CHARACTER'; payload: Partial<Character> }
  | { type: 'ADD_EXPERIENCE'; payload: number }
  | { type: 'UNLOCK_ACHIEVEMENT'; payload: Achievement }
  | { type: 'SET_LEVEL_UP'; payload: LevelReward | null }
  | { type: 'SET_NEW_ACHIEVEMENTS'; payload: Achievement[] }
  | { type: 'SET_LEVEL'; payload: number }
  | { type: 'SET_EMOTION'; payload: 'happy' | 'encouraging' | 'concerned' }
  | { type: 'SET_XP_PROGRESS'; payload: number }
  | { type: 'SET_CHARACTER_PROGRESS'; payload: CharacterProgress };

const initialState: CharacterState = {
  character: null,
  isLoading: false,
  levelUpNotification: null,
  newAchievements: [],
  level: 1,
  totalXp: 0,
  emotion: 'encouraging',
  xpProgress: 0
};

function characterReducer(state: CharacterState, action: CharacterAction): CharacterState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_CHARACTER':
      return { ...state, character: action.payload };
    
    case 'UPDATE_CHARACTER':
      return {
        ...state,
        character: state.character ? { ...state.character, ...action.payload } : null
      };
    
    case 'ADD_EXPERIENCE':
      if (!state.character) return state;
      
      const newExp = state.character.experience + action.payload;
      const newLevel = calculateLevel(newExp);
      const currentStage = getCharacterStage(newLevel);
      const expToNext = calculateExpToNext(newLevel);
      
      // Обновляем level и totalXp
      const updatedState = {
        ...state,
        level: newLevel,
        totalXp: newExp
      };
      
      // Проверяем на повышение уровня
      const levelUpReward = newLevel > state.character.level ? 
        LEVEL_REWARDS.find(r => r.level === newLevel) || null : null;
      
      return {
        ...updatedState,
        character: {
          ...state.character,
          experience: newExp,
          level: newLevel,
          stage: currentStage,
          experienceToNext: expToNext
        },
        levelUpNotification: levelUpReward
      };
    
    case 'UNLOCK_ACHIEVEMENT':
      if (!state.character) return state;
      
      const updatedAchievements = state.character.achievements.map(ach =>
        ach.id === action.payload.id ? { ...ach, unlocked: true, unlockedAt: new Date() } : ach
      );
      
      return {
        ...state,
        character: {
          ...state.character,
          achievements: updatedAchievements
        },
        newAchievements: [...state.newAchievements, action.payload]
      };
    
    case 'SET_LEVEL_UP':
      return { ...state, levelUpNotification: action.payload };
    
    case 'SET_NEW_ACHIEVEMENTS':
      return { ...state, newAchievements: action.payload };
    
    case 'SET_LEVEL':
      return { ...state, level: action.payload };
    
    case 'SET_EMOTION':
      return { 
        ...state, 
        emotion: action.payload,
        character: state.character ? {
          ...state.character,
          appearance: {
            ...state.character.appearance,
            emotion: action.payload
          }
        } : null
      };
    
    case 'SET_XP_PROGRESS':
      return { ...state, xpProgress: action.payload };
    
    case 'SET_CHARACTER_PROGRESS':
      return {
        ...state,
        level: action.payload.level,
        totalXp: action.payload.totalXP,
        emotion: action.payload.emotion
      };
    
    default:
      return state;
  }
}

interface CharacterContextType {
  state: CharacterState;
  dispatch: React.Dispatch<CharacterAction>;
  createCharacter: (name: string) => void;
  addExperience: (amount: number, reason: string) => void;
  checkAchievements: () => void;
  updateCharacterStats: () => void;
  dismissLevelUp: () => void;
  dismissNewAchievements: () => void;
  updateEmotion: () => void; // Story 1.3
  updateLevelFromXP: (totalXP: number) => void; // Story 1.3
}

const CharacterContext = createContext<CharacterContextType | undefined>(undefined);

// Debounce функция для оптимизации localStorage
function debounce<T extends (...args: any[]) => void>(func: T, wait: number): T {
  let timeout: NodeJS.Timeout | null = null;
  return ((...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  }) as T;
}

export function CharacterProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(characterReducer, initialState);
  const { state: habitState, setCharacterRef, getTotalXP, getHabitStreak } = useHabits();
  const isInitialized = useRef(false);
  const prevTotalXPRef = useRef<number>(0);
  const prevStreaksKeyRef = useRef<string>('');

  // Debounced save function for characterProgress
  const debouncedSaveCharacterProgress = useMemo(
    () => debounce((progress: CharacterProgress) => {
      try {
        localStorage.setItem('characterProgress', JSON.stringify(progress));
      } catch (error) {
        console.error('Ошибка сохранения прогресса персонажа:', error);
      }
    }, 500),
    []
  );

  // Создание нового персонажа
  const createCharacter = (name: string) => {
    const newCharacter: Character = {
      id: 'character_' + Date.now(),
      name: name || 'Хабби',
      level: 1,
      experience: 0,
      experienceToNext: 100,
      stage: CHARACTER_STAGES[0],
      appearance: {
        avatar: '🥚',
        color: '#94a3b8',
        accessories: [],
        background: 'default',
        mood: 'happy',
        emotion: 'encouraging' // Story 1.3
      },
      personality: {
        traits: ['любознательный', 'мотивированный'],
        motivationStyle: 'achiever',
        communicationStyle: 'encouraging'
      },
      stats: {
        totalHabits: 0,
        completedHabits: 0,
        currentStreak: 0,
        longestStreak: 0,
        totalDays: 0,
        perfectDays: 0,
        consistency: 0,
        growth: 0
      },
      achievements: ACHIEVEMENTS.map(ach => ({
        ...ach,
        unlocked: false,
        progress: 0
      })),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    dispatch({ type: 'SET_CHARACTER', payload: newCharacter });
  };

  // Добавление опыта
  const addExperience = (amount: number, reason: string) => {
    console.log(`🎯 Получено ${amount} XP за: ${reason}`);
    dispatch({ type: 'ADD_EXPERIENCE', payload: amount });
  };

  // Проверка достижений
  const checkAchievements = () => {
    if (!state.character) return;

    const newUnlockedAchievements: Achievement[] = [];

    state.character.achievements.forEach(achievement => {
      if (achievement.unlocked) return;

      let progress = 0;
      let shouldUnlock = false;

      switch (achievement.id) {
        case 'first_habit':
          progress = habitState.habits.length >= 1 ? 1 : 0;
          shouldUnlock = progress >= achievement.maxProgress;
          break;
        
        case 'week_streak':
          progress = Math.min(state.character?.stats.currentStreak || 0, 7);
          shouldUnlock = progress >= 7;
          break;
        
        case 'month_streak':
          progress = Math.min(state.character?.stats.currentStreak || 0, 30);
          shouldUnlock = progress >= 30;
          break;
        
        case 'perfect_week':
          // Логика для идеальной недели
          progress = (state.character?.stats.perfectDays || 0) >= 7 ? 7 : 0;
          shouldUnlock = progress >= 7;
          break;
        
        case 'habit_master':
          progress = Math.min(habitState.habits.length, 10);
          shouldUnlock = progress >= 10;
          break;
        
        case 'century_club':
          progress = Math.min(state.character?.stats.currentStreak || 0, 100);
          shouldUnlock = progress >= 100;
          break;
      }

      if (shouldUnlock) {
        const unlockedAchievement = {
          ...achievement,
          unlocked: true,
          unlockedAt: new Date(),
          progress: achievement.maxProgress
        };
        
        newUnlockedAchievements.push(unlockedAchievement);
        dispatch({ type: 'UNLOCK_ACHIEVEMENT', payload: unlockedAchievement });
        
        // Добавляем опыт за достижение
        addExperience(achievement.reward.experience, `Достижение: ${achievement.title}`);
      }
    });

    if (newUnlockedAchievements.length > 0) {
      dispatch({ type: 'SET_NEW_ACHIEVEMENTS', payload: newUnlockedAchievements });
    }
  };

  // Обновление статистики персонажа
  const updateCharacterStats = () => {
    if (!state.character) return;

    const totalHabits = habitState.habits.length;
    const completedToday = habitState.records.filter(
      record => record.date === new Date().toISOString().split('T')[0] && record.completed
    ).length;
    
    const currentStreak = calculateCurrentStreak(habitState.records);
    const longestStreak = calculateLongestStreak(habitState.records);
    const totalDays = new Set(habitState.records.map(r => r.date)).size;
    const perfectDays = calculatePerfectDays(habitState.records, habitState.habits);
    const consistency = totalDays > 0 ? (perfectDays / totalDays) * 100 : 0;

    const updatedStats = {
      totalHabits,
      completedHabits: completedToday,
      currentStreak,
      longestStreak,
      totalDays,
      perfectDays,
      consistency,
      growth: state.character.level
    };

    dispatch({ type: 'UPDATE_CHARACTER', payload: { stats: updatedStats } });
  };

  // Закрытие уведомления о повышении уровня
  const dismissLevelUp = () => {
    dispatch({ type: 'SET_LEVEL_UP', payload: null });
  };

  // Закрытие уведомлений о новых достижениях
  const dismissNewAchievements = () => {
    dispatch({ type: 'SET_NEW_ACHIEVEMENTS', payload: [] });
  };

  // Story 1.3: Update level from total XP (memoized to prevent infinite loops)
  const updateLevelFromXP = useCallback((totalXP: number) => {
    const newLevel = calculateLevel(totalXP);
    const currentLevel = state.level;
    const currentXPProgress = calculateXPProgress(totalXP, newLevel);
    
    // Only update if level actually changed
    if (newLevel !== currentLevel) {
      dispatch({ type: 'SET_LEVEL', payload: newLevel });
      dispatch({ type: 'SET_XP_PROGRESS', payload: currentXPProgress });
      
      // Check for level up
      if (newLevel > currentLevel) {
        const levelUpReward = LEVEL_REWARDS.find(r => r.level === newLevel);
        if (levelUpReward) {
          dispatch({ type: 'SET_LEVEL_UP', payload: levelUpReward });
        }
      }
    } else {
      // Only update XP progress if it changed
      if (Math.abs(state.xpProgress - currentXPProgress) > 0.01) {
        dispatch({ type: 'SET_XP_PROGRESS', payload: currentXPProgress });
      }
    }
    
    // Update total XP in state only if it changed
    if (state.totalXp !== totalXP) {
      dispatch({ type: 'SET_CHARACTER_PROGRESS', payload: {
        level: newLevel,
        totalXP: totalXP,
        emotion: state.emotion
      }});
    }
  }, [state.level, state.totalXp, state.emotion, state.xpProgress]);

  // Story 1.3: Update emotion based on streaks and completion rate (memoized)
  const updateEmotion = useCallback(() => {
    if (!habitState?.userProgress) return;
    
    const streaks = habitState.userProgress.streaks || {};
    const activeStreaks = Object.values(streaks).filter(s => s && s.currentStreak > 0);
    
    // Calculate recent completion rate (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentRecords = (habitState?.records || []).filter(r => {
      if (!r || !r.date) return false;
      const recordDate = new Date(r.date);
      return recordDate >= sevenDaysAgo && r.completed;
    });
    const recentCompletionRate = (habitState?.habits?.length || 0) > 0 
      ? recentRecords.length / ((habitState.habits.length || 1) * 7)
      : 0;
    
    const newEmotion = calculateEmotion(streaks, recentCompletionRate);
    
    // Only dispatch if emotion actually changed
    if (state.emotion !== newEmotion) {
      dispatch({ type: 'SET_EMOTION', payload: newEmotion });
    }
  }, [habitState?.userProgress, habitState?.records, habitState?.habits, state.emotion]);

  // Загрузка персонажа из localStorage
  useEffect(() => {
    const savedCharacter = localStorage.getItem('character');
    if (savedCharacter) {
      try {
        const character = JSON.parse(savedCharacter);
        dispatch({ type: 'SET_CHARACTER', payload: character });
      } catch (error) {
        console.error('Error loading character:', error);
      }
    } else {
      // Создаем персонажа по умолчанию
      createCharacter('Хабби');
    }
  }, []);

  // Сохранение персонажа в localStorage
  useEffect(() => {
    if (state.character) {
      localStorage.setItem('character', JSON.stringify(state.character));
    }
  }, [state.character]);

  // Story 1.3: Load character progress from localStorage on initialization
  useEffect(() => {
    if (isInitialized.current) return;
    
    const savedProgress = localStorage.getItem('characterProgress');
    if (savedProgress) {
      try {
        const parsed: CharacterProgress = JSON.parse(savedProgress);
        dispatch({ type: 'SET_CHARACTER_PROGRESS', payload: parsed });
        dispatch({ type: 'SET_XP_PROGRESS', payload: calculateXPProgress(parsed.totalXP, parsed.level) });
      } catch (error) {
        console.error('Ошибка загрузки прогресса персонажа:', error);
      }
    }
    
    isInitialized.current = true;
  }, []);

  // Story 1.3: Update level and emotion when userProgress changes (оптимизировано)
  useEffect(() => {
    if (!isInitialized.current || !habitState?.userProgress) return;
    
    const totalXP = habitState.userProgress.totalXP || 0;
    const streaks = habitState.userProgress.streaks || {};
    
    // Only update if totalXP actually changed (use ref to track previous value)
    if (totalXP !== prevTotalXPRef.current) {
      prevTotalXPRef.current = totalXP;
      updateLevelFromXP(totalXP);
    }
    
    // Update emotion only if streaks changed (check by stringifying)
    const streaksKey = JSON.stringify(Object.keys(streaks).sort());
    if (streaksKey !== prevStreaksKeyRef.current) {
      prevStreaksKeyRef.current = streaksKey;
      updateEmotion();
    }
  }, [habitState?.userProgress?.totalXP, habitState?.userProgress?.streaks]);

  // Регистрация рефов для интеграции с HabitContext
  useEffect(() => {
    setCharacterRef({
      addExperience,
      checkAchievements
    });
  }, [addExperience, checkAchievements, setCharacterRef]);

  // Обновление статистики при изменении привычек (оптимизировано - только при реальных изменениях)
  const prevHabitsLengthRef = useRef<number>(0);
  const prevRecordsLengthRef = useRef<number>(0);
  
  useEffect(() => {
    if (!state.character) return;
    
    const habitsLength = habitState.habits.length;
    const recordsLength = habitState.records.length;
    
    // Обновляем только если количество изменилось
    if (habitsLength !== prevHabitsLengthRef.current || recordsLength !== prevRecordsLengthRef.current) {
      prevHabitsLengthRef.current = habitsLength;
      prevRecordsLengthRef.current = recordsLength;
      updateCharacterStats();
      checkAchievements();
    }
  }, [habitState.habits.length, habitState.records.length, state.character]);

  const value: CharacterContextType = {
    state,
    dispatch,
    createCharacter,
    addExperience,
    checkAchievements,
    updateCharacterStats,
    dismissLevelUp,
    dismissNewAchievements,
    updateEmotion,
    updateLevelFromXP
  };

  return (
    <CharacterContext.Provider value={value}>
      {children}
    </CharacterContext.Provider>
  );
}

export function useCharacter() {
  const context = useContext(CharacterContext);
  if (context === undefined) {
    throw new Error('useCharacter must be used within a CharacterProvider');
  }
  return context;
}

// Вспомогательные функции
// Story 1.3: Updated level calculation with exponential curve
function calculateLevel(totalXP: number): number {
  if (totalXP < 100) return 1;
  if (totalXP < 250) return 2;
  if (totalXP < 500) return 3;
  if (totalXP < 1000) return 4;
  return 5; // Max level for now (can be extended)
}

function calculateXPProgress(totalXP: number, currentLevel: number): number {
  const thresholds = [0, 100, 250, 500, 1000];
  const currentThreshold = thresholds[currentLevel - 1] || 0;
  const nextThreshold = thresholds[currentLevel] || 1000;
  const progress = totalXP - currentThreshold;
  const range = nextThreshold - currentThreshold;
  return range > 0 ? Math.min((progress / range) * 100, 100) : 100;
}

function calculateExpToNext(level: number): number {
  const thresholds = [0, 100, 250, 500, 1000];
  const currentThreshold = thresholds[level - 1] || 0;
  const nextThreshold = thresholds[level] || 1000;
  return nextThreshold - currentThreshold;
}

// Story 1.3: Calculate emotion based on streaks and completion rate
function calculateEmotion(
  streaks: Record<string, StreakData>,
  recentCompletionRate: number
): 'happy' | 'encouraging' | 'concerned' {
  const activeStreaks = Object.values(streaks).filter(s => s.currentStreak > 0);
  if (activeStreaks.length > 0) return 'happy';
  if (recentCompletionRate > 0.7) return 'encouraging';
  return 'concerned';
}

function getCharacterStage(level: number): CharacterStage {
  return CHARACTER_STAGES.find(stage => level >= stage.minLevel && level <= stage.maxLevel) || CHARACTER_STAGES[0];
}

function calculateCurrentStreak(records: any[]): number {
  // Упрощенная логика для текущей серии
  const today = new Date().toISOString().split('T')[0];
  let streak = 0;
  let currentDate = new Date(today);
  
  while (true) {
    const dateStr = currentDate.toISOString().split('T')[0];
    const dayRecords = records.filter(r => r.date === dateStr && r.completed);
    
    if (dayRecords.length === 0) break;
    
    streak++;
    currentDate.setDate(currentDate.getDate() - 1);
  }
  
  return streak;
}

function calculateLongestStreak(records: any[]): number {
  // Упрощенная логика для самой длинной серии
  return Math.max(calculateCurrentStreak(records), 0);
}

function calculatePerfectDays(records: any[], habits: any[]): number {
  if (habits.length === 0) return 0;
  
  const dates = [...new Set(records.map(r => r.date))];
  let perfectDays = 0;
  
  dates.forEach(date => {
    const dayRecords = records.filter(r => r.date === date && r.completed);
    if (dayRecords.length === habits.length) {
      perfectDays++;
    }
  });
  
  return perfectDays;
}
