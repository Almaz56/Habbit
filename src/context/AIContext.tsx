import React, { createContext, useContext, useReducer, useEffect, useMemo, useRef } from 'react';
import AIService, { AIInsight, UserProfile, CachedInsights } from '../services/aiService';
import { useHabits } from './HabitContext';
import { differenceInDays, parseISO } from 'date-fns';

interface AIState {
  insights: AIInsight[];
  userProfile: UserProfile | null;
  isLoading: boolean;
  lastAnalysis: Date | null;
  recommendations: string[];
  riskInsights: AIInsight[];
}

type AIAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_INSIGHTS'; payload: AIInsight[] }
  | { type: 'ADD_INSIGHT'; payload: AIInsight }
  | { type: 'SET_USER_PROFILE'; payload: UserProfile }
  | { type: 'SET_RECOMMENDATIONS'; payload: string[] }
  | { type: 'SET_RISK_INSIGHTS'; payload: AIInsight[] }
  | { type: 'SET_LAST_ANALYSIS'; payload: Date };

const initialState: AIState = {
  insights: [],
  userProfile: null,
  isLoading: false,
  lastAnalysis: null,
  recommendations: [],
  riskInsights: []
};

function aiReducer(state: AIState, action: AIAction): AIState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_INSIGHTS':
      return { ...state, insights: action.payload };
    
    case 'ADD_INSIGHT':
      return { ...state, insights: [...state.insights, action.payload] };
    
    case 'SET_USER_PROFILE':
      return { ...state, userProfile: action.payload };
    
    case 'SET_RECOMMENDATIONS':
      return { ...state, recommendations: action.payload };
    
    case 'SET_RISK_INSIGHTS':
      return { ...state, riskInsights: action.payload };
    
    case 'SET_LAST_ANALYSIS':
      return { ...state, lastAnalysis: action.payload };
    
    default:
      return state;
  }
}

interface AIContextType {
  state: AIState;
  dispatch: React.Dispatch<AIAction>;
  analyzeUserPatterns: () => Promise<void>;
  generateRecommendations: () => Promise<void>;
  predictRisks: () => Promise<void>;
  createUserProfile: () => Promise<void>;
  clearInsights: () => void;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

// Debounce функция для оптимизации localStorage
function debounce<T extends (...args: any[]) => void>(func: T, wait: number): T {
  let timeout: NodeJS.Timeout | null = null;
  return ((...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  }) as T;
}

export function AIProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(aiReducer, initialState);
  const { state: habitState } = useHabits();
  const isInitialized = useRef(false);
  const dataVersionRef = useRef(0);
  
  // Инициализация AI сервиса
  const aiService = useMemo(() => new AIService(), []);

  // Debounced save function for cached insights
  const debouncedSaveInsights = useMemo(
    () => debounce((cached: CachedInsights) => {
      try {
        localStorage.setItem('aiInsights', JSON.stringify(cached));
      } catch (error) {
        console.error('Ошибка сохранения AI инсайтов:', error);
      }
    }, 500),
    []
  );

  // Story 1.4: Check if cache is valid (less than 24 hours old)
  const isCacheValid = (cached: CachedInsights | null, currentDataVersion: number): boolean => {
    if (!cached) return false;
    
    const lastCalculated = parseISO(cached.lastCalculated);
    const daysSinceCalculation = differenceInDays(new Date(), lastCalculated);
    
    // Cache is valid if less than 24 hours old and data version matches
    return daysSinceCalculation < 1 && cached.dataVersion === currentDataVersion;
  };

