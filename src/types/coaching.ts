// Типы для системы коучинга и образовательного контента

export interface Article {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  category: 'psychology' | 'science' | 'tips' | 'motivation' | 'techniques';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  readTime: number; // в минутах
  tags: string[];
  author: string;
  publishedAt: Date;
  views: number;
  likes: number;
  isBookmarked?: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: number; // в днях
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: 'habits' | 'productivity' | 'health' | 'mindfulness' | 'goals';
  lessons: Lesson[];
  progress: number; // 0-100
  isEnrolled: boolean;
  isCompleted: boolean;
  enrolledAt?: Date;
  completedAt?: Date;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  content: string;
  type: 'video' | 'article' | 'exercise' | 'quiz';
  duration: number; // в минутах
  order: number;
  isCompleted: boolean;
  completedAt?: Date;
  resources?: Resource[];
}

export interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'audio' | 'link';
  url: string;
  size?: number; // в MB
}

export interface DailyTip {
  id: string;
  title: string;
  content: string;
  category: 'motivation' | 'technique' | 'science' | 'mindfulness';
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: number; // в минутах
  isRead: boolean;
  readAt?: Date;
  isLiked: boolean;
  likedAt?: Date;
}

export interface CoachingSession {
  id: string;
  type: 'daily_checkin' | 'weekly_review' | 'goal_setting' | 'crisis_support';
  title: string;
  description: string;
  questions: CoachingQuestion[];
  responses: CoachingResponse[];
  completedAt?: Date;
  insights: string[];
  recommendations: string[];
}

export interface CoachingQuestion {
  id: string;
  text: string;
  type: 'text' | 'scale' | 'multiple_choice' | 'yes_no';
  options?: string[];
  required: boolean;
  order: number;
}

export interface CoachingResponse {
  questionId: string;
  answer: string | number;
  answeredAt: Date;
}

export interface CoachingState {
  articles: Article[];
  courses: Course[];
  dailyTips: DailyTip[];
  sessions: CoachingSession[];
  bookmarks: string[];
  readingHistory: string[];
  currentCourse?: string;
  isLoading: boolean;
  error: string | null;
}

export interface CoachingContextType {
  state: CoachingState;
  getArticles: (category?: string, difficulty?: string) => Promise<Article[]>;
  getCourses: (category?: string) => Promise<Course[]>;
  getDailyTip: () => Promise<DailyTip | null>;
  bookmarkArticle: (articleId: string) => void;
  unbookmarkArticle: (articleId: string) => void;
  enrollInCourse: (courseId: string) => void;
  completeLesson: (lessonId: string) => void;
  startCoachingSession: (type: string) => void;
  completeCoachingSession: (sessionId: string, responses: CoachingResponse[]) => void;
  likeTip: (tipId: string) => void;
  markTipAsRead: (tipId: string) => void;
}
