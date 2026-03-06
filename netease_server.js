const { serveNcmApi } = require('NeteaseCloudMusicApi');

serveNcmApi({
    port: 3000,
}).then(() => {
    console.log('Netease Cloud Music API Wrapper is running with full endpoints on port 3000!');
}).catch((err) => {
    console.error('Failed to start Netease Cloud Music API:', err);
});
