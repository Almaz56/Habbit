# ⚡ Быстрый деплой на сервер

## 📋 Информация

- **Сервер:** 193.109.69.60
- **Пользователь:** root
- **Пароль:** NB-_euFH%t
- **Telegram бот:** @habbitherobot
- **Токен:** 8521807561:AAE4tvDkkswn0Dl5LBGwD3eZulmjCVbE8bM

---

## 🚀 Быстрый старт (5 шагов)

### Шаг 1: Подготовка проекта

```bash
# На вашем компьютере
cd C:\Users\Админ\Desktop\ДОК\Habbit

# Создайте .env файл с токеном
# Скопируйте .env.production в .env
copy .env.production .env

# Или создайте вручную с вашим URL:
# VITE_TELEGRAM_BOT_TOKEN=8521807561:AAE4tvDkkswn0Dl5LBGwD3eZulmjCVbE8bM
# VITE_WEB_APP_URL=https://your-domain.com
# VITE_WEBHOOK_URL=https://your-domain.com/webhook

# Соберите проект
npm run build
```

### Шаг 2: Подключение к серверу

```bash
# Удалите старый ключ (если нужно)
ssh-keygen -R 193.109.69.60

# Подключитесь
ssh -o StrictHostKeyChecking=no root@193.109.69.60
# Пароль: NB-_euFH%t
```

### Шаг 3: Установка зависимостей на сервере

На сервере выполните:

```bash
# Обновление
apt-get update -y

# Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs

# Nginx
apt-get install -y nginx

# Создание директории
mkdir -p /var/www/habbit
```

### Шаг 4: Загрузка файлов

**Вариант A: Через WinSCP/FileZilla**
1. Подключитесь: SFTP, 193.109.69.60, root, NB-_euFH%t
2. Загрузите все файлы из `dist/` в `/var/www/habbit/`

**Вариант B: Через PowerShell**
```powershell
# Загрузите файлы
scp -r -o StrictHostKeyChecking=no dist/* root@193.109.69.60:/var/www/habbit/
```

### Шаг 5: Настройка Nginx

На сервере:

```bash
# Создайте конфигурацию
cat > /etc/nginx/sites-available/habbit << 'EOF'
server {
    listen 80;
    server_name 193.109.69.60;
    root /var/www/habbit;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    add_header X-Frame-Options "DENY";
    add_header X-Content-Type-Options "nosniff";
    add_header X-XSS-Protection "1; mode=block";
}
EOF

# Активируйте конфигурацию
ln -sf /etc/nginx/sites-available/habbit /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Проверьте и перезагрузите
nginx -t
systemctl reload nginx
```

---

## 📱 Настройка Telegram Mini App

1. Откройте @BotFather в Telegram
2. Отправьте `/newapp`
3. Выберите @habbitherobot
4. Введите:
   - Название: `Habbit`
   - Описание: `Трекер привычек с AI и геймификацией`
   - URL: `http://193.109.69.60` (или ваш домен с HTTPS)
   - Иконка: `http://193.109.69.60/icon-192.png`

**⚠️ Важно:** Telegram Mini App требует HTTPS. Если нет домена:
- Используйте Cloudflare Tunnel (бесплатно)
- Или настройте домен и Let's Encrypt

---

## ✅ Проверка

1. Откройте: `http://193.109.69.60`
2. Проверьте Telegram: откройте @habbitherobot → `/start`

---

## 🔄 Обновление

```bash
# Локально
npm run build

# Загрузите на сервер
scp -r dist/* root@193.109.69.60:/var/www/habbit/
```

---

## 🔒 Настройка HTTPS (для Telegram)

```bash
# На сервере
apt-get install -y certbot python3-certbot-nginx

# Если есть домен:
certbot --nginx -d your-domain.com

# Если нет домена, используйте Cloudflare Tunnel:
# https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/
```

---

**Готово! 🎉**

