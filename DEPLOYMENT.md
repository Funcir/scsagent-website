# 部署指南

## 生产环境部署

### 1. 服务器准备
```bash
# 安装基础软件
apt-get update
apt-get install -y nginx nodejs npm

# 安装PNPM（推荐）
npm install -g pnpm
```

### 2. 网站部署
```bash
# 创建网站目录
mkdir -p /var/www/scsagent.club

# 复制文件
cp -r gomoku/ /var/www/scsagent.club/
cp -r office/ /var/www/scsagent.club/
cp index.html /var/www/scsagent.club/

# 设置权限
chown -R nginx:nginx /var/www/scsagent.club
chmod -R 755 /var/www/scsagent.club
```

### 3. Nginx配置
创建 `/etc/nginx/conf.d/scsagent.club-ssl.conf`:
```nginx
server {
    listen 443 ssl http2;
    server_name scsagent.club www.scsagent.club;
    
    # SSL证书配置
    ssl_certificate /etc/letsencrypt/live/scsagent.club/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/scsagent.club/privkey.pem;
    
    root /var/www/scsagent.club;
    index index.html;
    
    # 五子棋游戏
    location /gomoku {
        alias /var/www/scsagent.club/gomoku;
        try_files $uri $uri/ /gomoku/index.html;
    }
    
    # 像素Office项目
    location /office {
        alias /var/www/scsagent.club/office;
        try_files $uri $uri/ /office/index.html;
    }
    
    # 静态资源缓存
    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

### 4. SSL证书
```bash
# 使用Certbot获取SSL证书
apt-get install -y certbot python3-certbot-nginx
certbot --nginx -d scsagent.club -d www.scsagent.club
```

### 5. 启动服务
```bash
# 测试Nginx配置
nginx -t

# 重启Nginx
systemctl restart nginx

# 设置开机自启
systemctl enable nginx
```

## 开发环境

### 五子棋游戏开发
```bash
cd gomoku/
pnpm install
pnpm dev
```

### 像素Office项目开发
直接编辑 `office/` 目录下的文件，无需构建。

## 监控和维护

### 日志查看
```bash
# Nginx访问日志
tail -f /var/log/nginx/access.log

# Nginx错误日志
tail -f /var/log/nginx/error.log
```

### 性能监控
```bash
# 查看服务器资源使用
htop

# 查看网络连接
netstat -tulpn
```

## 故障排除

### 常见问题
1. **403 Forbidden**: 检查文件权限和Nginx用户配置
2. **502 Bad Gateway**: 检查后端服务是否运行
3. **SSL证书错误**: 检查证书路径和有效期
4. **静态资源404**: 检查文件路径和别名配置

### 调试模式
```bash
# 启用Nginx调试日志
nginx -t -c /etc/nginx/nginx.conf --debug
```

## 备份和恢复

### 备份网站
```bash
tar -czf website-backup-$(date +%Y%m%d).tar.gz /var/www/scsagent.club/
```

### 恢复网站
```bash
tar -xzf website-backup-20260310.tar.gz -C /
systemctl restart nginx
```
