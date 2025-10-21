const { execSync } = require('child_process');
const fs = require('fs');

console.log('🔥 TENTATIVA FINAL - BUILD FORÇADO\n');

// 1. Limpar tudo
console.log('1️⃣ Limpando configurações antigas...');
const appJson = JSON.parse(fs.readFileSync('app.json', 'utf8'));
delete appJson.expo.extra;
fs.writeFileSync('app.json', JSON.stringify(appJson, null, 2));

// 2. Criar projeto via CLI
console.log('2️⃣ Inicializando projeto EAS...');
try {
  execSync('eas init --id --non-interactive', { 
    stdio: 'inherit',
    cwd: process.cwd()
  });
  console.log('✅ Projeto criado!');
} catch (error) {
  console.log('⚠️ Projeto já pode existir, continuando...');
}

// 3. Tentar build
console.log('3️⃣ Iniciando build...');
try {
  execSync('eas build --platform android --profile production --non-interactive --no-wait', {
    stdio: 'inherit',
    cwd: process.cwd()
  });
  console.log('✅ Build iniciado!');
} catch (error) {
  console.log('❌ Erro:', error.message);
}
