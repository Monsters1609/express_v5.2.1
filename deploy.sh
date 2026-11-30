#!/bin/bash

# Dừng script ngay lập tức nếu có bất kỳ lệnh nào bị lỗi
set -e

# 1. Build code
echo "🚀 Đang build code ở Local..."
yarn build:tsoa

# 2. Copy file lên server
echo "📦 Đang copy code lên server..."
scp -r ./dist ./package.json ./yarn.lock monster@192.168.0.150:/home/monster/app/Monster_CDE

# (Tùy chọn) Nếu bạn muốn tự động đẩy file .env.production lên server thì bỏ comment dòng dưới:
# scp ./.env.production monster@192.168.0.150:/home/monster/app/Monster_CDE

# 3. Cài đặt thư viện và restart app trên server
echo "⚙️ Đang cài đặt thư viện và khởi động lại app trên server..."
ssh monster@192.168.0.150 "cd /home/monster/app/Monster_CDE && \
    npm install --legacy-peer-deps --omit=dev --ignore-scripts && \
    pm2 restart monster-app"

echo "✅ Deploy thành công!"