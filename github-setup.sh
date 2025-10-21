#!/bin/bash

echo "🔧 Configurando GitHub..."

# Configurar git
git config --global user.email "moribadasmoribo0@gmail.com"
git config --global user.name "moribadasmoribo6-sys"

# Inicializar repositório
if [ ! -d ".git" ]; then
  git init
  echo "✅ Git inicializado"
else
  echo "✅ Git já inicializado"
fi

# Criar .gitignore
cat > .gitignore << 'EOF'
node_modules/
.expo/
.expo-shared/
dist/
npm-debug.*
*.jks
*.p8
*.p12
*.key
*.mobileprovision
*.orig.*
web-build/
.DS_Store
EOF

echo "✅ Configuração concluída"
