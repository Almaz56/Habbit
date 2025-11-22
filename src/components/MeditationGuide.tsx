import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Clock, Heart, Brain } from 'lucide-react';

// Story 1.8: Meditation guide component
export default function MeditationGuide() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [selectedDuration, setSelectedDuration] = useState(5); // minutes

  const meditationSteps = [
    {
      title: 'Подготовка',
      instruction: 'Найдите тихое место. Сядьте удобно, выпрямите спину, но не напрягайтесь.',
      duration: 30
    },
    {
      title: 'Дыхание',
      instruction: 'Закройте глаза. Начните дышать медленно и глубоко. Сосредоточьтесь на дыхании.',
      duration: 60
    },
    {
      title: 'Осознанность',
      instruction: 'Обратите внимание на свои мысли, но не судите их. Просто наблюдайте.',
      duration: 120
    },
    {
      title: 'Расслабление',
      instruction: 'Постепенно расслабьте все мышцы тела, начиная с пальцев ног до макушки.',
      duration: 90
    },
    {
      title: 'Завершение',
      instruction: 'Медленно верните внимание к окружающему миру. Откройте глаза, когда будете готовы.',
      duration: 30
    }
  ];

  const totalDuration = meditationSteps.reduce((sum, step) => sum + step.duration, 0);

  // Timer effect
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeElapsed(prev => {
        const newTime = prev + 1;
        const currentStepDuration = meditationSteps[currentStep].duration;
        const stepStartTime = meditationSteps.slice(0, currentStep).reduce((sum, s) => sum + s.duration, 0);

        if (newTime >= stepStartTime + currentStepDuration && currentStep < meditationSteps.length - 1) {
          setCurrentStep(prev => prev + 1);
        }

        if (newTime >= totalDuration) {
          setIsRunning(false);
          return totalDuration;
        }

        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, currentStep, totalDuration]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (timeElapsed / totalDuration) * 100;

  const handleStart = () => {
    setIsRunning(true);
    setCurrentStep(0);
    setTimeElapsed(0);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCurrentStep(0);
    setTimeElapsed(0);
  };

  return (
    <motion.div
      className="glass-effect p-6 rounded-2xl shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center space-x-2 mb-4">
        <Brain className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-900">Руководство по медитации</h3>
      </div>

      {/* Timer display */}
      <div className="text-center mb-6">
        <div className="text-4xl font-bold text-gray-900 mb-2">
          {formatTime(timeElapsed)}
        </div>
        <div className="text-sm text-gray-600">
          из {formatTime(totalDuration)}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <motion.div
            className="bg-purple-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Current step */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          className="bg-purple-50 rounded-xl p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <div className="flex items-center space-x-2 mb-2">
            <Heart className="w-5 h-5 text-purple-600" />
            <h4 className="font-semibold text-gray-900">
              Шаг {currentStep + 1}: {meditationSteps[currentStep].title}
            </h4>
          </div>
          <p className="text-gray-700">{meditationSteps[currentStep].instruction}</p>
          <div className="mt-3 flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{meditationSteps[currentStep].duration} секунд</span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Steps overview */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Этапы медитации:</h4>
        <div className="space-y-2">
          {meditationSteps.map((step, index) => (
            <div
              key={index}
              className={`flex items-center space-x-3 p-2 rounded-lg ${
                index === currentStep
                  ? 'bg-purple-100 border-2 border-purple-300'
                  : index < currentStep
                  ? 'bg-green-50'
                  : 'bg-gray-50'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  index === currentStep
                    ? 'bg-purple-600 text-white'
                    : index < currentStep
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {index < currentStep ? '✓' : index + 1}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{step.title}</p>
                <p className="text-xs text-gray-600">{step.duration} сек</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-4">
        {!isRunning ? (
          <motion.button
            onClick={handleStart}
            className="px-6 py-3 bg-purple-600 text-white rounded-xl font-medium flex items-center space-x-2 hover:bg-purple-700 transition-colors"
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

      {/* Benefits */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-sm font-medium text-gray-700 mb-2">Преимущества медитации:</p>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Снижение стресса и тревоги</li>
          <li>• Улучшение концентрации и внимания</li>
          <li>• Повышение эмоционального благополучия</li>
          <li>• Улучшение качества сна</li>
        </ul>
      </div>
    </motion.div>
  );
}

