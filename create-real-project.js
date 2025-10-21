const { exec } = require('child_process');
const fs = require('fs');

// Remover projectId temporário
console.log('🔧 Removendo projectId temporário...');

const appJson = JSON.parse(fs.readFileSync('app.json', 'utf8'));
delete appJson.expo.extra;
fs.writeFileSync('app.json', JSON.stringify(appJson, null, 2));

console.log('✅ Pronto para criar projeto real');
console.log('\n📝 Execute agora:');
console.log('eas init --id');
console.log('\nIsso vai criar um projeto real no Expo.');
