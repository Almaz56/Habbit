import { 
  MotivationTechnique, 
  PsychologicalProfile, 
  MindfulnessExercise, 
  Affirmation, 
  HabitFormationStrategy,
  StressManagement,
  GoalSettingFramework
} from '../types/psychology';

class PsychologyService {
  private techniques: MotivationTechnique[] = [];
  private exercises: MindfulnessExercise[] = [];
  private affirmations: Affirmation[] = [];
  private strategies: HabitFormationStrategy[] = [];
  private stressManagement: StressManagement[] = [];
  private goalFrameworks: GoalSettingFramework[] = [];

  constructor() {
    this.initializeContent();
  }

  // Инициализация контента
  private initializeContent() {
    this.techniques = this.createMotivationTechniques();
    this.exercises = this.createMindfulnessExercises();
    this.affirmations = this.createAffirmations();
    this.strategies = this.createHabitFormationStrategies();
    this.stressManagement = this.createStressManagement();
    this.goalFrameworks = this.createGoalFrameworks();
  }

  // Создание мотивационных техник
  private createMotivationTechniques(): MotivationTechnique[] {
    return [
      {
        id: 'implementation_intentions',
        name: 'Намерения реализации',
        description: 'Формулирование конкретных планов "если-то" для автоматизации поведения',
        category: 'intrinsic',
        difficulty: 'easy',
        effectiveness: 0.85,
        timeRequired: 10,
        prerequisites: [],
        steps: [
          {
            id: 'step1',
            title: 'Определите ситуацию',
            description: 'Выберите конкретную ситуацию или триггер',
            duration: 3,
            instructions: [
              'Подумайте о времени и месте',
              'Выберите четкий сигнал',
              'Запишите ситуацию'
            ],
            tips: ['Будьте максимально конкретными']
          },
          {
            id: 'step2',
            title: 'Определите действие',
            description: 'Выберите конкретное действие для выполнения',
            duration: 3,
            instructions: [
              'Выберите простое действие',
              'Сделайте его измеримым',
              'Запишите действие'
            ],
            tips: ['Начните с малого']
          },
          {
            id: 'step3',
            title: 'Создайте связь',
            description: 'Свяжите ситуацию с действием',
            duration: 4,
            instructions: [
              'Используйте формулу "Если..., то..."',
              'Повторите несколько раз',
              'Визуализируйте выполнение'
            ],
            tips: ['Повторяйте регулярно']
          }
        ],
        examples: [
          'Если я проснусь в 7 утра, то я сразу пойду чистить зубы',
          'Если я приду домой с работы, то я переоденусь в спортивную форму',
          'Если я сяду за рабочий стол, то я выпью стакан воды'
        ],
        scientificBasis: 'Исследования показывают, что намерения реализации увеличивают вероятность выполнения намерений на 200-300%',
        whenToUse: ['Новые привычки', 'Сложные переходы', 'Автоматизация поведения'],
        contraindications: ['Слишком сложные действия', 'Неопределенные ситуации']
      },
      {
        id: 'habit_stacking',
        name: 'Связывание привычек',
        description: 'Привязка новой привычки к уже существующей',
        category: 'intrinsic',
        difficulty: 'easy',
        effectiveness: 0.8,
        timeRequired: 5,
        prerequisites: ['Существующая привычка'],
        steps: [
          {
            id: 'step1',
            title: 'Найдите якорную привычку',
            description: 'Выберите привычку, которую вы уже выполняете регулярно',
            duration: 2,
            instructions: [
              'Составьте список существующих привычек',
              'Выберите самую стабильную',
              'Определите время выполнения'
            ],
            tips: ['Выберите привычку, которую выполняете 95%+ времени']
          },
          {
            id: 'step2',
            title: 'Выберите новую привычку',
            description: 'Определите, какую привычку хотите добавить',
            duration: 2,
            instructions: [
              'Выберите простое действие',
              'Сделайте его выполнимым за 2 минуты',
              'Свяжите с якорной привычкой'
            ],
            tips: ['Начните с очень маленького шага']
          },
          {
            id: 'step3',
            title: 'Создайте формулу',
            description: 'Сформулируйте связь между привычками',
            duration: 1,
            instructions: [
              'Используйте формулу "После [якорная привычка], я [новая привычка]"',
              'Запишите формулу',
              'Повторите несколько раз'
            ],
            tips: ['Будьте конкретными']
          }
        ],
        examples: [
          'После того, как я выпью кофе, я прочитаю одну страницу книги',
          'После того, как я почищу зубы, я сделаю 10 отжиманий',
          'После того, как я застелю кровать, я помедитирую 2 минуты'
        ],
        scientificBasis: 'Использует существующие нейронные пути для формирования новых связей',
        whenToUse: ['Добавление новых привычек', 'Укрепление существующих', 'Создание рутин'],
        contraindications: ['Слишком сложные новые привычки', 'Нестабильные якорные привычки']
      },
      {
        id: 'visualization',
        name: 'Визуализация успеха',
        description: 'Ментальная репетиция успешного выполнения привычки',
        category: 'intrinsic',
        difficulty: 'medium',
        effectiveness: 0.75,
        timeRequired: 15,
        prerequisites: ['Способность к визуализации'],
        steps: [
          {
            id: 'step1',
            title: 'Подготовка',
            description: 'Найдите тихое место и расслабьтесь',
            duration: 3,
            instructions: [
              'Сядьте удобно',
              'Закройте глаза',
              'Сделайте несколько глубоких вдохов'
            ],
            tips: ['Используйте наушники для фокуса']
          },
          {
            id: 'step2',
            title: 'Визуализация процесса',
            description: 'Представьте весь процесс выполнения привычки',
            duration: 8,
            instructions: [
              'Представьте начало действия',
              'Детализируйте каждый шаг',
              'Почувствуйте эмоции успеха'
            ],
            tips: ['Включайте все органы чувств']
          },
          {
            id: 'step3',
            title: 'Визуализация результата',
            description: 'Представьте положительные результаты',
            duration: 4,
            instructions: [
              'Представьте долгосрочные результаты',
              'Почувствуйте гордость',
              'Визуализируйте признание других'
            ],
            tips: ['Будьте конкретными в результатах']
          }
        ],
        examples: [
          'Визуализация утренней пробежки с чувством энергии',
          'Представление чтения книги с удовольствием',
          'Визуализация медитации с чувством покоя'
        ],
        scientificBasis: 'Активирует те же нейронные пути, что и реальное выполнение действия',
        whenToUse: ['Сложные привычки', 'Повышение мотивации', 'Преодоление сопротивления'],
        contraindications: ['Тревожные расстройства', 'Сложности с визуализацией']
      }
    ];
  }

