const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

// Gerar UUID válido
const projectId = uuidv4();
console.log('📱 Project ID gerado:', projectId);

// Atualizar app.json
const appJson = JSON.parse(fs.readFileSync('app.json', 'utf8'));

if (!appJson.expo.extra) {
  appJson.expo.extra = {};
}

appJson.expo.extra.eas = {
  projectId: projectId
};

// Salvar
fs.writeFileSync('app.json', JSON.stringify(appJson, null, 2));
console.log('✅ app.json atualizado com projectId válido');
