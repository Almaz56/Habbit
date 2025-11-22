import { SmartReminder, ReminderTemplate, ContextData, ReminderSettings, REMINDER_TEMPLATES, Reminder } from '../types/reminders';
import { Habit, HabitRecord } from '../types/habit';
import AIService from './aiService';
import { format, parseISO, getHours, getMinutes } from 'date-fns';

class ReminderService {
  private aiService: AIService;
  private settings: ReminderSettings;

  constructor(aiService: AIService) {
    this.aiService = aiService;
    this.settings = this.loadSettings();
  }

  // Создание умного напоминания
  async createSmartReminder(
    habitId: string,
    context: ContextData,
    templates: ReminderTemplate[] = REMINDER_TEMPLATES
  ): Promise<SmartReminder | null> {
    console.log('🔔 createSmartReminder вызвана для habitId:', habitId);
    
    if (!this.settings.enabled) {
      console.log('❌ Напоминания отключены в настройках');
      return null;
    }

    // Выбираем лучший шаблон на основе контекста
    const bestTemplate = this.selectBestTemplate(context, templates);
    console.log('🔔 Выбранный шаблон:', bestTemplate?.name);
    
    if (!bestTemplate) {
      console.log('❌ Не найден подходящий шаблон, создаем простое напоминание');
      // Создаем простое напоминание, если шаблон не найден
      const simpleReminder: SmartReminder = {
        id: `reminder_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        habitId,
        type: 'smart',
        title: 'Напоминание о привычке',
        message: `Не забудьте выполнить вашу привычку!`,
        scheduledFor: new Date(Date.now() + 5 * 60 * 1000), // через 5 минут
        conditions: [],
        priority: 'medium',
        status: 'pending',
        createdAt: new Date()
      };
      console.log('✅ Создано простое напоминание:', simpleReminder);
      return simpleReminder;
    }

    // Проверяем условия
    const conditionsMet = this.checkConditions(bestTemplate.conditions, context);
    console.log('🔔 Условия выполнены:', conditionsMet);
    
    if (!conditionsMet) {
      console.log('❌ Условия не выполнены, создаем простое напоминание');
      // Создаем простое напоминание, если условия не выполнены
      const simpleReminder: SmartReminder = {
        id: `reminder_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        habitId,
        type: 'smart',
        title: 'Напоминание о привычке',
        message: `Не забудьте выполнить вашу привычку!`,
        scheduledFor: new Date(Date.now() + 5 * 60 * 1000), // через 5 минут
        conditions: [],
        priority: 'medium',
        status: 'pending',
        createdAt: new Date()
      };
      console.log('✅ Создано простое напоминание:', simpleReminder);
      return simpleReminder;
    }

    // Генерируем персонализированное сообщение
    let personalizedMessage: string;
    try {
      personalizedMessage = await this.generatePersonalizedMessage(
        bestTemplate,
        context,
        habitId
      );
    } catch (error) {
      console.log('❌ Ошибка генерации сообщения, используем базовое:', error);
      personalizedMessage = bestTemplate.message;
    }
    console.log('🔔 Персонализированное сообщение:', personalizedMessage);

    // Создаем напоминание
    const reminder: SmartReminder = {
      id: `reminder_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      habitId,
      type: 'smart',
      title: bestTemplate.name,
      message: personalizedMessage,
      scheduledFor: this.calculateOptimalTime(context, bestTemplate),
      conditions: bestTemplate.conditions,
      priority: this.calculatePriority(context, bestTemplate),
      status: 'pending',
      createdAt: new Date()
    };

    console.log('✅ Создано напоминание:', reminder);
    return reminder;
  }

  // Выбор лучшего шаблона на основе контекста
  private selectBestTemplate(context: ContextData, templates: ReminderTemplate[]): ReminderTemplate | null {
    console.log('🔔 selectBestTemplate вызвана с шаблонами:', templates.length);
    console.log('🔔 Контекст:', context);
    
    let bestTemplate: ReminderTemplate | null = null;
    let bestScore = 0;

    for (const template of templates) {
      const score = this.calculateTemplateScore(template, context);
      console.log(`🔔 Шаблон "${template.name}" получил оценку:`, score);
      if (score > bestScore) {
        bestScore = score;
        bestTemplate = template;
      }
    }

    console.log('🔔 Лучший шаблон:', bestTemplate?.name, 'с оценкой:', bestScore);
    return bestScore > 0 ? bestTemplate : null;
  }

  // Расчет оценки шаблона
  private calculateTemplateScore(template: ReminderTemplate, context: ContextData): number {
    console.log(`🔔 Расчет оценки для шаблона "${template.name}"`);
    let score = 0;
    let totalWeight = 0;

    for (const condition of template.conditions) {
      const conditionMet = this.checkSingleCondition(condition, context);
      console.log(`🔔 Условие ${condition.type}: ${conditionMet} (вес: ${condition.weight})`);
      score += conditionMet ? condition.weight : 0;
      totalWeight += condition.weight;
    }

    const finalScore = totalWeight > 0 ? score / totalWeight : 0;
    console.log(`🔔 Итоговая оценка для "${template.name}": ${finalScore}`);
    return finalScore;
  }

  // Проверка условий
  private checkConditions(conditions: any[], context: ContextData): boolean {
    return conditions.every(condition => this.checkSingleCondition(condition, context));
  }

  // Проверка одного условия
  private checkSingleCondition(condition: any, context: ContextData): boolean {
    switch (condition.type) {
      case 'time':
        const currentHour = context.time.getHours();
        if (condition.operator === 'between') {
          return currentHour >= condition.value[0] && currentHour <= condition.value[1];
        }
        return currentHour === condition.value;

      case 'weather':
        return context.weather?.condition === condition.value;

      case 'mood':
        return context.mood === condition.value;

      case 'activity':
        return context.activity === condition.value;

      case 'location':
        // Упрощенная проверка местоположения
        return true; // В реальном приложении здесь была бы проверка GPS

      default:
        return true;
    }
  }

  // Генерация персонализированного сообщения
  private async generatePersonalizedMessage(
    template: ReminderTemplate,
    _context: ContextData,
    habitId: string
  ): Promise<string> {
    try {
      // const _prompt = `
      //   Создай персонализированное напоминание о привычке на основе контекста:
      //   
      //   Контекст:
      //   - Время: ${context.time.toLocaleTimeString()}
      //   - Погода: ${context.weather?.condition || 'неизвестно'}
      //   - Настроение: ${context.mood || 'нейтральное'}
      //   - Активность: ${context.activity || 'отдых'}
      //   
      //   Шаблон: ${template.name}
      //   Тон: ${template.personality}
      //   Базовое сообщение: ${template.message}
      //   
      //   Создай мотивирующее, но не навязчивое напоминание на русском языке. 
      //   Учитывай контекст и сделай сообщение персонализированным.
      // `;

      // Временно отключаем AI для напоминаний (требует рефакторинга)
      // const response = await this.aiService.generateRecommendations(
      //   habitState.habits,
      //   habitState.records,
      //   habitState.userProgress
      // );
      // return (response && response.length > 0 && typeof response[0] === 'string') 
      //   ? response[0] 
      //   : template.message;
      
      return template.message;
    } catch (error) {
      console.error('Error generating personalized message:', error);
      return template.message;
    }
  }

