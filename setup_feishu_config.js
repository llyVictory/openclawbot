const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const envPath = path.join(__dirname, '.env');
const envContent = fs.readFileSync(envPath, 'utf8');

const env = {};
envContent.split('\n').forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
        env[match[1]] = match[2].trim();
    }
});

const appId = env.FEISHU_APP_ID;
const appSecret = env.FEISHU_APP_SECRET;

console.log('App ID:', appId);

try {
    execSync(`openclaw config set channels.feishu.appId "${appId}"`, { stdio: 'inherit' });
    execSync(`openclaw config set channels.feishu.appSecret "${appSecret}"`, { stdio: 'inherit' });
    execSync(`openclaw config set channels.feishu.enabled true`, { stdio: 'inherit' });
    execSync(`openclaw config set channels.feishu.connectionMode websocket`, { stdio: 'inherit' });
    console.log('Feishu configured successfully.');
} catch (e) {
    console.error('Error configuring OpenClaw:', e.message);
}
