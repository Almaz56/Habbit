#!/bin/bash

# Скрипт для деплоя Habbit на сервер

SERVER_IP="193.109.69.60"
SERVER_USER="root"
SERVER_PASSWORD="NB-_euFH%t"
APP_DIR="/var/www/habbit"
DOMAIN="habbit.app"  # Замените на ваш домен

echo "🚀 Начинаем деплой Habbit на сервер..."

# Проверка подключения
echo "📡 Проверка подключения к серверу..."
sshpass -p "$SERVER_PASSWORD" ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP "echo 'Подключение успешно!'"

# Установка зависимостей на сервере
echo "📦 Установка зависимостей на сервере..."
sshpass -p "$SERVER_PASSWORD" ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP << 'ENDSSH'
    # Обновление системы
    apt-get update -y
    
    # Установка Node.js 18.x если не установлен
    if ! command -v node &> /dev/null; then
        curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
        apt-get install -y nodejs
    fi
    
    # Установка nginx если не установлен
    if ! command -v nginx &> /dev/null; then
        apt-get install -y nginx
    fi
    
    # Установка PM2 для управления процессами
    if ! command -v pm2 &> /dev/null; then
        npm install -g pm2
    fi
    
    # Создание директории для приложения
    mkdir -p /var/www/habbit
    
    echo "✅ Зависимости установлены"
ENDSSH

# Сборка проекта локально
echo "🔨 Сборка проекта..."
npm run build

# Загрузка файлов на сервер
echo "📤 Загрузка файлов на сервер..."
sshpass -p "$SERVER_PASSWORD" scp -r -o StrictHostKeyChecking=no dist/* $SERVER_USER@$SERVER_IP:$APP_DIR/

# Настройка nginx
echo "⚙️ Настройка nginx..."
sshpass -p "$SERVER_PASSWORD" ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP << ENDSSH
cat > /etc/nginx/sites-available/habbit << 'EOF'
server {
    listen 80;
    server_name $DOMAIN;
    root $APP_DIR;
    index index.html;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # Кэширование статических файлов
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Безопасность
    add_header X-Frame-Options "DENY";
    add_header X-Content-Type-Options "nosniff";
    add_header X-XSS-Protection "1; mode=block";
}
EOF

# Создание символической ссылки
ln -sf /etc/nginx/sites-available/habbit /etc/nginx/sites-enabled/

# Удаление дефолтной конфигурации
rm -f /etc/nginx/sites-enabled/default

# Проверка конфигурации и перезагрузка nginx
nginx -t && systemctl reload nginx

echo "✅ Nginx настроен"
ENDSSH

echo "🎉 Деплой завершен!"
echo "🌐 Приложение доступно по адресу: http://$SERVER_IP"
echo "📱 Не забудьте настроить Telegram Mini App с URL: http://$SERVER_IP"

