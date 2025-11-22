import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCoaching } from '../context/CoachingContext';
import { BookOpen, GraduationCap, Lightbulb, MessageCircle, Star, Clock, Users, TrendingUp, Wind, Search, Sparkles, Target, Brain } from 'lucide-react';
import PsychologyService from '../services/psychologyService';
import BreathingExercise from './BreathingExercise';
import MeditationGuide from './MeditationGuide';
import AffirmationGenerator from './AffirmationGenerator';
import GoalFrameworks from './GoalFrameworks';

export default function CoachingHub() {
  const { state, getArticles, getDailyTip, bookmarkArticle, unbookmarkArticle, likeTip, markTipAsRead } = useCoaching();
  const [activeTab, setActiveTab] = useState<'articles' | 'tips' | 'sessions' | 'psychology' | 'exercises' | 'frameworks'>('tips');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>(''); // Story 1.8: Search functionality
  
  const psychologyService = new PsychologyService();
  const psychologyData = psychologyService.getAllData();

  useEffect(() => {
    // Загружаем данные при монтировании
    if (activeTab === 'articles') {
      getArticles(selectedCategory);
    } else if (activeTab === 'tips') {
      getDailyTip();
    }
  }, [activeTab, selectedCategory]);

  const categories = [
    { id: '', name: 'Все', icon: '📚' },
    { id: 'psychology', name: 'Психология', icon: '🧠' },
    { id: 'science', name: 'Наука', icon: '🔬' },
    { id: 'tips', name: 'Советы', icon: '💡' },
    { id: 'motivation', name: 'Мотивация', icon: '🚀' },
    { id: 'techniques', name: 'Техники', icon: '⚡' }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'psychology': return '🧠';
      case 'science': return '🔬';
      case 'tips': return '💡';
      case 'motivation': return '🚀';
      case 'techniques': return '⚡';
      default: return '📚';
    }
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Заголовок */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Коучинг и обучение</h2>
          <p className="text-sm text-gray-600">Развивайтесь с помощью знаний и персонального коучинга</p>
        </div>
      </div>

      {/* Навигация */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {[
          { id: 'tips', label: 'Советы', icon: Lightbulb },
          { id: 'articles', label: 'Статьи', icon: BookOpen },
          { id: 'psychology', label: 'Психология', icon: Wind },
          { id: 'sessions', label: 'Коучинг', icon: MessageCircle }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-purple-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Фильтры */}
      {activeTab === 'articles' && (
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-purple-100 text-purple-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="mr-1">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>
      )}

      {/* Контент */}
      <AnimatePresence mode="wait">
        {activeTab === 'tips' && (
          <motion.div
            key="tips"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {(() => {
              // Story 1.8: Filter tips by search query
              const filteredTips = state.dailyTips.filter(tip => {
                if (!searchQuery) return true;
                return tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       tip.content.toLowerCase().includes(searchQuery.toLowerCase());
              });

              return filteredTips.length > 0 ? (
                filteredTips.map((tip) => (
                <motion.div
                  key={tip.id}
                  className="glass-effect p-6 rounded-2xl shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                        <Lightbulb className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{tip.title}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>{tip.estimatedTime} мин</span>
                          <span>•</span>
                          <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(tip.difficulty)}`}>
                            {tip.difficulty === 'easy' ? 'Легко' : tip.difficulty === 'medium' ? 'Средне' : 'Сложно'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => likeTip(tip.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          tip.isLiked ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-red-500'
                        }`}
                      >
                        <Star className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4">{tip.content}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center space-x-1">
                        <span>{getCategoryIcon(tip.category)}</span>
                        <span>{tip.category}</span>
                      </span>
                    </div>
                    <button
                      onClick={() => markTipAsRead(tip.id)}
                      className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors"
                    >
                      {tip.isRead ? 'Прочитано' : 'Отметить как прочитанное'}
                    </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  className="glass-effect p-8 rounded-2xl shadow-sm text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-4">
                    <Lightbulb className="w-8 h-8 text-yellow-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {searchQuery ? 'Ничего не найдено' : 'Загружаем советы...'}
                  </h3>
                  <p className="text-gray-600">
                    {searchQuery ? 'Попробуйте изменить параметры поиска' : 'Персонализированные советы по формированию привычек'}
                  </p>
                </motion.div>
              );
            })()}
          </motion.div>
        )}

        {activeTab === 'articles' && (
          <motion.div
            key="articles"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {(() => {
              // Story 1.8: Filter articles by search query and category
              const filteredArticles = state.articles.filter(article => {
                const matchesCategory = !selectedCategory || article.category === selectedCategory;
                const matchesSearch = !searchQuery || 
                  article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  article.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
                return matchesCategory && matchesSearch;
              });

              return filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                <motion.div
                  key={article.id}
                  className="glass-effect p-6 rounded-2xl shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{article.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{article.excerpt}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{article.readTime} мин</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{article.views}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <TrendingUp className="w-3 h-3" />
                            <span>{article.likes}</span>
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(article.difficulty)}`}>
                            {article.difficulty === 'beginner' ? 'Начинающий' : 
                             article.difficulty === 'intermediate' ? 'Средний' : 'Продвинутый'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => 
                        state.bookmarks.includes(article.id) 
                          ? unbookmarkArticle(article.id)
                          : bookmarkArticle(article.id)
                      }
                      className={`p-2 rounded-lg transition-colors ${
                        state.bookmarks.includes(article.id)
                          ? 'text-yellow-500 bg-yellow-50'
                          : 'text-gray-400 hover:text-yellow-500'
                      }`}
                    >
                      <Star className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">{article.author}</span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm text-gray-500">
                        {new Date(article.publishedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">
                        {getCategoryIcon(article.category)} {article.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                className="glass-effect p-8 rounded-2xl shadow-sm text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {searchQuery || selectedCategory ? 'Ничего не найдено' : 'Загружаем статьи...'}
                </h3>
                <p className="text-gray-600">
                  {searchQuery || selectedCategory 
                    ? 'Попробуйте изменить параметры поиска'
                    : 'Полезные статьи о формировании привычек и личном развитии'}
                </p>
              </motion.div>
              );
            })()}
          </motion.div>
        )}

        {/* Story 1.8: Exercises tab */}
        {activeTab === 'exercises' && (
          <motion.div
            key="exercises"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <MeditationGuide />
            <AffirmationGenerator />
          </motion.div>
        )}

        {/* Story 1.8: Frameworks tab */}
        {activeTab === 'frameworks' && (
          <motion.div
            key="frameworks"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <GoalFrameworks />
          </motion.div>
        )}


        {activeTab === 'psychology' && (
          <motion.div
            key="psychology"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Дыхательные упражнения */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Wind className="w-5 h-5 mr-2 text-blue-600" />
                Дыхательные упражнения
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {psychologyData.exercises
                  .filter(e => e.type === 'breathing')
                  .map((exercise) => (
                    <motion.div
                      key={exercise.id}
                      className="glass-effect p-6 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => setSelectedExercise(exercise.id)}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-semibold text-gray-900">{exercise.name}</h4>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                          {exercise.duration} мин
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{exercise.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {exercise.benefits.slice(0, 2).map((benefit, idx) => (
                          <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>

            {/* Медитация */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Медитация</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {psychologyData.exercises
                  .filter(e => e.type === 'meditation')
                  .map((exercise) => (
                    <motion.div
                      key={exercise.id}
                      className="glass-effect p-6 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => setSelectedExercise(exercise.id)}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-semibold text-gray-900">{exercise.name}</h4>
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                          {exercise.duration} мин
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{exercise.description}</p>
                      <div className="text-xs text-gray-500">
                        {exercise.difficulty === 'beginner' ? 'Для начинающих' :
                         exercise.difficulty === 'intermediate' ? 'Средний уровень' : 'Продвинутый'}
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>

            {/* Техники мотивации */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Техники мотивации</h3>
              <div className="space-y-3">
                {psychologyData.techniques.slice(0, 3).map((technique) => (
                  <motion.div
                    key={technique.id}
                    className="glass-effect p-6 rounded-xl shadow-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <h4 className="font-semibold text-gray-900 mb-2">{technique.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{technique.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>Эффективность: {Math.round(technique.effectiveness * 100)}%</span>
                      <span>Время: {technique.timeRequired} мин</span>
                      <span className={`px-2 py-1 rounded ${
                        technique.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                        technique.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {technique.difficulty === 'easy' ? 'Легко' :
                         technique.difficulty === 'medium' ? 'Средне' : 'Сложно'}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'sessions' && (
          <motion.div
            key="sessions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <motion.div
              className="glass-effect p-8 rounded-2xl shadow-sm text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Персональный коучинг
              </h3>
              <p className="text-gray-600 mb-6">
                Индивидуальные сессии для анализа прогресса и постановки целей
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="p-4 bg-blue-50 rounded-xl text-left hover:bg-blue-100 transition-colors">
                  <h4 className="font-medium text-gray-900 mb-1">Ежедневная проверка</h4>
                  <p className="text-sm text-gray-600">Краткий анализ вашего дня</p>
                </button>
                <button className="p-4 bg-green-50 rounded-xl text-left hover:bg-green-100 transition-colors">
                  <h4 className="font-medium text-gray-900 mb-1">Недельный обзор</h4>
                  <p className="text-sm text-gray-600">Анализ прогресса за неделю</p>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Модальное окно для дыхательных упражнений */}
      {selectedExercise && (
        <BreathingExercise
          exerciseId={selectedExercise}
          onClose={() => setSelectedExercise(null)}
        />
      )}
    </motion.div>
  );
}