  // Расчет оптимального времени
  private calculateOptimalTime(_context: ContextData, template: ReminderTemplate): Date {
    const now = new Date();
    const scheduledTime = new Date(now);
    
    // Устанавливаем время из шаблона
    scheduledTime.setHours(template.timing.hour, template.timing.minute, 0, 0);
    
    // Если время уже прошло сегодня, планируем на завтра
    if (scheduledTime <= now) {
      scheduledTime.setDate(scheduledTime.getDate() + 1);
    }
    
    return scheduledTime;
  }

  // Расчет приоритета
  private calculatePriority(context: ContextData, _template: ReminderTemplate): 'low' | 'medium' | 'high' | 'urgent' {
    let priority = 'medium';
    
    // Повышаем приоритет в зависимости от контекста
    if (context.mood === 'stressed') priority = 'high';
    if (context.calendar?.busyLevel === 'high') priority = 'low';
    if (context.time.getHours() >= 22 || context.time.getHours() <= 6) priority = 'low';
    
    return priority as 'low' | 'medium' | 'high' | 'urgent';
  }

  // Планирование напоминаний на день
  async planDailyReminders(habits: any[], context: ContextData): Promise<SmartReminder[]> {
    console.log('🔔 planDailyReminders вызвана с привычками:', habits);
    const reminders: SmartReminder[] = [];
    
    for (const habit of habits) {
      console.log('🔔 Создание напоминания для привычки:', habit.title);
      // Создаем напоминание для каждой привычки
      const reminder = await this.createSmartReminder(habit.id, context);
      if (reminder) {
        console.log('✅ Создано напоминание:', reminder.title);
        reminders.push(reminder);
      } else {
        console.log('❌ Не удалось создать напоминание для:', habit.title);
      }
    }
    
    console.log('🔔 Итого создано напоминаний:', reminders.length);
    return reminders;
  }

  // Адаптация на основе пользовательского поведения
  async adaptToUserBehavior(
    reminders: SmartReminder[],
    completionData: { reminderId: string; completed: boolean; timeToComplete: number }[]
  ): Promise<void> {
    // Анализируем, какие напоминания работают лучше
    const successfulReminders = reminders.filter(r => 
      completionData.find(c => c.reminderId === r.id && c.completed)
    );
    
    // Обновляем настройки на основе успешных напоминаний
    this.updateSettingsBasedOnSuccess(successfulReminders);
  }

  // Обновление настроек на основе успеха
  private updateSettingsBasedOnSuccess(_successfulReminders: SmartReminder[]): void {
    // Анализируем паттерны успешных напоминаний
    // const _bestTimes = this.analyzeBestTimes(successfulReminders);
    // const _bestTemplates = this.analyzeBestTemplates(successfulReminders);
    
    // Обновляем настройки
    this.settings.smartTiming = true;
    this.settings.adaptive = true;
    
    // Сохраняем обновленные настройки
    this.saveSettings(this.settings);
  }

