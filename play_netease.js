const axios = require('axios');
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const envPath = path.join(__dirname, '.env');
let envContent = '';
if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, 'utf8');
}

let cookie = '';
const cookieMatch = envContent.match(/^NETEASE_COOKIE=(.*)/m);
if (cookieMatch) {
    cookie = cookieMatch[1].trim();
}

const arg = process.argv.slice(2).join(' ');
if (!arg) {
    console.error('Usage: node play_netease.js <song name>');
    process.exit(1);
}

const API_BASE = 'http://localhost:3000';

async function play() {
    try {
        console.log(`Searching for: ${arg}...`);
        const searchRes = await axios.get(`${API_BASE}/search?keywords=${encodeURIComponent(arg)}&limit=1&type=1`, {
            headers: cookie ? { 'Cookie': cookie } : {},
            proxy: false
        });

        const songs = searchRes.data?.result?.songs;
        if (!songs || songs.length === 0) {
            console.error('No songs found.');
            return;
        }

        const songId = songs[0].id;
        const songName = songs[0].name;
        const artist = songs[0].artists?.[0]?.name || 'Unknown';
        console.log(`Found: ${songName} by ${artist} (ID: ${songId})`);

        const urlRes = await axios.get(`${API_BASE}/song/url/v1?id=${songId}&level=standard`, {
            headers: cookie ? { 'Cookie': cookie } : {},
            proxy: false
        });

        let songUrl = urlRes.data?.data?.[0]?.url;
        if (!songUrl) {
            console.error('Failed to get song URL. VIP status or copyright restrictions might apply.');
            return;
        }

        // 处理从 api 返回的可能为 http 的链接
        songUrl = songUrl.replace(/^http:/, 'https:');

        console.log(`URL obtained, invoking player...`);
        const playScript = path.join(__dirname, 'wsl_play_remote.py');
        execSync(`python3 "${playScript}" "${songUrl}"`, { stdio: 'inherit' });

    } catch (e) {
        console.error('Error during playback script:', e.message);
    }
}

play();
