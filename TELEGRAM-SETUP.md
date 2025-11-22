# 🤖 Настройка Telegram Mini App

## 📋 **ПОШАГОВАЯ ИНСТРУКЦИЯ**

### **1. 🔧 Создание Telegram Bot**

#### **Шаг 1: Создайте бота**
1. Откройте Telegram
2. Найдите бота **@BotFather**
3. Отправьте команду `/newbot`
4. Введите имя бота: `Habbit Tracker`
5. Введите username: `habbit_tracker_bot` (должен заканчиваться на `_bot`)
6. **Сохраните токен!** Он выглядит как: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`

#### **Шаг 2: Настройте бота**
```
/setdescription - Установите описание бота
/setabouttext - Установите информацию о боте
/setuserpic - Установите аватар бота
/setcommands - Установите команды бота
```

### **2. 🌐 Настройка Mini App**

#### **Шаг 1: Создайте Mini App**
1. Отправьте `/newapp` боту @BotFather
2. Выберите вашего бота
3. Введите название: `Habbit`
4. Введите описание: `Трекер привычек с AI и геймификацией`
5. Введите URL: `https://your-domain.com` (ваш домен)
6. Введите URL иконки: `https://your-domain.com/icon.png`

#### **Шаг 2: Настройте команды**
```
start - Запустить приложение
habits - Мои привычки
stats - Статистика
remind - Напоминания
settings - Настройки
help - Помощь
```

### **3. 🔑 Настройка переменных окружения**

#### **Создайте файл `.env`:**
```env
REACT_APP_TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz
REACT_APP_WEB_APP_URL=https://your-domain.com
REACT_APP_WEBHOOK_URL=https://your-domain.com/webhook
```

#### **Обновите `env.example`:**
```env
# OpenAI API
REACT_APP_OPENAI_API_KEY=your_openai_api_key_here

# Telegram Bot
REACT_APP_TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
REACT_APP_WEB_APP_URL=https://your-domain.com
REACT_APP_WEBHOOK_URL=https://your-domain.com/webhook
```

### **4. 📱 Интеграция в приложение**

#### **Добавьте Telegram Web App скрипт в `index.html`:**
```html
<script src="https://telegram.org/js/telegram-web-app.js"></script>
```

#### **Обновите `index.html`:**
```html
<!DOCTYPE html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Habbit - Трекер привычек</title>
    <meta name="description" content="Умный трекер привычек с AI и геймификацией" />
    
    <!-- Telegram Web App -->
    <script src="https://telegram.org/js/telegram-web-app.js"></script>
    
    <!-- PWA Meta Tags -->
    <meta name="theme-color" content="#3B82F6" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="Habbit" />
    
    <link rel="manifest" href="/manifest.json" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### **5. 🚀 Развертывание**

#### **Вариант 1: Vercel (Рекомендуется)**
```bash
# Установите Vercel CLI
npm i -g vercel

# Войдите в аккаунт
vercel login

# Разверните приложение
vercel --prod
```

#### **Вариант 2: Netlify**
```bash
# Установите Netlify CLI
npm i -g netlify-cli

# Соберите приложение
npm run build

# Разверните
netlify deploy --prod --dir=dist
```

#### **Вариант 3: GitHub Pages**
```bash
# Установите gh-pages
npm i -g gh-pages

# Разверните
gh-pages -d dist
```

### **6. 🔗 Настройка Webhook (Опционально)**

#### **Создайте endpoint для webhook:**
```javascript
// webhook.js
const express = require('express');
const app = express();

app.use(express.json());

app.post('/webhook', (req, res) => {
  const { message, callback_query } = req.body;
  
  if (message) {
    // Обработка сообщений
    console.log('Получено сообщение:', message);
  }
  
  if (callback_query) {
    // Обработка callback query
    console.log('Получен callback:', callback_query);
  }
  
  res.status(200).send('OK');
});

app.listen(3000, () => {
  console.log('Webhook сервер запущен на порту 3000');
});
```

### **7. 📱 Тестирование**

#### **Локальное тестирование:**
1. Запустите приложение: `npm run dev`
2. Откройте в браузере: `http://localhost:3002`
3. Проверьте консоль на наличие ошибок

#### **Тестирование в Telegram:**
1. Найдите вашего бота в Telegram
2. Отправьте `/start`
3. Нажмите кнопку "Открыть приложение"
4. Проверьте все функции

### **8. 🎯 Функции Telegram Mini App**

#### **✅ Реализованные функции:**
- 🔔 **Уведомления** - напоминания о привычках
- 🏆 **Достижения** - уведомления о разблокировке
- 📊 **Отчеты** - ежедневные и недельные
- ⚙️ **Настройки** - управление уведомлениями
- 📱 **Адаптивность** - под мобильные устройства
- 🎮 **Геймификация** - интеграция с системой XP

#### **🔧 Дополнительные возможности:**
- **Главная кнопка** - быстрые действия
- **Тактильная обратная связь** - вибрация
- **Темы** - автоматическая адаптация
- **Алерты** - нативные уведомления
- **Подтверждения** - диалоги

### **9. 🐛 Отладка**

#### **Проверьте консоль браузера:**
```javascript
// Проверка Telegram Web App
console.log('Telegram Web App:', window.Telegram?.WebApp);

// Проверка пользователя
console.log('User:', window.Telegram?.WebApp?.initDataUnsafe?.user);

// Проверка темы
console.log('Theme:', window.Telegram?.WebApp?.colorScheme);
```

#### **Проверьте переменные окружения:**
```javascript
console.log('Bot Token:', process.env.REACT_APP_TELEGRAM_BOT_TOKEN);
console.log('Web App URL:', process.env.REACT_APP_WEB_APP_URL);
```

### **10. 📚 Полезные ссылки**

- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Telegram Web Apps](https://core.telegram.org/bots/webapps)
- [Telegram Mini Apps](https://core.telegram.org/bots/webapps)
- [BotFather Commands](https://core.telegram.org/bots#6-botfather)

---

## 🎉 **ГОТОВО!**

**Теперь у вас есть полнофункциональный Telegram Mini App с уведомлениями!** 

**Пользователи могут:**
- 📱 Открывать приложение прямо в Telegram
- 🔔 Получать уведомления о привычках
- 🏆 Получать уведомления о достижениях
- 📊 Получать ежедневные отчеты
- ⚙️ Настраивать уведомления
- 🎮 Использовать все функции геймификации

**Это делает Habbit еще более доступным и удобным!** 🚀✨
