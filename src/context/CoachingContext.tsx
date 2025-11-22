import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CoachingState, CoachingContextType, Article, Course, DailyTip, CoachingSession, CoachingResponse } from '../types/coaching';
import CoachingService from '../services/coachingService';
import AIService from '../services/aiService';

const initialState: CoachingState = {
  articles: [],
  courses: [],
  dailyTips: [],
  sessions: [],
  bookmarks: [],
  readingHistory: [],
  isLoading: false,
  error: null,
};

type CoachingAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_ARTICLES'; payload: Article[] }
  | { type: 'SET_COURSES'; payload: Course[] }
  | { type: 'SET_DAILY_TIPS'; payload: DailyTip[] }
  | { type: 'SET_SESSIONS'; payload: CoachingSession[] }
  | { type: 'ADD_BOOKMARK'; payload: string }
  | { type: 'REMOVE_BOOKMARK'; payload: string }
  | { type: 'ADD_READING_HISTORY'; payload: string }
  | { type: 'UPDATE_COURSE_PROGRESS'; payload: { courseId: string; progress: number } }
  | { type: 'COMPLETE_LESSON'; payload: string }
  | { type: 'ENROLL_COURSE'; payload: string }
  | { type: 'LIKE_TIP'; payload: string }
  | { type: 'MARK_TIP_READ'; payload: string };

function coachingReducer(state: CoachingState, action: CoachingAction): CoachingState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };

    case 'SET_ARTICLES':
      return { ...state, articles: action.payload, isLoading: false, error: null };

    case 'SET_COURSES':
      return { ...state, courses: action.payload, isLoading: false, error: null };

    case 'SET_DAILY_TIPS':
      return { ...state, dailyTips: action.payload, isLoading: false, error: null };

    case 'SET_SESSIONS':
      return { ...state, sessions: action.payload, isLoading: false, error: null };

    case 'ADD_BOOKMARK':
      return { ...state, bookmarks: [...state.bookmarks, action.payload] };

    case 'REMOVE_BOOKMARK':
      return { ...state, bookmarks: state.bookmarks.filter(id => id !== action.payload) };

    case 'ADD_READING_HISTORY':
      return { ...state, readingHistory: [...state.readingHistory, action.payload] };

    case 'UPDATE_COURSE_PROGRESS':
      return {
        ...state,
        courses: state.courses.map(course =>
          course.id === action.payload.courseId
            ? { ...course, progress: action.payload.progress }
            : course
        ),
      };

    case 'COMPLETE_LESSON':
      return {
        ...state,
        courses: state.courses.map(course => ({
          ...course,
          lessons: course.lessons.map(lesson =>
            lesson.id === action.payload
              ? { ...lesson, isCompleted: true, completedAt: new Date() }
              : lesson
          ),
        })),
      };

    case 'ENROLL_COURSE':
      return {
        ...state,
        courses: state.courses.map(course =>
          course.id === action.payload
            ? { ...course, isEnrolled: true, enrolledAt: new Date() }
            : course
        ),
      };

    case 'LIKE_TIP':
      return {
        ...state,
        dailyTips: state.dailyTips.map(tip =>
          tip.id === action.payload
            ? { ...tip, isLiked: true, likedAt: new Date() }
            : tip
        ),
      };

    case 'MARK_TIP_READ':
      return {
        ...state,
        dailyTips: state.dailyTips.map(tip =>
          tip.id === action.payload
            ? { ...tip, isRead: true, readAt: new Date() }
            : tip
        ),
      };

    default:
      return state;
  }
}

const CoachingContext = createContext<CoachingContextType | undefined>(undefined);

