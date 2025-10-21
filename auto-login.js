const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

async function loginToExpo() {
  const email = 'moribadasmoribo0@gmail.com';
  const password = '@Moribadas500';
  
  console.log('🔐 Tentando login no Expo...');
  
  try {
    // Tentar login via API
    const fetch = require('node-fetch');
    
    const response = await fetch('https://exp.host/--/api/v2/auth/loginAsync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: email,
        password: password,
      }),
    });
    
    const data = await response.json();
    
    if (data.data && data.data.sessionSecret) {
      console.log('✅ Login bem-sucedido!');
      console.log('Session Token:', data.data.sessionSecret);
      
      // Salvar token
      const fs = require('fs');
      const os = require('os');
      const path = require('path');
      
      const expoDir = path.join(os.homedir(), '.expo');
      if (!fs.existsSync(expoDir)) {
        fs.mkdirSync(expoDir, { recursive: true });
      }
      
      const authFile = path.join(expoDir, 'state.json');
      fs.writeFileSync(authFile, JSON.stringify({
        auth: {
          sessionSecret: data.data.sessionSecret,
          userId: data.data.userId,
          username: data.data.username,
        }
      }));
      
      console.log('✅ Token salvo com sucesso!');
      return true;
    } else {
      console.error('❌ Erro no login:', data);
      return false;
    }
  } catch (error) {
    console.error('❌ Erro:', error.message);
    return false;
  }
}

loginToExpo();