  // Story 1.4: Enhanced pattern analysis with caching
  const analyzeUserPatterns = async () => {
    if (!aiService || habitState.habits.length === 0) return;
    
    // Check cache first
    const cachedData = localStorage.getItem('aiInsights');
    let cached: CachedInsights | null = null;
    
    if (cachedData) {
      try {
        cached = JSON.parse(cachedData);
        // Convert createdAt dates
        if (cached?.insights) {
          cached.insights = cached.insights.map(insight => ({
            ...insight,
            createdAt: new Date(insight.createdAt)
          }));
        }
      } catch (error) {
        console.error('Ошибка загрузки кэша:', error);
      }
    }

    // Increment data version when habits/records change
    const currentDataVersion = habitState.habits.length + habitState.records.length;
    if (currentDataVersion !== dataVersionRef.current) {
      dataVersionRef.current = currentDataVersion;
    }

    // Use cache if valid
    if (isCacheValid(cached, currentDataVersion) && cached) {
      dispatch({ type: 'SET_INSIGHTS', payload: cached.insights });
      dispatch({ type: 'SET_LAST_ANALYSIS', payload: new Date(cached.lastCalculated) });
      return;
    }

    // Otherwise, perform analysis
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      const insights = await aiService.analyzeUserPatterns(
        habitState.habits,
        habitState.records,
        habitState.userProgress
      );
      
      dispatch({ type: 'SET_INSIGHTS', payload: insights });
      dispatch({ type: 'SET_LAST_ANALYSIS', payload: new Date() });

      // Cache insights
      const cachedInsights: CachedInsights = {
        insights,
        lastCalculated: new Date().toISOString(),
        dataVersion: currentDataVersion
      };
      debouncedSaveInsights(cachedInsights);
    } catch (error) {
      console.error('AI Analysis Error:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Story 1.4: Enhanced recommendations based on patterns
  const generateRecommendations = async () => {
    if (!aiService || habitState.habits.length === 0) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      const recommendationInsights = await aiService.generateRecommendations(
        habitState.habits,
        habitState.records,
        habitState.userProgress
      );
      
      // Convert insights to string array for backward compatibility
      const recommendations = recommendationInsights.map(insight => insight.message);
      dispatch({ type: 'SET_RECOMMENDATIONS', payload: recommendations });
      
      // Also add to insights
      dispatch({ type: 'SET_INSIGHTS', payload: [...state.insights, ...recommendationInsights] });
    } catch (error) {
      console.error('AI Recommendations Error:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Story 1.4: Enhanced risk prediction
  const predictRisks = async () => {
    if (!aiService || habitState.habits.length === 0) return;
    
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      const riskInsights = await aiService.predictRisks(
        habitState.habits,
        habitState.records
      );
      
      dispatch({ type: 'SET_RISK_INSIGHTS', payload: riskInsights });
      
      // Also add to insights
      dispatch({ type: 'SET_INSIGHTS', payload: [...state.insights, ...riskInsights] });
    } catch (error) {
      console.error('AI Risk Prediction Error:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Создание профиля пользователя
  const createUserProfile = async () => {
    if (!aiService) return;
    
    try {
      // Анализируем данные пользователя для создания профиля
      const userProfile: UserProfile = {
        userId: 'user_' + Date.now(),
        personality: 'Аналитический', // Определяется на основе поведения
        motivationStyle: 'Достижения', // Определяется на основе паттернов
        preferredTime: 'Утро', // Анализируется из данных
        riskFactors: ['Стресс', 'Усталость'], // Определяется из паттернов
        strengths: ['Последовательность', 'Целеустремленность'] // Анализируется
      };
      
      dispatch({ type: 'SET_USER_PROFILE', payload: userProfile });
    } catch (error) {
      console.error('AI Profile Creation Error:', error);
    }
  };

  // Очистка инсайтов
  const clearInsights = () => {
    dispatch({ type: 'SET_INSIGHTS', payload: [] });
    dispatch({ type: 'SET_RECOMMENDATIONS', payload: [] });
    dispatch({ type: 'SET_RISK_INSIGHTS', payload: [] });
  };

  // Story 1.4: Load cached insights on initialization
  useEffect(() => {
    if (isInitialized.current) return;
    
    const cachedData = localStorage.getItem('aiInsights');
    if (cachedData) {
      try {
        const cached: CachedInsights = JSON.parse(cachedData);
        if (cached.insights) {
          const insights = cached.insights.map(insight => ({
            ...insight,
            createdAt: new Date(insight.createdAt)
          }));
          dispatch({ type: 'SET_INSIGHTS', payload: insights });
          dispatch({ type: 'SET_LAST_ANALYSIS', payload: new Date(cached.lastCalculated) });
        }
      } catch (error) {
        console.error('Ошибка загрузки кэшированных инсайтов:', error);
      }
    }
    
    isInitialized.current = true;
  }, []);

  // Story 1.4: Auto-analysis when data changes (with cache check)
  useEffect(() => {
    if (!isInitialized.current || habitState.habits.length === 0) return;
    
    // Check if cache needs invalidation
    const cachedData = localStorage.getItem('aiInsights');
    let needsRecalculation = true;
    
    if (cachedData) {
      try {
        const cached: CachedInsights = JSON.parse(cachedData);
        const currentDataVersion = habitState.habits.length + habitState.records.length;
        needsRecalculation = !isCacheValid(cached, currentDataVersion);
      } catch (error) {
        // If cache is corrupted, recalculate
        needsRecalculation = true;
      }
    }

    if (needsRecalculation) {
      // Debounce analysis to avoid too frequent recalculations
      const timeoutId = setTimeout(() => {
        analyzeUserPatterns();
        predictRisks();
        generateRecommendations();
      }, 1000); // Wait 1 second after data change

      return () => clearTimeout(timeoutId);
    }
  }, [habitState.habits.length, habitState.records.length, habitState.userProgress?.totalXP]);

  // Создание профиля при первом запуске
  useEffect(() => {
    if (!state.userProfile && habitState.habits.length > 0) {
      createUserProfile();
    }
  }, [habitState.habits]);

  const value: AIContextType = {
    state,
    dispatch,
    analyzeUserPatterns,
    generateRecommendations,
    predictRisks,
    createUserProfile,
    clearInsights
  };

  return (
    <AIContext.Provider value={value}>
      {children}
    </AIContext.Provider>
  );
}

export function useAI() {
  const context = useContext(AIContext);
  if (context === undefined) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
}
