# ⚡ Быстрый старт: Git + GitHub + Деплой

## 🚀 За 5 минут

### 1️⃣ Создайте репозиторий на GitHub

1. Зайдите на [github.com](https://github.com)
2. Нажмите **"New repository"** (зеленая кнопка)
3. Название: `habbit`
4. Выберите **Private** (рекомендуется)
5. **НЕ** добавляйте README, .gitignore, license
6. Нажмите **"Create repository"**

### 2️⃣ Загрузите код на GitHub

Выполните в терминале (замените `YOUR_USERNAME` на ваш GitHub username):

```bash
# Добавьте все файлы
git add .

# Создайте первый коммит
git commit -m "Initial commit: Habbit tracker app"

# Переименуйте ветку в main (если нужно)
git branch -M main

# Добавьте remote (замените YOUR_USERNAME!)
git remote add origin https://github.com/YOUR_USERNAME/habbit.git

# Загрузите код
git push -u origin main
```

Введите ваш GitHub username и пароль (или токен доступа).

### 3️⃣ Настройте сервер

Подключитесь к серверу:

```bash
ssh root@193.109.69.60
# Пароль: NB-_euFH%t
```

На сервере выполните:

```bash
# Установите зависимости
apt-get update -y
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs nginx git

# Создайте директорию
mkdir -p /var/www/habbit
cd /var/www

# Клонируйте репозиторий (замените YOUR_USERNAME!)
git clone https://github.com/YOUR_USERNAME/habbit.git habbit

# Перейдите в директорию
cd habbit

# Создайте .env файл
nano .env
```

Вставьте в `.env`:
```env
VITE_TELEGRAM_BOT_TOKEN=8521807561:AAE4tvDkkswn0Dl5LBGwD3eZulmjCVbE8bM
VITE_WEB_APP_URL=http://193.109.69.60
VITE_WEBHOOK_URL=http://193.109.69.60/webhook
```

Сохраните (Ctrl+O, Enter, Ctrl+X)

```bash
# Установите зависимости
npm install

# Соберите проект
npm run build

# Настройте nginx
cat > /etc/nginx/sites-available/habbit << 'EOF'
server {
    listen 80;
    server_name 193.109.69.60;
    root /var/www/habbit/dist;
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

# Проверьте и перезагрузите nginx
nginx -t
systemctl reload nginx
```

### 4️⃣ Обновление кода (после изменений)

**Локально:**
```bash
git add .
git commit -m "Описание изменений"
git push origin main
```

**На сервере:**
```bash
ssh root@193.109.69.60
cd /var/www/habbit
git pull origin main
npm install
npm run build
systemctl reload nginx
```

---

## 🔄 Автоматический деплой (опционально)

См. `GIT-DEPLOY.md` для настройки GitHub Actions.

---

## ✅ Готово!

- ✅ Код на GitHub
- ✅ Сервер настроен
- ✅ Приложение работает

**Проверьте:** http://193.109.69.60

---

## 📱 Настройка Telegram Mini App

1. Откройте @BotFather
2. `/newapp`
3. Выберите @habbitherobot
4. URL: `http://193.109.69.60` (или ваш домен с HTTPS)

**⚠️ Важно:** Для Telegram нужен HTTPS. Настройте домен или используйте Cloudflare Tunnel.

---

**Удачи! 🚀**

