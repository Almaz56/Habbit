import { Plus, Target, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { memo, useMemo } from 'react';

interface HeaderProps {
  onAddHabit: () => void;
}

const Header = memo(function Header({ onAddHabit }: HeaderProps) {
  // Мемоизируем дату, чтобы не пересчитывать при каждом рендере
  const formattedDate = useMemo(() => {
    return new Date().toLocaleDateString('ru-RU', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }, []);
  return (
    <motion.header 
      className="glass-effect sticky top-0 z-50 border-b border-white/20"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Habbit</h1>
              <p className="text-xs text-gray-600 hidden sm:block">Трекер привычек</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="hidden lg:flex items-center space-x-2 text-xs text-gray-600">
              <Calendar className="w-3 h-3" />
              <span>{formattedDate}</span>
            </div>
            
            <motion.button
              onClick={onAddHabit}
              className="btn-primary flex items-center space-x-1 px-3 py-2 text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Добавить</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  );
});

export default Header;
