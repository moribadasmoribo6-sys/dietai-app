const { spawn } = require('child_process');
const fs = require('fs');

async function startBuild() {
  console.log('🚀 Iniciando build do AAB...\n');
  
  // Configurar variáveis de ambiente
  const env = {
    ...process.env,
    EXPO_NO_TELEMETRY: '1',
    EAS_NO_VCS: '1',
    CI: '1'
  };
  
  // Executar build
  const build = spawn('eas', [
    'build',
    '--platform', 'android',
    '--profile', 'production',
    '--non-interactive',
    '--no-wait'
  ], { env, cwd: process.cwd() });
  
  build.stdout.on('data', (data) => {
    console.log(data.toString());
  });
  
  build.stderr.on('data', (data) => {
    console.error(data.toString());
  });
  
  build.on('close', (code) => {
    if (code === 0) {
      console.log('\n✅ Build iniciado com sucesso!');
    } else {
      console.log(`\n❌ Build falhou com código: ${code}`);
    }
  });
}

startBuild();
