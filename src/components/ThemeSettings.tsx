import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Palette, 
  Sun, 
  Moon, 
  Droplets, 
  Sunset,
  Settings,
  X,
  Check
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeSettings() {
  const [showSettings, setShowSettings] = useState(false);
  const { state, setTheme } = useTheme();
  const currentTheme = state.currentTheme.id;

  const themes = [
    { id: 'light', name: 'Светлая', icon: <Sun className="w-5 h-5" />, color: 'bg-yellow-500' },
    { id: 'dark', name: 'Темная', icon: <Moon className="w-5 h-5" />, color: 'bg-gray-800' },
    { id: 'ocean', name: 'Океан', icon: <Droplets className="w-5 h-5" />, color: 'bg-blue-500' },
    { id: 'sunset', name: 'Закат', icon: <Sunset className="w-5 h-5" />, color: 'bg-orange-500' }
  ];

  // Story 1.5: Use ThemeContext for theme switching
  const handleThemeChange = (themeId: string) => {
    setTheme(themeId);
  };

  return (
    <>
      {/* Кнопка настроек тем */}
      <motion.button
        onClick={() => setShowSettings(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-purple-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-purple-600 transition-colors z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
      >
        <Palette className="w-6 h-6" />
      </motion.button>

      {/* Модальное окно настроек тем */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSettings(false)}
          >
            <motion.div
              className="glass-effect p-8 rounded-3xl shadow-xl w-full max-w-md"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                  <Palette className="w-7 h-7 text-purple-600" />
                  <span>Темы</span>
                </h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {themes.map((theme) => (
                  <motion.button
                    key={theme.id}
                    onClick={() => handleThemeChange(theme.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      currentTheme === theme.id
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full ${theme.color} flex items-center justify-center text-white`}>
                        {theme.icon}
                      </div>
                      <div className="text-left">
                        <h3 className="font-semibold text-gray-900">{theme.name}</h3>
                        <p className="text-sm text-gray-600">
                          {theme.id === 'light' && 'Классическая светлая тема'}
                          {theme.id === 'dark' && 'Стильная темная тема'}
                          {theme.id === 'ocean' && 'Свежая морская тема'}
                          {theme.id === 'sunset' && 'Теплая закатная тема'}
                        </p>
                      </div>
                      {currentTheme === theme.id && (
                        <Check className="w-5 h-5 text-purple-600 ml-auto" />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                <div className="flex items-center space-x-2">
                  <Settings className="w-5 h-5 text-blue-600" />
                  <span className="text-blue-800 font-medium">
                    Тема применена
                  </span>
                </div>
                <p className="text-sm text-blue-600 mt-1">
                  Изменения сохранены автоматически
                </p>
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setShowSettings(false)}
                  className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                >
                  Готово
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}