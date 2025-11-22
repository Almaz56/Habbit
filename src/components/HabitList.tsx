import { motion } from 'framer-motion';
import { useHabits } from '../context/HabitContext';
import HabitCard from './HabitCard';

interface HabitListProps {
  onAddHabit: () => void;
}

export default function HabitList({ onAddHabit }: HabitListProps) {
  const { state } = useHabits();



  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };


  if (state.habits.length === 0) {
    return (
      <motion.div
        className="text-center py-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="glass-effect rounded-2xl p-12 max-w-md mx-auto">
          <motion.button
            onClick={onAddHabit}
            className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-primary-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </motion.button>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Начните свой путь к лучшим привычкам
          </h3>
          <p className="text-gray-600 mb-6">
            Добавьте свою первую привычку и начните отслеживать прогресс
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Мои привычки
          </h2>
          <p className="text-gray-600">
            Отслеживайте свой прогресс и развивайте полезные привычки
          </p>
        </div>
        <motion.button
          onClick={onAddHabit}
          className="btn-primary flex items-center space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>Добавить</span>
        </motion.button>
      </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {state.habits.length > 0 ? (
               state.habits.map((habit) => {
                 return (
                   <div key={habit.id}>
                     <HabitCard habit={habit} />
                   </div>
                 );
               })
             ) : (
               <div className="col-span-full text-center py-8">
                 <p className="text-gray-500">Привычки не найдены в state.habits</p>
                 <p className="text-sm text-gray-400">Количество: {state.habits.length}</p>
               </div>
             )}
           </div>
    </motion.div>
  );
}
