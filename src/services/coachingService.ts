import { Article, Course, DailyTip, CoachingSession, CoachingQuestion } from '../types/coaching';
import AIService from './aiService';

class CoachingService {
  // private _aiService: AIService;

  constructor(_aiService: AIService) {
    // this._aiService = _aiService;
  }

  // Получение статей
  async getArticles(category?: string, difficulty?: string): Promise<Article[]> {
    const articles: Article[] = [
      {
        id: 'article_1',
        title: 'Наука формирования привычек: 21 день или 66 дней?',
        content: `
          <h2>Миф о 21 дне</h2>
          <p>Популярное утверждение о том, что привычка формируется за 21 день, основано на исследовании пластического хирурга Максвелла Мальца. Однако современные исследования показывают, что это не всегда так.</p>
          
          <h2>Реальность: 66 дней</h2>
          <p>Исследование Университетского колледжа Лондона показало, что в среднем для формирования привычки требуется 66 дней. Но это зависит от сложности привычки и индивидуальных особенностей.</p>
          
          <h2>Факторы, влияющие на формирование привычки:</h2>
          <ul>
            <li><strong>Сложность привычки:</strong> Простые привычки (пить стакан воды) формируются быстрее сложных (заниматься спортом)</li>
            <li><strong>Контекст:</strong> Привычки, привязанные к конкретному времени и месту, формируются быстрее</li>
            <li><strong>Мотивация:</strong> Внутренняя мотивация ускоряет процесс</li>
            <li><strong>Поддержка:</strong> Социальная поддержка значительно помогает</li>
          </ul>
          
          <h2>Практические советы:</h2>
          <ol>
            <li>Начните с малого - делайте привычку максимально простой</li>
            <li>Привяжите новую привычку к существующей</li>
            <li>Создайте напоминания и триггеры</li>
            <li>Отслеживайте прогресс</li>
            <li>Будьте терпеливы - не сдавайтесь после первых неудач</li>
          </ol>
        `,
        excerpt: 'Разбираемся в научных данных о формировании привычек и развенчиваем миф о 21 дне.',
        category: 'science',
        difficulty: 'intermediate',
        readTime: 8,
        tags: ['наука', 'привычки', 'исследование', 'мотивация'],
        author: 'Dr. Анна Петрова',
        publishedAt: new Date('2024-01-15'),
        views: 1250,
        likes: 89
      },
      {
        id: 'article_2',
        title: 'Психология привычек: как работает наш мозг',
        content: `
          <h2>Нейропластичность и привычки</h2>
          <p>Наш мозг обладает удивительной способностью изменяться - это называется нейропластичностью. Когда мы повторяем действие, в мозге формируются новые нейронные связи.</p>
          
          <h2>Петля привычки</h2>
          <p>Чарльз Дахигг в книге "Сила привычки" описал три компонента привычки:</p>
          <ol>
            <li><strong>Сигнал (Cue):</strong> Триггер, который запускает привычку</li>
            <li><strong>Рутина (Routine):</strong> Само действие</li>
            <li><strong>Награда (Reward):</strong> Положительное подкрепление</li>
          </ol>
          
          <h2>Как изменить привычку</h2>
          <p>Чтобы изменить привычку, нужно:</p>
          <ul>
            <li>Определить сигнал и награду</li>
            <li>Изменить только рутину</li>
            <li>Сохранить сигнал и награду</li>
          </ul>
        `,
        excerpt: 'Изучаем механизмы работы мозга при формировании привычек и способы их изменения.',
        category: 'psychology',
        difficulty: 'beginner',
        readTime: 6,
        tags: ['психология', 'мозг', 'нейропластичность', 'привычки'],
        author: 'Проф. Михаил Соколов',
        publishedAt: new Date('2024-01-10'),
        views: 2100,
        likes: 156
      },
      {
        id: 'article_3',
        title: '10 техник для формирования полезных привычек',
        content: `
          <h2>1. Правило 2-минут</h2>
          <p>Начните с версии привычки, которая занимает всего 2 минуты. Хотите читать? Читайте 2 минуты в день.</p>
          
          <h2>2. Стекинг привычек</h2>
          <p>Привяжите новую привычку к существующей: "После того, как я выпью кофе, я буду медитировать 5 минут."</p>
          
          <h2>3. Окружение</h2>
          <p>Сделайте хорошие привычки очевидными, а плохие - невидимыми. Положите фрукты на видное место, спрячьте сладости.</p>
          
          <h2>4. Отслеживание</h2>
          <p>Ведите календарь привычек. Отмечайте каждый день, когда выполнили привычку.</p>
          
          <h2>5. Планирование "если-то"</h2>
          <p>Создайте четкие планы: "Если наступит 7 утра, то я буду делать зарядку."</p>
          
          <h2>6. Социальная ответственность</h2>
          <p>Расскажите о своих целях друзьям или в социальных сетях.</p>
          
          <h2>7. Система наград</h2>
          <p>Вознаграждайте себя за выполнение привычки.</p>
          
          <h2>8. Устранение препятствий</h2>
          <p>Заранее подготовьте все необходимое для привычки.</p>
          
          <h2>9. Группировка</h2>
          <p>Объедините несколько привычек в один блок.</p>
          
          <h2>10. Рефлексия</h2>
          <p>Регулярно анализируйте свой прогресс и корректируйте подход.</p>
        `,
        excerpt: 'Практические техники, которые помогут вам успешно формировать полезные привычки.',
        category: 'tips',
        difficulty: 'beginner',
        readTime: 10,
        tags: ['техники', 'советы', 'привычки', 'продуктивность'],
        author: 'Мария Иванова',
        publishedAt: new Date('2024-01-05'),
        views: 3200,
        likes: 234
      }
    ];

    let filteredArticles = articles;

    if (category) {
      filteredArticles = filteredArticles.filter(article => article.category === category);
    }

    if (difficulty) {
      filteredArticles = filteredArticles.filter(article => article.difficulty === difficulty);
    }

    return filteredArticles;
  }