export function CoachingProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(coachingReducer, initialState);

  // Инициализация сервисов
  const aiService = new AIService();
  const coachingService = new CoachingService(aiService);

  // Загрузка данных из localStorage
  useEffect(() => {
    const savedBookmarks = localStorage.getItem('coachingBookmarks');
    const savedReadingHistory = localStorage.getItem('coachingReadingHistory');
    const savedSessions = localStorage.getItem('coachingSessions');

    if (savedBookmarks) {
      try {
        dispatch({ type: 'ADD_BOOKMARK', payload: JSON.parse(savedBookmarks) });
      } catch (error) {
        console.error('Error loading bookmarks:', error);
      }
    }

    if (savedReadingHistory) {
      try {
        dispatch({ type: 'ADD_READING_HISTORY', payload: JSON.parse(savedReadingHistory) });
      } catch (error) {
        console.error('Error loading reading history:', error);
      }
    }

    if (savedSessions) {
      try {
        const sessions = JSON.parse(savedSessions).map((session: any) => ({
          ...session,
          completedAt: session.completedAt ? new Date(session.completedAt) : undefined,
        }));
        dispatch({ type: 'SET_SESSIONS', payload: sessions });
      } catch (error) {
        console.error('Error loading sessions:', error);
      }
    }
  }, []);

  // Сохранение данных в localStorage
  useEffect(() => {
    localStorage.setItem('coachingBookmarks', JSON.stringify(state.bookmarks));
  }, [state.bookmarks]);

  useEffect(() => {
    localStorage.setItem('coachingReadingHistory', JSON.stringify(state.readingHistory));
  }, [state.readingHistory]);

  useEffect(() => {
    localStorage.setItem('coachingSessions', JSON.stringify(state.sessions));
  }, [state.sessions]);

  // Получение статей
  const getArticles = async (category?: string, difficulty?: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const articles = await coachingService.getArticles(category, difficulty);
      dispatch({ type: 'SET_ARTICLES', payload: articles });
      return articles;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка загрузки статей' });
      return [];
    }
  };

  // Получение курсов
  const getCourses = async (category?: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const courses = await coachingService.getCourses(category);
      dispatch({ type: 'SET_COURSES', payload: courses });
      return courses;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка загрузки курсов' });
      return [];
    }
  };

  // Получение ежедневного совета
  const getDailyTip = async () => {
    try {
      const tip = await coachingService.getDailyTip();
      if (tip) {
        dispatch({ type: 'SET_DAILY_TIPS', payload: [tip] });
      }
      return tip;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка загрузки совета' });
      return null;
    }
  };

  // Добавление в закладки
  const bookmarkArticle = (articleId: string) => {
    dispatch({ type: 'ADD_BOOKMARK', payload: articleId });
  };

  // Удаление из закладок
  const unbookmarkArticle = (articleId: string) => {
    dispatch({ type: 'REMOVE_BOOKMARK', payload: articleId });
  };

  // Запись на курс
  const enrollInCourse = (courseId: string) => {
    dispatch({ type: 'ENROLL_COURSE', payload: courseId });
  };

  // Завершение урока
  const completeLesson = (lessonId: string) => {
    dispatch({ type: 'COMPLETE_LESSON', payload: lessonId });
  };

  // Начало коучинговой сессии
  const startCoachingSession = async (type: string) => {
    try {
      const session = await coachingService.createCoachingSession(type);
      dispatch({ type: 'SET_SESSIONS', payload: [...state.sessions, session] });
      return session;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка создания сессии' });
      return null;
    }
  };

  // Завершение коучинговой сессии
  const completeCoachingSession = async (sessionId: string, responses: CoachingResponse[]) => {
    try {
      const session = state.sessions.find(s => s.id === sessionId);
      if (!session) return;

      const updatedSession = {
        ...session,
        responses,
        completedAt: new Date(),
      };

      const analysis = await coachingService.analyzeCoachingSession(updatedSession);
      const finalSession = {
        ...updatedSession,
        insights: analysis.insights,
        recommendations: analysis.recommendations,
      };

      dispatch({
        type: 'SET_SESSIONS',
        payload: state.sessions.map(s => (s.id === sessionId ? finalSession : s)),
      });

      return finalSession;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка завершения сессии' });
      return null;
    }
  };

  // Лайк совета
  const likeTip = (tipId: string) => {
    dispatch({ type: 'LIKE_TIP', payload: tipId });
  };

  // Отметка совета как прочитанного
  const markTipAsRead = (tipId: string) => {
    dispatch({ type: 'MARK_TIP_READ', payload: tipId });
  };

  const value: CoachingContextType = {
    state,
    getArticles,
    getCourses,
    getDailyTip,
    bookmarkArticle,
    unbookmarkArticle,
    enrollInCourse,
    completeLesson,
    startCoachingSession,
    completeCoachingSession,
    likeTip,
    markTipAsRead,
  };

  return (
    <CoachingContext.Provider value={value}>
      {children}
    </CoachingContext.Provider>
  );
}

export function useCoaching() {
  const context = useContext(CoachingContext);
  if (context === undefined) {
    throw new Error('useCoaching must be used within a CoachingProvider');
  }
  return context;
}
