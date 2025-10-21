const fetch = require('node-fetch');
const fs = require('fs');
const os = require('os');
const path = require('path');

async function createProjectViaWeb() {
  console.log('🌐 Criando projeto via API Web...\n');
  
  try {
    // Ler token
    const statePath = path.join(os.homedir(), '.expo', 'state.json');
    const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
    const sessionToken = state.auth.sessionSecret.id;
    
    console.log('✅ Token encontrado');
    console.log('📤 Criando projeto "dietai"...\n');
    
    // Criar projeto via GraphQL
    const query = `
      mutation CreateApp($appInput: AppInput!) {
        app {
          createApp(appInput: $appInput) {
            id
            name
            fullName
            slug
          }
        }
      }
    `;
    
    const variables = {
      appInput: {
        accountId: "moribadas5000",
        projectName: "dietai",
        privacy: "PUBLIC"
      }
    };
    
    const response = await fetch('https://api.expo.dev/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'expo-session': sessionToken,
      },
      body: JSON.stringify({ query, variables })
    });
    
    const result = await response.json();
    console.log('📦 Resposta da API:', JSON.stringify(result, null, 2));
    
    if (result.data?.app?.createApp?.id) {
      const projectId = result.data.app.createApp.id;
      console.log('\n✅ PROJETO CRIADO!');
      console.log('📱 ID:', projectId);
      
      // Atualizar app.json
      const appJson = JSON.parse(fs.readFileSync('app.json', 'utf8'));
      if (!appJson.expo.extra) appJson.expo.extra = {};
      appJson.expo.extra.eas = { projectId };
      fs.writeFileSync('app.json', JSON.stringify(appJson, null, 2));
      
      console.log('✅ app.json atualizado');
      console.log('\n🚀 Agora pode executar: eas build --platform android\n');
      
      return projectId;
    } else if (result.errors) {
      console.log('❌ Erros:', result.errors);
      return null;
    }
    
  } catch (error) {
    console.error('❌ Erro:', error.message);
    return null;
  }
}

createProjectViaWeb();