  // Создание упражнений осознанности
  private createMindfulnessExercises(): MindfulnessExercise[] {
    return [
      {
        id: 'breathing_4_7_8',
        name: 'Дыхание 4-7-8',
        description: 'Техника дыхания для быстрого расслабления и снижения стресса',
        type: 'breathing',
        duration: 5,
        difficulty: 'beginner',
        benefits: [
          'Снижение стресса',
          'Улучшение сна',
          'Снижение тревожности',
          'Повышение концентрации'
        ],
        instructions: [
          'Сядьте прямо, спина прямая',
          'Кончик языка касается неба за верхними зубами',
          'Выдохните полностью через рот',
          'Вдохните через нос на 4 счета',
          'Задержите дыхание на 7 счетов',
          'Выдохните через рот на 8 счетов',
          'Повторите цикл 4 раза'
        ],
        prerequisites: [],
        contraindications: ['Проблемы с дыханием', 'Гипервентиляция']
      },
      {
        id: 'body_scan',
        name: 'Сканирование тела',
        description: 'Постепенное внимание к каждой части тела для расслабления',
        type: 'body_scan',
        duration: 15,
        difficulty: 'beginner',
        benefits: [
          'Глубокое расслабление',
          'Повышение осознанности тела',
          'Снижение мышечного напряжения',
          'Улучшение сна'
        ],
        instructions: [
          'Лягте на спину, руки по бокам',
          'Закройте глаза, дышите естественно',
          'Начните с пальцев ног',
          'Постепенно перемещайте внимание вверх',
          'Обратите внимание на ощущения в каждой части',
          'Не пытайтесь изменить ощущения',
          'Завершите на макушке головы'
        ],
        prerequisites: [],
        contraindications: ['Серьезные травмы тела', 'Диссоциативные расстройства']
      },
      {
        id: 'loving_kindness',
        name: 'Медитация любящей доброты',
        description: 'Развитие сострадания к себе и другим',
        type: 'meditation',
        duration: 10,
        difficulty: 'intermediate',
        benefits: [
          'Повышение сострадания',
          'Снижение гнева',
          'Улучшение отношений',
          'Повышение самооценки'
        ],
        instructions: [
          'Сядьте удобно, закройте глаза',
          'Начните с пожелания счастья себе',
          'Повторите фразы: "Пусть я буду счастлив, здоров, свободен от страданий"',
          'Затем пожелайте счастья близкому человеку',
          'Пожелайте счастья нейтральному человеку',
          'Пожелайте счастья трудному человеку',
          'Пожелайте счастья всем живым существам'
        ],
        prerequisites: ['Базовые навыки медитации'],
        contraindications: ['Травматические отношения', 'Сложности с самосостраданием']
      }
    ];
  }