  // Получение курсов
  async getCourses(category?: string): Promise<Course[]> {
    const courses: Course[] = [
      {
        id: 'course_1',
        title: 'Основы формирования привычек',
        description: 'Полный курс по созданию и поддержанию полезных привычек',
        thumbnail: '/images/course-habits.jpg',
        duration: 21,
        difficulty: 'beginner',
        category: 'habits',
        lessons: [
          {
            id: 'lesson_1',
            courseId: 'course_1',
            title: 'Введение в мир привычек',
            content: 'Что такое привычки и как они формируются',
            type: 'video',
            duration: 15,
            order: 1,
            isCompleted: false
          },
          {
            id: 'lesson_2',
            courseId: 'course_1',
            title: 'Научные основы',
            content: 'Нейробиология и психология привычек',
            type: 'article',
            duration: 20,
            order: 2,
            isCompleted: false
          }
        ],
        progress: 0,
        isEnrolled: false,
        isCompleted: false
      },
      {
        id: 'course_2',
        title: 'Продуктивность и тайм-менеджмент',
        description: 'Как эффективно управлять временем и повысить продуктивность',
        thumbnail: '/images/course-productivity.jpg',
        duration: 14,
        difficulty: 'intermediate',
        category: 'productivity',
        lessons: [
          {
            id: 'lesson_3',
            courseId: 'course_2',
            title: 'Принципы продуктивности',
            content: 'Основные принципы эффективной работы',
            type: 'video',
            duration: 18,
            order: 1,
            isCompleted: false
          }
        ],
        progress: 0,
        isEnrolled: false,
        isCompleted: false
      }
    ];

    if (category) {
      return courses.filter(course => course.category === category);
    }

    return courses;
  }

  // Получение ежедневного совета
  async getDailyTip(): Promise<DailyTip | null> {
    const tips: DailyTip[] = [
      {
        id: 'tip_1',
        title: 'Начните с малого',
        content: 'Сегодня попробуйте выполнить свою привычку всего 2 минуты. Это поможет преодолеть сопротивление и начать формирование привычки.',
        category: 'technique',
        difficulty: 'easy',
        estimatedTime: 2,
        isRead: false,
        isLiked: false
      },
      {
        id: 'tip_2',
        title: 'Создайте триггер',
        content: 'Привяжите новую привычку к существующей. Например: "После того, как я почищу зубы, я буду медитировать 5 минут."',
        category: 'technique',
        difficulty: 'easy',
        estimatedTime: 1,
        isRead: false,
        isLiked: false
      },
      {
        id: 'tip_3',
        title: 'Отслеживайте прогресс',
        content: 'Ведите календарь привычек. Отмечайте каждый день, когда выполнили привычку. Это создает визуальное подтверждение прогресса.',
        category: 'motivation',
        difficulty: 'medium',
        estimatedTime: 3,
        isRead: false,
        isLiked: false
      }
    ];

    // Возвращаем случайный совет
    const randomIndex = Math.floor(Math.random() * tips.length);
    return tips[randomIndex];
  }

