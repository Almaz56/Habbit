# 🚀 Инструкция по деплою Habbit

## 📋 Подготовка к деплою

### 1. Проверка проекта

```bash
# Установите зависимости
npm install

# Проверьте сборку
npm run build

# Проверьте локально
npm run preview
```

### 2. Настройка переменных окружения

Создайте файл `.env` (или настройте в панели Vercel):

```env
# Telegram Bot (опционально, если используете Telegram Mini App)
VITE_TELEGRAM_BOT_TOKEN=your_bot_token_here
VITE_WEB_APP_URL=https://your-domain.vercel.app
VITE_WEBHOOK_URL=https://your-domain.vercel.app/webhook
```

**Важно:** В Vite переменные окружения должны начинаться с `VITE_` чтобы быть доступными в клиентском коде.

---

## 🌐 Деплой на Vercel (Рекомендуется)

### Вариант 1: Через Vercel CLI

```bash
# Установите Vercel CLI
npm i -g vercel

# Войдите в аккаунт
vercel login

# Разверните приложение
vercel

# Для production деплоя
vercel --prod
```

### Вариант 2: Через GitHub (Рекомендуется)

1. **Создайте репозиторий на GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/habbit.git
   git push -u origin main
   ```

2. **Подключите к Vercel:**
   - Зайдите на [vercel.com](https://vercel.com)
   - Нажмите "New Project"
   - Импортируйте репозиторий GitHub
   - Vercel автоматически определит настройки из `vercel.json`

3. **Настройте переменные окружения:**
   - В настройках проекта → Environment Variables
   - Добавьте необходимые переменные

4. **Деплой:**
   - Vercel автоматически задеплоит при каждом push в main ветку

### Настройки проекта в Vercel:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`
- **Root Directory:** `./`

---

## 🌍 Деплой на Netlify

### Вариант 1: Через Netlify CLI

```bash
# Установите Netlify CLI
npm i -g netlify-cli

# Войдите в аккаунт
netlify login

# Инициализируйте проект
netlify init

# Соберите приложение
npm run build

# Разверните
netlify deploy --prod --dir=dist
```

### Вариант 2: Через GitHub

1. Создайте файл `netlify.toml` в корне проекта:
   ```toml
   [build]
     command = "npm run build"
     publish = "dist"
   
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

2. Подключите репозиторий на [netlify.com](https://netlify.com)

---

## 📱 Настройка Telegram Mini App

### 1. Создание бота

1. Найдите **@BotFather** в Telegram
2. Отправьте `/newbot`
3. Следуйте инструкциям
4. **Сохраните токен бота!**

### 2. Создание Mini App

1. Отправьте `/newapp` боту @BotFather
2. Выберите вашего бота
3. Введите данные:
   - **Название:** `Habbit`
   - **Описание:** `Трекер привычек с AI и геймификацией`
   - **URL:** `https://your-domain.vercel.app` (ваш URL после деплоя)
   - **URL иконки:** `https://your-domain.vercel.app/icon-192.png`
   - **Short name:** `habbit`

### 3. Настройка команд бота

Отправьте @BotFather:
```
/setcommands
```

Выберите вашего бота и введите:
```
start - Запустить приложение
habits - Мои привычки
stats - Статистика
remind - Напоминания
settings - Настройки
help - Помощь
```

### 4. Настройка описания

```
/setdescription
```

Выберите бота и введите:
```
Трекер привычек с AI, геймификацией и персонализацией. Отслеживайте свои привычки, получайте мотивацию и достигайте целей!
```

### 5. Обновление переменных окружения

После получения URL от Vercel, обновите переменные:

```env
VITE_TELEGRAM_BOT_TOKEN=your_bot_token_here
VITE_WEB_APP_URL=https://your-domain.vercel.app
VITE_WEBHOOK_URL=https://your-domain.vercel.app/webhook
```

**Важно:** Перезапустите деплой после изменения переменных окружения.

---

## ✅ Проверка после деплоя

### 1. Проверка приложения

- [ ] Откройте URL в браузере
- [ ] Проверьте, что приложение загружается
- [ ] Проверьте работу всех функций
- [ ] Проверьте PWA (Service Worker)

### 2. Проверка Telegram Mini App

- [ ] Откройте бота в Telegram
- [ ] Нажмите кнопку "Открыть приложение"
- [ ] Проверьте, что приложение открывается
- [ ] Проверьте работу функций в Telegram

### 3. Проверка HTTPS

Telegram Mini App требует HTTPS. Vercel автоматически предоставляет SSL сертификат.

---

## 🔧 Решение проблем

### Проблема: Приложение не загружается

**Решение:**
1. Проверьте консоль браузера (F12)
2. Проверьте логи в Vercel Dashboard
3. Убедитесь, что сборка прошла успешно

### Проблема: Telegram Mini App не открывается

**Решение:**
1. Убедитесь, что URL в настройках бота правильный
2. Проверьте, что используется HTTPS
3. Проверьте, что Telegram Web App SDK загружается (консоль браузера)

### Проблема: Переменные окружения не работают

**Решение:**
1. Убедитесь, что переменные начинаются с `VITE_`
2. Перезапустите деплой после изменения переменных
3. Проверьте, что переменные добавлены в настройках Vercel

---

## 📚 Полезные ссылки

- [Vercel Documentation](https://vercel.com/docs)
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Telegram Mini Apps](https://core.telegram.org/bots/webapps)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)

---

## 🎉 Готово!

После успешного деплоя:

1. ✅ Приложение доступно по URL
2. ✅ Telegram Mini App работает
3. ✅ PWA установлено
4. ✅ Все функции работают

**Следующие шаги:**
- Настройте домен (опционально)
- Настройте аналитику
- Настройте мониторинг

