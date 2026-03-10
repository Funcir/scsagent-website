#!/usr/bin/env python3
"""
简单的HTTP服务器，用于测试像素Office项目
"""

import http.server
import socketserver
import os
import sys

# 设置端口
PORT = 8080

# 切换到项目目录
os.chdir(os.path.dirname(os.path.abspath(__file__)))

# 创建自定义请求处理器
class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # 添加CORS头
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()
    
    def log_message(self, format, *args):
        # 简化日志输出
        sys.stderr.write(f"[HTTP] {self.address_string()} - {format % args}\n")

# 启动服务器
with socketserver.TCPServer(("", PORT), CustomHandler) as httpd:
    print("=" * 60)
    print("🚀 像素Office项目测试服务器")
    print("=" * 60)
    print(f"📁 项目目录: {os.getcwd()}")
    print(f"🌐 访问地址: http://localhost:{PORT}")
    print(f"📄 主页面: http://localhost:{PORT}/index.html")
    print("=" * 60)
    print("按 Ctrl+C 停止服务器")
    print("=" * 60)
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n👋 服务器已停止")
        httpd.shutdown()