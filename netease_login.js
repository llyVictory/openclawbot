// qrcode_login.js
// 这是一个帮助你通过网易云音乐扫码登录的脚本
const axios = require('axios');
const qrcode = require('qrcode-terminal'); // 需要安装 qrcode-terminal: npm i qrcode-terminal

const API_BASE = 'http://localhost:3000'; // NeteaseCloudMusicApi 跑在本机 的端口

async function checkStatus(key) {
    const res = await axios.get(`${API_BASE}/login/qr/check?key=${key}&timestamp=${Date.now()}`);
    return res.data;
}

async function login() {
    try {
        console.log('1. 获取登录扫码 Key...');
        const keyRes = await axios.get(`${API_BASE}/login/qr/key?timestamp=${Date.now()}`);
        const unikey = keyRes.data.data.unikey;

        console.log('2. 生成二维码...');
        const qrRes = await axios.get(`${API_BASE}/login/qr/create?key=${unikey}&qrimg=true&timestamp=${Date.now()}`);
        const qrurl = qrRes.data.data.qrurl;

        // 在终端打印二维码，你需要用网易云音乐APP扫码
        qrcode.generate(qrurl, { small: true });
        console.log('请使用【网易云音乐APP】扫描上方二维码登录');

        console.log('3. 等待扫码...');
        let timer = setInterval(async () => {
            const statusRes = await checkStatus(unikey);

            if (statusRes.code === 800) {
                console.log('二维码已过期, 请重新运行本脚本');
                clearInterval(timer);
            }
            if (statusRes.code === 803) {
                // 扫码成功，获取到了 cookie
                console.log('授权登录成功!');
                console.log('你的 Cookie 如下:');
                console.log('----------------------------------------------------');
                console.log(statusRes.cookie);
                console.log('----------------------------------------------------');

                // 自动保存到 .env 文件
                const fs = require('fs');
                const envPath = require('path').join(__dirname, '.env');
                let envContent = '';
                if (fs.existsSync(envPath)) {
                    envContent = fs.readFileSync(envPath, 'utf8');
                }

                // 去除可能已经存在的 NETEASE_COOKIE 行
                envContent = envContent.split('\n').filter(line => !line.startsWith('NETEASE_COOKIE=')).join('\n');
                // 追加新的
                if (envContent.length > 0 && !envContent.endsWith('\n')) {
                    envContent += '\n';
                }
                envContent += `NETEASE_COOKIE=${statusRes.cookie}\n`;
                fs.writeFileSync(envPath, envContent);
                console.log('✅ Cookie 已经成功自动保存到当前目录的 .env 文件中了！');

                clearInterval(timer);
            }
        }, 3000); // 每3秒轮询一次状态

    } catch (error) {
        console.error('出错了:', error.message);
    }
}

login();
