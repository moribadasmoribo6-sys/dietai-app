const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);
const fs = require('fs');

async function configureEAS() {
  console.log('⚙️ Configurando projeto EAS...');
  
  try {
    // Ler app.json atual
    const appJson = JSON.parse(fs.readFileSync('app.json', 'utf8'));
    
    // Adicionar configuração EAS
    if (!appJson.expo.extra) {
      appJson.expo.extra = {};
    }
    
    appJson.expo.extra.eas = {
      projectId: 'dietai-' + Date.now()
    };
    
    // Salvar app.json atualizado
    fs.writeFileSync('app.json', JSON.stringify(appJson, null, 2));
    
    console.log('✅ app.json configurado');
    
    // Criar eas.json se não existir
    const easConfig = {
      "cli": {
        "version": ">= 5.2.0"
      },
      "build": {
        "production": {
          "android": {
            "buildType": "app-bundle"
          }
        },
        "preview": {
          "android": {
            "buildType": "apk"
          }
        }
      }
    };
    
    if (!fs.existsSync('eas.json')) {
      fs.writeFileSync('eas.json', JSON.stringify(easConfig, null, 2));
      console.log('✅ eas.json criado');
    }
    
    console.log('✅ Projeto EAS configurado com sucesso!');
    return true;
    
  } catch (error) {
    console.error('❌ Erro:', error.message);
    return false;
  }
}

configureEAS();
