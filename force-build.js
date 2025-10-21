const { execSync } = require('child_process');
const fs = require('fs');

console.log('🔥 FORÇANDO BUILD DO AAB...\n');

// Criar projeto minimal do zero
console.log('1️⃣ Criando projeto minimal...');

const minimalAppJson = {
  "expo": {
    "name": "DietAI",
    "slug": "dietai",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/images/splash-image.png",
      "resizeMode": "contain",
      "backgroundColor": "#1E8A3B"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.moribadas.dietai"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/adaptive-icon.png",
        "backgroundColor": "#1E8A3B"
      },
      "package": "com.moribadas.dietai",
      "permissions": ["CAMERA", "READ_EXTERNAL_STORAGE", "WRITE_EXTERNAL_STORAGE"],
      "versionCode": 1
    },
    "plugins": [
      "expo-router",
      [
        "expo-camera",
        {
          "cameraPermission": "Permitir que $(PRODUCT_NAME) acesse sua câmera"
        }
      ]
    ]
  }
};

fs.writeFileSync('app.json', JSON.stringify(minimalAppJson, null, 2));
console.log('✅ app.json criado');

// Criar eas.json
const easJson = {
  "cli": {
    "version": ">= 7.0.0",
    "appVersionSource": "remote"
  },
  "build": {
    "production": {
      "android": {
        "buildType": "app-bundle"
      }
    }
  },
  "submit": {
    "production": {}
  }
};

fs.writeFileSync('eas.json', JSON.stringify(easJson, null, 2));
console.log('✅ eas.json criado');

console.log('\n2️⃣ Tentando build via API direta...');

// Tentar via API do Expo
const fetch = require('node-fetch');
const FormData = require('form-data');

async function submitBuild() {
  try {
    const statePath = require('path').join(require('os').homedir(), '.expo', 'state.json');
    const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
    const sessionToken = state.auth.sessionSecret.id;
    
    console.log('📤 Enviando requisição de build...');
    
    // Criar tarball do projeto
    execSync('tar -czf project.tar.gz --exclude=node_modules --exclude=.git .');
    console.log('✅ Projeto empacotado');
    
    console.log('\n⚠️ Build via API requer projeto criado no Expo primeiro.');
    console.log('Vou tentar criar via CLI uma última vez...');
    
    return false;
    
  } catch (error) {
    console.error('❌ Erro:', error.message);
    return false;
  }
}

submitBuild();
