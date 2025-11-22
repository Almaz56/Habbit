# 🔧 Настройка переменных окружения

## Создайте файл .env в корне проекта

Создайте файл `.env` со следующим содержимым:

```env
VITE_TELEGRAM_BOT_TOKEN=8521807561:AAE4tvDkkswn0Dl5LBGwD3eZulmjCVbE8bM
VITE_WEB_APP_URL=http://193.109.69.60
VITE_WEBHOOK_URL=http://193.109.69.60/webhook
```

**Важно:** 
- Если у вас есть домен с HTTPS, используйте его вместо IP
- Для Telegram Mini App требуется HTTPS, поэтому лучше использовать домен

## Пример с доменом:

```env
VITE_TELEGRAM_BOT_TOKEN=8521807561:AAE4tvDkkswn0Dl5LBGwD3eZulmjCVbE8bM
VITE_WEB_APP_URL=https://habbit.yourdomain.com
VITE_WEBHOOK_URL=https://habbit.yourdomain.com/webhook
```

## После создания .env:

```bash
# Пересоберите проект
npm run build

# Файлы будут собраны с правильными переменными
```

---

## ⚠️ Безопасность

**НЕ коммитьте .env файл в Git!**

Убедитесь, что `.env` добавлен в `.gitignore`:

```gitignore
.env
.env.local
.env.production
```

