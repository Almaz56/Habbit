import { memo } from 'react';
import SimpleHabitList from '../components/SimpleHabitList';
import { motion } from 'framer-motion';

interface HabitsPageProps {
  onAddHabit: () => void;
}

const HabitsPage = memo(function HabitsPage({ onAddHabit }: HabitsPageProps) {
  return (
    <div className="pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <SimpleHabitList onAddHabit={onAddHabit} />
      </motion.div>
    </div>
  );
});

export default HabitsPage;

