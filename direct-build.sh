#!/bin/bash

echo "🚀 Tentando build direto via Expo..."

# Criar projeto via curl direto na API
curl -X POST "https://exp.host/--/api/v2/project/create" \
  -H "expo-session: $(cat ~/.expo/state.json | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)" \
  -H "Content-Type: application/json" \
  -d '{
    "accountName": "moribadas5000",
    "projectName": "dietai"
  }' 2>&1

echo ""
echo "Tentando iniciar build..."