  // Создание аффирмаций
  private createAffirmations(): Affirmation[] {
    return [
      {
        id: 'self_worth_1',
        text: 'Я достоин любви и уважения',
        category: 'self_worth',
        intensity: 'moderate',
        personalization: {
          variables: ['name'],
          template: 'Я, {name}, достоин любви и уважения'
        },
        effectiveness: 0.8,
        usage: {
          frequency: 'daily',
          bestTime: 'morning',
          duration: 30
        }
      },
      {
        id: 'capability_1',
        text: 'Я способен достичь своих целей',
        category: 'capability',
        intensity: 'strong',
        personalization: {
          variables: ['goal'],
          template: 'Я способен достичь {goal}'
        },
        effectiveness: 0.85,
        usage: {
          frequency: 'daily',
          bestTime: 'morning',
          duration: 30
        }
      },
      {
        id: 'motivation_1',
        text: 'Каждый день я становлюсь лучше',
        category: 'motivation',
        intensity: 'moderate',
        personalization: {
          variables: ['area'],
          template: 'Каждый день я становлюсь лучше в {area}'
        },
        effectiveness: 0.75,
        usage: {
          frequency: 'daily',
          bestTime: 'anytime',
          duration: 21
        }
      }
    ];
  }

  // Создание стратегий формирования привычек
  private createHabitFormationStrategies(): HabitFormationStrategy[] {
    return [
      {
        id: 'tiny_habits',
        name: 'Микро-привычки',
        description: 'Создание очень маленьких привычек для постепенного роста',
        basedOn: 'behavioral_psychology',
        techniques: ['Habit Stacking', 'Implementation Intentions'],
        implementation: {
          phase1: ['Выберите микро-привычку (2 минуты или меньше)', 'Привяжите к существующей привычке'],
          phase2: ['Выполняйте каждый день', 'Отмечайте успехи'],
          phase3: ['Постепенно увеличивайте сложность', 'Добавляйте новые микро-привычки'],
          maintenance: ['Поддерживайте стабильность', 'Адаптируйтесь к изменениям']
        },
        timeline: {
          week1: ['Начните с одной микро-привычки', 'Фокусируйтесь на последовательности'],
          week2: ['Добавьте вторую микро-привычку', 'Отслеживайте прогресс'],
          week3: ['Увеличьте сложность первой привычки', 'Поддерживайте стабильность'],
          week4: ['Создайте систему микро-привычек', 'Планируйте дальнейшее развитие']
        },
        successRate: 0.9,
        requirements: ['Терпение', 'Последовательность', 'Отслеживание прогресса'],
        benefits: ['Высокая вероятность успеха', 'Быстрое формирование', 'Низкий уровень сопротивления'],
        challenges: ['Может показаться слишком простым', 'Требует терпения для роста']
      }
    ];
  }

  // Создание управления стрессом
  private createStressManagement(): StressManagement[] {
    return [
      {
        id: 'progressive_relaxation',
        technique: 'Прогрессивная мышечная релаксация',
        category: 'physical',
        trigger: 'Стресс, напряжение, тревога',
        response: 'Расслабление мышц, снижение напряжения',
        duration: 15,
        effectiveness: 0.85,
        instructions: [
          'Начните с пальцев ног',
          'Напрягите мышцы на 5 секунд',
          'Расслабьте и почувствуйте разницу',
          'Переходите к следующей группе мышц',
          'Продолжайте до макушки головы'
        ],
        whenToUse: ['Перед сном', 'Во время стресса', 'Для расслабления'],
        frequency: 'as_needed'
      }
    ];
  }