  // Анализ лучших времен
  // private _analyzeBestTimes(_reminders: SmartReminder[]): number[] {
  //   const hourCounts: { [hour: number]: number } = {};
  //   
  //   _reminders.forEach(reminder => {
  //     const hour = reminder.scheduledFor.getHours();
  //     hourCounts[hour] = (hourCounts[hour] || 0) + 1;
  //   });
  //   
  //   return Object.entries(hourCounts)
  //     .sort(([,a], [,b]) => b - a)
  //     .slice(0, 3)
  //     .map(([hour]) => parseInt(hour));
  // }

  // Анализ лучших шаблонов
  // private _analyzeBestTemplates(_reminders: SmartReminder[]): string[] {
  //   const templateCounts: { [template: string]: number } = {};
  //   
  //   _reminders.forEach(reminder => {
  //     const template = reminder.title;
  //     templateCounts[template] = (templateCounts[template] || 0) + 1;
  //   });
  //   
  //   return Object.entries(templateCounts)
  //     .sort(([,a], [,b]) => b - a)
  //     .slice(0, 3)
  //     .map(([template]) => template);
  // }

  // Загрузка настроек
  private loadSettings(): ReminderSettings {
    const saved = localStorage.getItem('reminderSettings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (error) {
        console.error('Error loading reminder settings:', error);
      }
    }
    
    // Настройки по умолчанию
    return {
      enabled: true,
      maxPerDay: 5,
      quietHours: { start: '22:00', end: '07:00' },
      preferredTone: 'encouraging',
      smartTiming: true,
      contextAware: true,
      adaptive: true,
      notifications: {
        push: true,
        email: false,
        sms: false
      }
    };
  }

  // Сохранение настроек
  private saveSettings(settings: ReminderSettings): void {
    localStorage.setItem('reminderSettings', JSON.stringify(settings));
  }

  // Получение настроек
  getSettings(): ReminderSettings {
    return this.settings;
  }

  // Обновление настроек
  updateSettings(newSettings: Partial<ReminderSettings>): void {
    this.settings = { ...this.settings, ...newSettings };
    this.saveSettings(this.settings);
  }

  // Story 1.7: Analyze completion times to find optimal reminder time
  calculateOptimalReminderTime(habitId: string, records: HabitRecord[]): string {
    const startTime = performance.now();
    
    // Filter records for this habit that are completed
    const habitRecords = records.filter(r => 
      r.habitId === habitId && r.completed && r.createdAt
    );

    if (habitRecords.length === 0) {
      // Default to 9:00 AM if no history
      return '09:00';
    }

    // Extract completion hours from records
    const completionHours: number[] = [];
    const completionMinutes: number[] = [];

    habitRecords.forEach(record => {
      const createdAt = typeof record.createdAt === 'string' 
        ? new Date(record.createdAt) 
        : record.createdAt;
      
      if (createdAt && !isNaN(createdAt.getTime())) {
        completionHours.push(createdAt.getHours());
        completionMinutes.push(createdAt.getMinutes());
      }
    });

    if (completionHours.length === 0) {
      return '09:00';
    }

    // Calculate average hour (round to nearest hour)
    const avgHour = Math.round(
      completionHours.reduce((sum, h) => sum + h, 0) / completionHours.length
    );
    
    // Calculate average minute
    const avgMinute = Math.round(
      completionMinutes.reduce((sum, m) => sum + m, 0) / completionMinutes.length
    );

    // Find most common hour (mode) - more reliable than average
    const hourCounts: { [hour: number]: number } = {};
    completionHours.forEach(hour => {
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    });

    const mostCommonHour = Object.entries(hourCounts)
      .sort(([,a], [,b]) => b - a)[0]?.[0];

    // Use most common hour if available, otherwise use average
    const optimalHour = mostCommonHour ? parseInt(mostCommonHour) : avgHour;
    const optimalMinute = avgMinute;

    // Format as HH:mm
    const timeString = `${optimalHour.toString().padStart(2, '0')}:${optimalMinute.toString().padStart(2, '0')}`;

    const endTime = performance.now();
    const duration = endTime - startTime;
    if (duration > 100) {
      console.warn(`Optimal time calculation took ${duration.toFixed(2)}ms`);
    }

    return timeString;
  }

  // Story 1.7: Create reminder with optimal time
  createReminder(habitId: string, records: HabitRecord[], userTime?: string): Reminder {
    const optimalTime = this.calculateOptimalReminderTime(habitId, records);
    
    return {
      id: `reminder_${habitId}_${Date.now()}`,
      habitId,
      time: userTime || optimalTime,
      enabled: true,
      type: userTime ? 'user-selected' : 'optimal',
      optimalTime,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  // Story 1.7: Update optimal time for existing reminder
  updateOptimalTime(reminder: Reminder, records: HabitRecord[]): Reminder {
    const optimalTime = this.calculateOptimalReminderTime(reminder.habitId, records);
    
    return {
      ...reminder,
      optimalTime,
      updatedAt: new Date()
    };
  }
}

export default ReminderService;
