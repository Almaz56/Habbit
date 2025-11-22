import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, RefreshCw, Bookmark, Check } from 'lucide-react';
import { useHabits } from '../context/HabitContext';

// Story 1.8: Affirmation generator component
export default function AffirmationGenerator() {
  const { state: habitState } = useHabits();
  const [currentAffirmation, setCurrentAffirmation] = useState<string>('');
  const [favorites, setFavorites] = useState<string[]>([]);

  // Affirmation templates
  const templates = [
    'Я становлюсь лучше каждый день',
    'Я дисциплинирован и последователен',
    'Я достигаю своих целей шаг за шагом',
    'Я верю в свою способность изменить жизнь',
    'Я создаю здоровые привычки, которые служат мне',
    'Я горжусь своим прогрессом',
    'Я заслуживаю успеха и счастья',
    'Я сильнее, чем мои препятствия',
    'Каждый день - новая возможность для роста',
    'Я фокусируюсь на прогрессе, а не на совершенстве'
  ];

  // Habit-based personalized affirmations
  const habitBasedTemplates = useMemo(() => {
    if (habitState.habits.length === 0) return [];

    return habitState.habits.map(habit => [
      `Я успешно выполняю "${habit.title}" каждый день`,
      `Моя привычка "${habit.title}" делает меня сильнее`,
      `Я горжусь тем, что поддерживаю "${habit.title}"`,
      `"${habit.title}" - это часть моей лучшей версии себя`
    ]).flat();
  }, [habitState.habits]);

  const allTemplates = [...templates, ...habitBasedTemplates];

  const generateAffirmation = () => {
    if (allTemplates.length === 0) {
      setCurrentAffirmation('Создайте привычки, чтобы получить персонализированные аффирмации!');
      return;
    }

    const randomIndex = Math.floor(Math.random() * allTemplates.length);
    setCurrentAffirmation(allTemplates[randomIndex]);
  };

  const toggleFavorite = (affirmation: string) => {
    if (favorites.includes(affirmation)) {
      setFavorites(favorites.filter(f => f !== affirmation));
      // Remove from localStorage
      const saved = localStorage.getItem('affirmationFavorites');
      if (saved) {
        const parsed = JSON.parse(saved);
        localStorage.setItem('affirmationFavorites', JSON.stringify(parsed.filter((f: string) => f !== affirmation)));
      }
    } else {
      setFavorites([...favorites, affirmation]);
      // Save to localStorage
      const saved = localStorage.getItem('affirmationFavorites');
      const existing = saved ? JSON.parse(saved) : [];
      localStorage.setItem('affirmationFavorites', JSON.stringify([...existing, affirmation]));
    }
  };

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('affirmationFavorites');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (error) {
        console.error('Ошибка загрузки избранных аффирмаций:', error);
      }
    }
  }, []);

  // Generate initial affirmation
  useEffect(() => {
    if (!currentAffirmation && allTemplates.length > 0) {
      generateAffirmation();
    }
  }, [allTemplates.length]);

  return (
    <motion.div
      className="glass-effect p-6 rounded-2xl shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center space-x-2 mb-4">
        <Sparkles className="w-5 h-5 text-yellow-600" />
        <h3 className="text-lg font-semibold text-gray-900">Генератор аффирмаций</h3>
      </div>

      {/* Current affirmation */}
      {currentAffirmation && (
        <motion.div
          className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 mb-6 border-2 border-yellow-200"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          key={currentAffirmation}
        >
          <div className="flex items-start justify-between mb-2">
            <Heart className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-1" />
            <button
              onClick={() => toggleFavorite(currentAffirmation)}
              className="text-gray-400 hover:text-yellow-600 transition-colors"
            >
              {favorites.includes(currentAffirmation) ? (
                <div className="relative">
                  <Bookmark className="w-5 h-5 text-yellow-600 fill-yellow-600" />
                  <Check className="w-3 h-3 text-white absolute top-0.5 left-0.5" />
                </div>
              ) : (
                <Bookmark className="w-5 h-5" />
              )}
            </button>
          </div>
          <p className="text-lg font-medium text-gray-900 text-center">
            {currentAffirmation}
          </p>
        </motion.div>
      )}

      {/* Generate button */}
      <motion.button
        onClick={generateAffirmation}
        className="w-full px-6 py-3 bg-yellow-600 text-white rounded-xl font-medium flex items-center justify-center space-x-2 hover:bg-yellow-700 transition-colors mb-6"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <RefreshCw className="w-5 h-5" />
        <span>Сгенерировать новую</span>
      </motion.button>

      {/* Favorites */}
      {favorites.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center space-x-2">
            <Bookmark className="w-4 h-4 text-yellow-600 fill-yellow-600" />
            <span>Избранные аффирмации ({favorites.length})</span>
          </h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {favorites.map((fav, index) => (
              <motion.div
                key={index}
                className="p-3 bg-gray-50 rounded-lg flex items-start justify-between"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <p className="text-sm text-gray-700 flex-1">{fav}</p>
                <button
                  onClick={() => toggleFavorite(fav)}
                  className="text-yellow-600 hover:text-yellow-700 ml-2"
                >
                  <div className="relative">
                    <Bookmark className="w-4 h-4 fill-yellow-600" />
                    <Check className="w-2.5 h-2.5 text-white absolute top-0 left-0" />
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Info */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-600">
          {habitBasedTemplates.length > 0
            ? `Персонализировано на основе ${habitState.habits.length} ваших привычек`
            : 'Создайте привычки для персонализированных аффирмаций'}
        </p>
      </div>
    </motion.div>
  );
}

