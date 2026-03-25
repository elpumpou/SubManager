#!/bin/bash
# =============================================
# SubManager — Deploy Script for Linux VPS
# Протестировано на Ubuntu 22.04 / Debian 12
# Сервер: например, Finland (Hetzner/DigitalOcean)
# =============================================

set -e  # Останавливаемся при любой ошибке

# =============================================
# НАСТРОЙКИ — ИЗМЕНИ ЭТИ ЗНАЧЕНИЯ!
# =============================================
GITHUB_USERNAME="your-github-username"   # Твой GitHub логин
REPO_NAME="submanager"                   # Имя репозитория
SERVER_PORT=3000                         # Порт приложения
IMAGE_NAME="submanager"                  # Имя Docker-образа

# =============================================
echo ""
echo "============================================="
echo "   SubManager — Deployment Script v1.0"
echo "============================================="
echo ""

# =============================================
# ШАГ 1: Проверяем, есть ли уже git-репо
# =============================================
echo "[1/7] Initializing Git repository..."

if [ ! -d ".git" ]; then
  git init
  git branch -M main
  echo "  -> Git initialized"
else
  echo "  -> Git already initialized, skipping"
fi

# =============================================
# ШАГ 2: Первый коммит
# =============================================
echo "[2/7] Creating initial commit..."

git add .

# Коммитим только если есть изменения
if git diff --cached --quiet; then
  echo "  -> Nothing to commit, skipping"
else
  git commit -m "feat: initial SubManager Web3 dashboard"
  echo "  -> Committed!"
fi

# =============================================
# ШАГ 3: Пушим на GitHub
# =============================================
echo "[3/7] Pushing to GitHub..."

if command -v gh &>/dev/null; then
  # Метод A: GitHub CLI (рекомендуется)
  echo "  -> Using GitHub CLI..."
  gh repo create "$REPO_NAME" \
    --private \
    --source=. \
    --remote=origin \
    --push \
    --description "Web3 Subscription Dashboard built with Next.js & Framer Motion" || true

  # Если репо уже существует — просто пушим
  git push -u origin main 2>/dev/null || true
  echo "  -> Pushed via gh CLI!"
else
  # Метод B: Personal Access Token
  echo "  -> GitHub CLI not found. Using Personal Access Token..."
  echo ""
  echo "  IMPORTANT: Create a PAT at https://github.com/settings/tokens"
  echo "  Permissions needed: repo (full control)"
  echo ""
  read -p "  Enter your GitHub Personal Access Token: " GITHUB_TOKEN

  # Создаём репо через API
  curl -s -X POST \
    -H "Authorization: token $GITHUB_TOKEN" \
    -H "Content-Type: application/json" \
    https://api.github.com/user/repos \
    -d "{\"name\":\"$REPO_NAME\",\"private\":true,\"description\":\"Web3 Subscription Dashboard\"}" \
    > /dev/null

  git remote remove origin 2>/dev/null || true
  git remote add origin "https://${GITHUB_TOKEN}@github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"
  git push -u origin main
  echo "  -> Pushed via PAT!"
fi

# =============================================
# ШАГ 4: Устанавливаем Node.js зависимости
# =============================================
echo "[4/7] Installing dependencies..."

if ! command -v node &>/dev/null; then
  echo "  -> Node.js not found. Installing via nvm..."
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
  export NVM_DIR="$HOME/.nvm"
  source "$NVM_DIR/nvm.sh"
  nvm install 20
  nvm use 20
fi

npm ci
echo "  -> Dependencies installed!"

# =============================================
# ШАГ 5: Собираем Next.js приложение
# =============================================
echo "[5/7] Building Next.js app..."
npm run build
echo "  -> Build complete!"

# =============================================
# ШАГ 6: Docker или прямой запуск
# =============================================
echo "[6/7] Starting application..."

if command -v docker &>/dev/null; then
  echo "  -> Docker detected. Building image..."

  docker build -t ${IMAGE_NAME}:latest .

  # Останавливаем старый контейнер если запущен
  docker stop $IMAGE_NAME 2>/dev/null && docker rm $IMAGE_NAME 2>/dev/null || true

  # Запускаем новый контейнер
  docker run -d \
    --name $IMAGE_NAME \
    --restart unless-stopped \
    -p ${SERVER_PORT}:3000 \
    ${IMAGE_NAME}:latest

  echo "  -> Docker container started!"
else
  echo "  -> Docker not found. Starting with Node.js directly..."
  # Запускаем в фоне через nohup
  nohup npm start > /tmp/submanager.log 2>&1 &
  echo "  -> Started! Logs: tail -f /tmp/submanager.log"
fi

# =============================================
# ШАГ 7: Итог
# =============================================
echo ""
echo "============================================="
echo "   SubManager is LIVE!"
echo ""
# Получаем IP сервера
SERVER_IP=$(hostname -I | awk '{print $1}' 2>/dev/null || echo "YOUR_SERVER_IP")
echo "   Local:  http://localhost:${SERVER_PORT}"
echo "   Remote: http://${SERVER_IP}:${SERVER_PORT}"
echo ""
echo "   GitHub: https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
echo "============================================="
echo ""
echo "   TIP: To run behind Nginx (recommended):"
echo "   proxy_pass http://127.0.0.1:${SERVER_PORT};"
echo ""
