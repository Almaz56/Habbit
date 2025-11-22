import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, X } from 'lucide-react';
import PsychologyService from '../services/psychologyService';

interface BreathingExerciseProps {
  exerciseId: string;
  onClose: () => void;
}

export default function BreathingExercise({ exerciseId, onClose }: BreathingExerciseProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [count, setCount] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [currentInstruction, setCurrentInstruction] = useState('');
  
  const psychologyService = new PsychologyService();
  const exercise = psychologyService.getAllData().exercises.find(e => e.id === exerciseId);

  // Для техники 4-7-8
  const inhaleDuration = 4;
  const holdDuration = 7;
  const exhaleDuration = 8;
  const totalCycle = inhaleDuration + holdDuration + exhaleDuration;
  const maxCycles = 4;

  useEffect(() => {
    if (!isRunning || !exercise) return;

    const interval = setInterval(() => {
      setCount(prev => {
        const newCount = prev + 1;
        
        if (phase === 'inhale') {
          if (newCount >= inhaleDuration) {
            setPhase('hold');
            setCurrentInstruction('Задержите дыхание');
            return 0;
          }
          setCurrentInstruction(`Вдох: ${inhaleDuration - newCount}`);
        } else if (phase === 'hold') {
          if (newCount >= holdDuration) {
            setPhase('exhale');
            setCurrentInstruction('Выдох');
            return 0;
          }
          setCurrentInstruction(`Задержка: ${holdDuration - newCount}`);
        } else if (phase === 'exhale') {
          if (newCount >= exhaleDuration) {
            const newCycles = cycles + 1;
            setCycles(newCycles);
            if (newCycles >= maxCycles) {
              setIsRunning(false);
              setCurrentInstruction('Упражнение завершено!');
              return 0;
            }
            setPhase('inhale');
            setCurrentInstruction('Вдох');
            return 0;
          }
          setCurrentInstruction(`Выдох: ${exhaleDuration - newCount}`);
        }
        
        return newCount;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, phase, cycles]);

  const handleStart = () => {
    setIsRunning(true);
    setPhase('inhale');
    setCurrentInstruction('Вдох');
    setCount(0);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setPhase('inhale');
    setCount(0);
    setCycles(0);
    setCurrentInstruction('');
  };

  if (!exercise) {
    return null;
  }

  const getCircleSize = () => {
    if (phase === 'inhale') {
      return 200 + (count / inhaleDuration) * 100;
    } else if (phase === 'hold') {
      return 300;
    } else {
      return 300 - (count / exhaleDuration) * 100;
    }
  };

  const getCircleColor = () => {
    if (phase === 'inhale') return 'bg-blue-400';
    if (phase === 'hold') return 'bg-purple-400';
    return 'bg-green-400';
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="glass-effect rounded-2xl p-8 max-w-md w-full relative"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{exercise.name}</h2>
          <p className="text-gray-600">{exercise.description}</p>
        </div>

        {/* Визуализация дыхания */}
        <div className="flex items-center justify-center mb-8 h-64">
          <motion.div
            className={`rounded-full ${getCircleColor()} opacity-80`}
            animate={{
              width: getCircleSize(),
              height: getCircleSize(),
            }}
            transition={{
              duration: phase === 'inhale' ? inhaleDuration : phase === 'hold' ? holdDuration : exhaleDuration,
              ease: phase === 'inhale' ? 'easeOut' : phase === 'hold' ? 'linear' : 'easeIn',
            }}
          />
        </div>

        {/* Инструкция */}
        <div className="text-center mb-6">
          <motion.div
            key={currentInstruction}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl font-semibold text-gray-900"
          >
            {currentInstruction || 'Готовы начать?'}
          </motion.div>
          {exercise.instructions.length > 0 && (
            <p className="text-sm text-gray-600 mt-2">
              {exercise.instructions[phase === 'inhale' ? 0 : phase === 'hold' ? 1 : 2]}
            </p>
          )}
        </div>

        {/* Прогресс */}
        <div className="text-center mb-6">
          <div className="text-sm text-gray-600 mb-2">
            Цикл {cycles + 1} / {maxCycles}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-purple-600 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((cycles + 1) / maxCycles) * 100}%` }}
            />
          </div>
        </div>

        {/* Управление */}
        <div className="flex items-center justify-center space-x-4">
          {!isRunning ? (
            <motion.button
              onClick={handleStart}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium flex items-center space-x-2 hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="w-5 h-5" />
              <span>Начать</span>
            </motion.button>
          ) : (
            <motion.button
              onClick={handlePause}
              className="px-6 py-3 bg-yellow-600 text-white rounded-xl font-medium flex items-center space-x-2 hover:bg-yellow-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Pause className="w-5 h-5" />
              <span>Пауза</span>
            </motion.button>
          )}
          
          <motion.button
            onClick={handleReset}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-medium flex items-center space-x-2 hover:bg-gray-300 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RotateCcw className="w-5 h-5" />
            <span>Сброс</span>
          </motion.button>
        </div>

        {/* Преимущества */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm font-medium text-gray-700 mb-2">Преимущества:</p>
          <ul className="text-sm text-gray-600 space-y-1">
            {exercise.benefits.slice(0, 3).map((benefit, index) => (
              <li key={index}>• {benefit}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

