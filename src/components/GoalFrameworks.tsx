import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, CheckCircle, ArrowRight, Lightbulb } from 'lucide-react';

// Story 1.8: Goal frameworks component
type FrameworkType = 'SMART' | 'WOOP' | 'OKR' | 'GROW';

interface FrameworkData {
  name: string;
  description: string;
  steps: Array<{
    label: string;
    placeholder: string;
    description: string;
  }>;
}

const frameworks: Record<FrameworkType, FrameworkData> = {
  SMART: {
    name: 'SMART',
    description: 'Конкретные, Измеримые, Достижимые, Релевантные, Ограниченные по времени цели',
    steps: [
      {
        label: 'Specific (Конкретная)',
        placeholder: 'Что именно вы хотите достичь?',
        description: 'Цель должна быть четкой и конкретной'
      },
      {
        label: 'Measurable (Измеримая)',
        placeholder: 'Как вы будете измерять прогресс?',
        description: 'Определите метрики для отслеживания'
      },
      {
        label: 'Achievable (Достижимая)',
        placeholder: 'Реалистична ли эта цель?',
        description: 'Убедитесь, что цель достижима'
      },
      {
        label: 'Relevant (Релевантная)',
        placeholder: 'Почему эта цель важна для вас?',
        description: 'Цель должна быть значимой'
      },
      {
        label: 'Time-bound (Ограниченная по времени)',
        placeholder: 'К какому сроку вы хотите достичь цели?',
        description: 'Установите конкретный дедлайн'
      }
    ]
  },
  WOOP: {
    name: 'WOOP',
    description: 'Желание, Результат, Препятствие, План',
    steps: [
      {
        label: 'Wish (Желание)',
        placeholder: 'Чего вы хотите достичь?',
        description: 'Сформулируйте свое желание'
      },
      {
        label: 'Outcome (Результат)',
        placeholder: 'Какой результат вы хотите получить?',
        description: 'Опишите лучший возможный результат'
      },
      {
        label: 'Obstacle (Препятствие)',
        placeholder: 'Что может помешать вам?',
        description: 'Определите внутренние препятствия'
      },
      {
        label: 'Plan (План)',
        placeholder: 'Что вы будете делать, если возникнет препятствие?',
        description: 'Создайте план "если-то"'
      }
    ]
  },
  OKR: {
    name: 'OKR',
    description: 'Цели и Ключевые Результаты',
    steps: [
      {
        label: 'Objective (Цель)',
        placeholder: 'Какую цель вы хотите достичь?',
        description: 'Вдохновляющая и амбициозная цель'
      },
      {
        label: 'Key Result 1',
        placeholder: 'Первый ключевой результат',
        description: 'Измеримый результат для достижения цели'
      },
      {
        label: 'Key Result 2',
        placeholder: 'Второй ключевой результат',
        description: 'Второй измеримый результат'
      },
      {
        label: 'Key Result 3',
        placeholder: 'Третий ключевой результат',
        description: 'Третий измеримый результат'
      }
    ]
  },
  GROW: {
    name: 'GROW',
    description: 'Цель, Реальность, Варианты, Воля',
    steps: [
      {
        label: 'Goal (Цель)',
        placeholder: 'Какую цель вы хотите достичь?',
        description: 'Определите свою цель'
      },
      {
        label: 'Reality (Реальность)',
        placeholder: 'Какая текущая ситуация?',
        description: 'Оцените текущее состояние'
      },
      {
        label: 'Options (Варианты)',
        placeholder: 'Какие у вас есть варианты действий?',
        description: 'Перечислите возможные решения'
      },
      {
        label: 'Will (Воля)',
        placeholder: 'Что вы будете делать?',
        description: 'Определите конкретные действия'
      }
    ]
  }
};

export default function GoalFrameworks() {
  const [selectedFramework, setSelectedFramework] = useState<FrameworkType>('SMART');
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [currentStep, setCurrentStep] = useState(0);

  const framework = frameworks[selectedFramework];

  const handleInputChange = (stepIndex: number, value: string) => {
    setFormData({
      ...formData,
      [`${selectedFramework}_${stepIndex}`]: value
    });
  };

  const handleNext = () => {
    if (currentStep < framework.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setFormData({});
    setCurrentStep(0);
  };

  const getCurrentValue = (stepIndex: number) => {
    return formData[`${selectedFramework}_${stepIndex}`] || '';
  };

  return (
    <motion.div
      className="glass-effect p-6 rounded-2xl shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center space-x-2 mb-4">
        <Target className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Фреймворки целей</h3>
      </div>

      {/* Framework selector */}
      <div className="mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {(Object.keys(frameworks) as FrameworkType[]).map((type) => (
            <motion.button
              key={type}
              onClick={() => {
                setSelectedFramework(type);
                setCurrentStep(0);
              }}
              className={`p-3 rounded-lg border-2 transition-all ${
                selectedFramework === type
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="font-semibold text-gray-900">{type}</div>
              <div className="text-xs text-gray-600 mt-1">
                {frameworks[type].description.split(',')[0]}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Framework description */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-gray-700">{framework.description}</p>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">
            Шаг {currentStep + 1} из {framework.steps.length}
          </span>
          <span className="text-sm font-medium text-gray-900">
            {Math.round(((currentStep + 1) / framework.steps.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-blue-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / framework.steps.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Current step */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${selectedFramework}_${currentStep}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="mb-6"
        >
          <div className="mb-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {framework.steps[currentStep].label}
            </label>
            <p className="text-xs text-gray-500 mb-2">
              {framework.steps[currentStep].description}
            </p>
            <textarea
              value={getCurrentValue(currentStep)}
              onChange={(e) => handleInputChange(currentStep, e.target.value)}
              placeholder={framework.steps[currentStep].placeholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              rows={4}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <motion.button
          onClick={handlePrevious}
          disabled={currentStep === 0}
          className={`px-4 py-2 rounded-lg font-medium flex items-center space-x-2 ${
            currentStep === 0
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
          whileHover={currentStep > 0 ? { scale: 1.05 } : {}}
          whileTap={currentStep > 0 ? { scale: 0.95 } : {}}
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          <span>Назад</span>
        </motion.button>

        <motion.button
          onClick={handleReset}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Сброс
        </motion.button>

        <motion.button
          onClick={handleNext}
          disabled={currentStep === framework.steps.length - 1}
          className={`px-4 py-2 rounded-lg font-medium flex items-center space-x-2 ${
            currentStep === framework.steps.length - 1
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
          whileHover={currentStep < framework.steps.length - 1 ? { scale: 1.05 } : {}}
          whileTap={currentStep < framework.steps.length - 1 ? { scale: 0.95 } : {}}
        >
          <span>Далее</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Summary (when all steps completed) */}
      {currentStep === framework.steps.length - 1 && Object.keys(formData).length > 0 && (
        <motion.div
          className="mt-6 pt-6 border-t border-gray-200"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-2 mb-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h4 className="font-semibold text-gray-900">Ваша цель по {framework.name}:</h4>
          </div>
          <div className="space-y-2">
            {framework.steps.map((step, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs font-medium text-gray-600 mb-1">{step.label}</p>
                <p className="text-sm text-gray-900">
                  {getCurrentValue(index) || '(не заполнено)'}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

