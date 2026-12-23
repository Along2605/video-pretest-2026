#!/usr/bin/env bash
# Cài mọi thứ cần thiết trên Ubuntu, Debian hoặc WSL. Chạy lại nhiều lần cũng được.
set -e
cd "$(dirname "$0")"

SUDO=""
[ "$(id -u)" = 0 ] || SUDO=sudo
$SUDO apt-get update
$SUDO apt-get install -y python3-venv ffmpeg libcairo2 gcc libc6-dev

python3 -m venv .venv
.venv/bin/pip install --upgrade pip
.venv/bin/pip install -r requirements.txt
.venv/bin/playwright install --with-deps chromium

echo
echo "Cài xong. Dựng thử bài mẫu:  .venv/bin/python dung.py mau"
