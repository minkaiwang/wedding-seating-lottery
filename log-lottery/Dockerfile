# 使用 Node 24 镜像（与 engines.node >=24 及 CI 保持一致）
FROM node:24-alpine AS builder

# 设置工作目录
WORKDIR /usr/src/app

# 先拷贝清单文件利用构建缓存
COPY package.json package-lock.json ./

# 安装依赖（与 CI 一致使用 npm ci）
RUN npm ci

# 拷贝源码并执行构建
COPY . .
RUN npm run build

# 使用 Nginx 镜像作为运行时镜像
FROM nginx:1.26

# 复制自定义 nginx 配置
COPY --from=0 /usr/src/app/dist /usr/share/nginx/html/log-lottery

# 创建自定义 nginx 配置
RUN echo "server {\
    listen 80;\
    server_name localhost;\
    location / {\
        return 301 /log-lottery/;\
    }\
    location /log-lottery {\
        alias /usr/share/nginx/html/log-lottery;\
        index index.html index.htm;\
        try_files \$uri \$uri/ /log-lottery/index.html;\
    }\
}" > /etc/nginx/conf.d/default.conf

# 暴露容器的 80 端口
EXPOSE 80

# Nginx 会在容器启动时自动运行，无需手动设置 CMD