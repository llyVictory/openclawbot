import os
import subprocess
import argparse

def play_audio(url):
    """
    通过 PowerShell 调用 Windows 原生机制播放音频 URL
    """
    print(f"正在准备播放: {url}")
    
    # 构建能在 cmd/powershell 执行的命令
    # 注意这里使用了 .NET 的 System.Media.SoundPlayer，它只支持 .wav 格式
    # 如果是 mp3，通常需要调用系统默认播放器或者更复杂的库
    # 作为基础测试，我们先尝试最简单的“让系统默认应用打开一个媒体链接”
    
    # 在 WSL 中，可以直接使用 `wscript.exe` 或 `cmd.exe /c start` 来调用主机应用
    # 这里通过 start 命令让 Windows 选择默认播放器（比如 Edge 或 Groove）打开 URL
    cmd = f'cmd.exe /c start "" "{url}"'
    
    print(f"执行命令: {cmd}")
    try:
        subprocess.run(cmd, shell=True, check=True)
        print("已向主机发送播放指令。")
    except subprocess.CalledProcessError as e:
        print(f"播放指令发送失败: {e}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="WSL 调用 Windows 播放音频")
    parser.add_argument("url", help="要播放的音频 URL (支持 http/https)")
    args = parser.parse_args()
    
    play_audio(args.url)