  // Создание коучинговой сессии
  async createCoachingSession(type: string): Promise<CoachingSession> {
    const questions: CoachingQuestion[] = [];

    switch (type) {
      case 'daily_checkin':
        questions.push(
          {
            id: 'q1',
            text: 'Как вы себя чувствуете сегодня?',
            type: 'scale',
            options: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
            required: true,
            order: 1
          },
          {
            id: 'q2',
            text: 'Какие привычки вы выполнили вчера?',
            type: 'text',
            required: false,
            order: 2
          },
          {
            id: 'q3',
            text: 'Что было самым сложным вчера?',
            type: 'text',
            required: false,
            order: 3
          }
        );
        break;

      case 'weekly_review':
        questions.push(
          {
            id: 'q4',
            text: 'Как прошла ваша неделя?',
            type: 'scale',
            options: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
            required: true,
            order: 1
          },
          {
            id: 'q5',
            text: 'Какие привычки вы выполняли регулярно?',
            type: 'text',
            required: false,
            order: 2
          },
          {
            id: 'q6',
            text: 'Что вы хотели бы улучшить на следующей неделе?',
            type: 'text',
            required: false,
            order: 3
          }
        );
        break;
    }

    const session: CoachingSession = {
      id: `session_${Date.now()}`,
      type: type as any,
      title: this.getSessionTitle(type),
      description: this.getSessionDescription(type),
      questions,
      responses: [],
      insights: [],
      recommendations: []
    };

    return session;
  }

  // Анализ коучинговой сессии с помощью AI
  async analyzeCoachingSession(_session: CoachingSession): Promise<{ insights: string[]; recommendations: string[] }> {
    try {
      // const _prompt = `
      //   Проанализируй ответы пользователя на коучинговые вопросы и дай инсайты и рекомендации:
      //   
      //   Вопросы и ответы:
      //   ${session.questions.map(q => `${q.text}: ${session.responses.find(r => r.questionId === q.id)?.answer || 'Нет ответа'}`).join('\n')}
      //   
      //   Дай 3-5 инсайтов о состоянии пользователя и 3-5 конкретных рекомендаций для улучшения.
      //   Отвечай на русском языке, будь конкретным и полезным.
      // `;

      // const _response = await this.aiService.analyzeUserPatterns([], []);
      // Здесь должен быть реальный AI-анализ, но пока возвращаем заглушки
      
      return {
        insights: [
          'Пользователь показывает хорошую мотивацию к изменениям',
          'Есть потенциал для улучшения в области планирования',
          'Рекомендуется больше фокусироваться на одной привычке за раз'
        ],
        recommendations: [
          'Начните с одной простой привычки',
          'Используйте напоминания в телефоне',
          'Отслеживайте прогресс ежедневно',
          'Найдите партнера для взаимной поддержки'
        ]
      };
    } catch (error) {
      console.error('Error analyzing coaching session:', error);
      return {
        insights: ['Анализ пока недоступен'],
        recommendations: ['Продолжайте работать над привычками']
      };
    }
  }

  private getSessionTitle(type: string): string {
    switch (type) {
      case 'daily_checkin': return 'Ежедневная проверка';
      case 'weekly_review': return 'Недельный обзор';
      case 'goal_setting': return 'Постановка целей';
      case 'crisis_support': return 'Поддержка в трудный момент';
      default: return 'Коучинговая сессия';
    }
  }

  private getSessionDescription(type: string): string {
    switch (type) {
      case 'daily_checkin': return 'Краткая проверка вашего состояния и прогресса';
      case 'weekly_review': return 'Анализ прошедшей недели и планирование следующей';
      case 'goal_setting': return 'Помощь в постановке и достижении целей';
      case 'crisis_support': return 'Поддержка в сложный период';
      default: return 'Персонализированная коучинговая сессия';
    }
  }
}

export default CoachingService;