  // Создание фреймворков постановки целей
  private createGoalFrameworks(): GoalSettingFramework[] {
    return [
      {
        id: 'smart_goals',
        name: 'SMART цели',
        description: 'Конкретные, измеримые, достижимые, релевантные, ограниченные по времени цели',
        framework: 'SMART',
        steps: {
          step1: 'Specific (Конкретная) - Что именно вы хотите достичь?',
          step2: 'Measurable (Измеримая) - Как вы будете измерять прогресс?',
          step3: 'Achievable (Достижимая) - Реалистична ли цель?',
          step4: 'Relevant (Релевантная) - Важна ли цель для вас?',
          step5: 'Time-bound (Ограниченная по времени) - Когда вы хотите достичь цели?'
        },
        questions: [
          'Что именно я хочу достичь?',
          'Как я буду измерять успех?',
          'Реалистична ли эта цель?',
          'Почему эта цель важна для меня?',
          'Когда я хочу достичь этой цели?'
        ],
        templates: [
          'Я буду [конкретное действие] [количество] раз в [период] к [дата]',
          'К [дата] я [конкретный результат] [измеримый показатель]'
        ],
        examples: [
          'Я буду читать 30 минут каждый день в течение 3 месяцев',
          'К концу года я пробегу 5 км за 25 минут'
        ],
        benefits: ['Четкость', 'Измеримость', 'Мотивация', 'Отслеживание прогресса'],
        limitations: ['Может быть слишком жесткой', 'Не учитывает эмоциональные аспекты']
      }
    ];
  }

  // Получение персонализированных рекомендаций
  getPersonalizedRecommendations(profile: PsychologicalProfile): any {
    const recommendations = {
      techniques: this.techniques.filter(t => 
        this.isTechniqueSuitable(t, profile)
      ).slice(0, 3),
      exercises: this.exercises.filter(e => 
        this.isExerciseSuitable(e, profile)
      ).slice(0, 3),
      affirmations: this.affirmations.filter(a => 
        this.isAffirmationSuitable(a, profile)
      ).slice(0, 3),
      strategies: this.strategies.filter(s => 
        this.isStrategySuitable(s, profile)
      ).slice(0, 2)
    };

    return recommendations;
  }

  // Проверка подходящности техники
  private isTechniqueSuitable(technique: MotivationTechnique, profile: PsychologicalProfile): boolean {
    // Простая логика подбора
    if (profile.motivationStyle === 'achievement' && technique.category === 'achievement') {
      return true;
    }
    if (profile.personalityType === 'introvert' && technique.difficulty === 'easy') {
      return true;
    }
    if (profile.stressLevel === 'high' && technique.effectiveness > 0.8) {
      return true;
    }
    return false;
  }

  // Проверка подходящности упражнения
  private isExerciseSuitable(exercise: MindfulnessExercise, profile: PsychologicalProfile): boolean {
    if (profile.stressLevel === 'high' && exercise.benefits.includes('Снижение стресса')) {
      return true;
    }
    if (profile.energyLevel === 'low' && exercise.duration <= 10) {
      return true;
    }
    return false;
  }

  // Проверка подходящности аффирмации
  private isAffirmationSuitable(affirmation: Affirmation, profile: PsychologicalProfile): boolean {
    if (profile.motivationStyle === 'achievement' && affirmation.category === 'capability') {
      return true;
    }
    if (profile.stressLevel === 'high' && affirmation.category === 'healing') {
      return true;
    }
    return false;
  }

  // Проверка подходящности стратегии
  private isStrategySuitable(strategy: HabitFormationStrategy, profile: PsychologicalProfile): boolean {
    if (profile.changeReadiness === 'preparation' && strategy.successRate > 0.8) {
      return true;
    }
    if (profile.riskTolerance === 'low' && strategy.requirements.includes('Терпение')) {
      return true;
    }
    return false;
  }

  // Получение всех данных
  getAllData() {
    return {
      techniques: this.techniques,
      exercises: this.exercises,
      affirmations: this.affirmations,
      strategies: this.strategies,
      stressManagement: this.stressManagement,
      goalFrameworks: this.goalFrameworks
    };
  }
}

export default PsychologyService;
