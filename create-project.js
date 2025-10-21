const fetch = require('node-fetch');
const fs = require('fs');

async function createEASProject() {
  console.log('📱 Criando projeto EAS...');
  
  try {
    // Ler token salvo
    const statePath = require('path').join(require('os').homedir(), '.expo', 'state.json');
    const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
    const sessionSecret = state.auth.sessionSecret.id;
    
    // Criar projeto via API
    const response = await fetch('https://api.expo.dev/v2/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'expo-session': sessionSecret,
      },
      body: JSON.stringify({
        accountName: 'moribadas5000',
        projectName: 'dietai',
        privacy: 'public',
      }),
    });
    
    const data = await response.json();
    console.log('Resposta da API:', JSON.stringify(data, null, 2));
    
    if (data.id || data.data?.id) {
      const projectId = data.id || data.data.id;
      console.log('✅ Projeto criado! ID:', projectId);
      
      // Atualizar app.json com projectId
      const appJson = JSON.parse(fs.readFileSync('app.json', 'utf8'));
      if (!appJson.expo.extra) appJson.expo.extra = {};
      appJson.expo.extra.eas = { projectId };
      fs.writeFileSync('app.json', JSON.stringify(appJson, null, 2));
      
      return projectId;
    } else {
      console.log('⚠️ Projeto pode já existir ou precisa ser criado pelo CLI');
      return null;
    }
    
  } catch (error) {
    console.error('❌ Erro:', error.message);
    return null;
  }
}

createEASProject();
