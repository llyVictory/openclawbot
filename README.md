# OpenClaw NetEase Music Bot

这是一个基于 OpenClaw 的个人 AI 助手技能，允许通过飞书指令控制 PC 播放网易云音乐。

## 功能特点
- 飞书指令对接到 OpenClaw。
- 自动化网易云音乐搜索与播放。
- 支持 VIP 歌曲扫码登录授权。
- WSL 环境下远程调用 Windows 原生音频播放，确保蓝牙连接（如天猫精灵）稳定。

## 目录结构
- `netease_server.js`: 网易云 API 服务代理。
- `netease_login.js`: 扫码登录脚本。
- `play_netease.js`: 搜索并调用播放逻辑。
- `wsl_play_remote.py`: WSL 调用 Windows 播放器的桥梁。
- `.env`: 包含飞书 ID/Secret 和网易云 Cookie 的配置文件（本地存在，不提交 git）。

## 快速开始
1. 填入 `.env` 中的飞书配置。
2. 运行 `node netease_login.js` 扫码登录。
3. 启动网关：`openclaw gateway`。
4. 在飞书调教你的助手吧！
