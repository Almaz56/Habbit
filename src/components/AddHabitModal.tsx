import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useHabits } from '../context/HabitContext';
import { X, AlertCircle } from 'lucide-react';
import motivationService from '../services/motivationService';

interface AddHabitModalProps {
  onClose: () => void;
}

const habitIcons = [
  '🏃‍♂️', '💧', '📚', '🧘‍♀️', '🍎', '💤', '🏋️‍♂️', '📱',
  '☕', '🚶‍♂️', '🎯', '💪', '🌱', '🎨', '🎵', '✍️'
];

const habitColors = [
  '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
  '#06B6D4', '#84CC16', '#F97316', '#EC4899', '#6366F1'
];

export default function AddHabitModal({ onClose }: AddHabitModalProps) {
  const { addHabit, addNotification } = useHabits();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: '🎯',
    color: '#3B82F6',
    frequency: 'daily' as 'daily' | 'weekly' | 'monthly',
    target: 1
  });
  const [showWarning, setShowWarning] = useState(false);
  const [suggestedTarget, setSuggestedTarget] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('[AddHabitModal] handleSubmit вызван', { formData, addHabit: !!addHabit, addNotification: !!addNotification });
    
    // Проверяем, что функции доступны
    if (!addHabit || !addNotification) {
      console.error('[AddHabitModal] addHabit или addNotification не определены', { addHabit: !!addHabit, addNotification: !!addNotification });
      return;
    }
    
    const title = formData.title.trim();
    if (!title) {
      console.log('[AddHabitModal] Пустое название привычки');
      addNotification({
        type: 'error',
        title: 'Ошибка',
        message: 'Пожалуйста, введите название привычки',
      });
      return;
    }
    
    // Валидация target
    let target = formData.target > 0 ? formData.target : 1;
    
    // Проверка на слишком амбициозную цель (на основе исследований)
    if (motivationService.isGoalTooAmbitious(target, formData.frequency)) {
      const suggested = motivationService.suggestRealisticGoal(target, formData.frequency);
      setSuggestedTarget(suggested);
      setShowWarning(true);
      
      const warning = motivationService.getWarningMessage();
      addNotification({
        type: 'warning',
        title: warning.title,
        message: warning.message,
      });
      
      // Предлагаем использовать предложенное значение, но не блокируем
      // Пользователь может выбрать сам
      return;
    }
    
    try {
      const habitTitle = formData.title.trim();
      console.log('[AddHabitModal] Добавляем привычку:', { habitTitle, target, frequency: formData.frequency });
      
      // Вызываем addHabit
      addHabit({
        title: habitTitle,
        description: formData.description.trim(),
        icon: formData.icon,
        color: formData.color,
        frequency: formData.frequency,
        target: target
      });
      
      console.log('[AddHabitModal] Привычка добавлена успешно');
      
      // Показываем уведомление об успехе
      addNotification({
        type: 'success',
        title: 'Привычка добавлена!',
        message: `"${habitTitle}" успешно добавлена в ваш список привычек.`,
      });
      
      // Сбрасываем форму
      setFormData({
        title: '',
        description: '',
        icon: '🎯',
        color: '#3B82F6',
        frequency: 'daily',
        target: 1
      });
      
      // Закрываем модальное окно с небольшой задержкой, чтобы успеть показать уведомление
      setTimeout(() => {
        console.log('[AddHabitModal] Закрываем модальное окно');
        onClose();
      }, 100);
    } catch (error) {
      console.error('[AddHabitModal] Ошибка при добавлении привычки:', error);
      addNotification({
        type: 'error',
        title: 'Ошибка',
        message: 'Не удалось добавить привычку. Попробуйте еще раз.',
      });
    }
  };


  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="glass-effect rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => {
          e.stopPropagation();
        }}
        onMouseDown={(e) => {
          // Предотвращаем закрытие модального окна при клике внутри
          e.stopPropagation();
        }}
      >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Добавить привычку</h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form 
            onSubmit={handleSubmit} 
            className="space-y-6"
            onClick={(e) => {
              // Предотвращаем всплытие кликов внутри формы
              e.stopPropagation();
            }}
          >
            {/* Название */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Название привычки
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                placeholder="Например: Пить воду"
                autoFocus
              />
            </div>

            {/* Описание */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Описание (необязательно)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                rows={3}
                placeholder="Краткое описание вашей привычки"
              />
            </div>

            {/* Иконка */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Иконка
              </label>
              <div className="grid grid-cols-8 gap-2">
                {habitIcons.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => handleChange('icon', icon)}
                    className={`w-12 h-12 rounded-lg border-2 transition-all flex items-center justify-center hover:scale-105 ${
                      formData.icon === icon
                        ? 'border-primary-500 bg-primary-50 scale-105'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-xl leading-none">{icon}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Цвет */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Цвет
              </label>
              <div className="grid grid-cols-5 gap-2">
                {habitColors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => handleChange('color', color)}
                    className={`w-10 h-10 rounded-lg border-2 transition-all ${
                      formData.color === color
                        ? 'border-gray-400 scale-110'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Частота */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Частота
              </label>
              <select
                value={formData.frequency}
                onChange={(e) => handleChange('frequency', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
              >
                <option value="daily">Ежедневно</option>
                <option value="weekly">Еженедельно</option>
                <option value="monthly">Ежемесячно</option>
              </select>
            </div>

            {/* Цель */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Цель (количество раз)
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={formData.target}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || 1;
                  const newTarget = Math.max(1, Math.min(10, value));
                  handleChange('target', newTarget);
                  
                  // Проверяем, не слишком ли амбициозная цель
                  if (motivationService.isGoalTooAmbitious(newTarget, formData.frequency)) {
                    const suggested = motivationService.suggestRealisticGoal(newTarget, formData.frequency);
                    setSuggestedTarget(suggested);
                    setShowWarning(true);
                  } else {
                    setShowWarning(false);
                    setSuggestedTarget(null);
                  }
                }}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors ${
                  showWarning ? 'border-orange-300 bg-orange-50' : 'border-gray-200'
                }`}
              />
              {showWarning && suggestedTarget !== null && (
                <div className="mt-2 p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-start space-x-2">
                  <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-orange-800 font-medium mb-1">
                      Рекомендация: начни с {suggestedTarget}
                    </p>
                    <p className="text-xs text-orange-700">
                      Исследования показывают, что маленькие цели легче достичь. Можно начать с {suggestedTarget} и постепенно увеличивать.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        handleChange('target', suggestedTarget);
                        setShowWarning(false);
                      }}
                      className="mt-2 text-xs text-orange-700 underline hover:text-orange-900"
                    >
                      Использовать {suggestedTarget}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Кнопки */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onClose();
                }}
                className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                disabled={!formData.title.trim()}
                onClick={(e) => {
                  console.log('[AddHabitModal] Кнопка submit кликнута', { disabled: !formData.title.trim(), title: formData.title });
                  e.stopPropagation();
                  // Не вызываем preventDefault здесь, чтобы форма могла обработать submit естественным образом
                }}
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Добавить привычку
              </button>
            </div>
          </form>
      </motion.div>
    </motion.div>
  );
}
