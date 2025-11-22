import { Home, ListTodo, Trophy, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { memo } from 'react';

export type NavigationPage = 'home' | 'habits' | 'achievements' | 'profile';

interface BottomNavigationProps {
  currentPage: NavigationPage;
  onNavigate: (page: NavigationPage) => void;
}

const BottomNavigation = memo(function BottomNavigation({
  currentPage,
  onNavigate,
}: BottomNavigationProps) {
  const navItems: Array<{ id: NavigationPage; label: string; icon: typeof Home }> = [
    { id: 'home', label: 'Главная', icon: Home },
    { id: 'habits', label: 'Привычки', icon: ListTodo },
    { id: 'achievements', label: 'Достижения', icon: Trophy },
    { id: 'profile', label: 'Профиль', icon: User },
  ];

  return (
    <motion.nav
      className="glass-effect fixed bottom-0 left-0 right-0 z-50 border-t border-white/20"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-around py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center space-y-1 px-4 py-2 rounded-xl transition-all ${
                  isActive
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-500'
                }`}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-primary-600' : ''}`} />
                <span className={`text-xs font-medium ${isActive ? 'text-primary-600' : 'text-gray-600'}`}>
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-primary-600 rounded-t-full"
                    layoutId="activeTab"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
});

export default BottomNavigation;

