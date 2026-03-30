# 1. Aşama: React Build
FROM node:18 AS build-stage
WORKDIR /app
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ .
RUN npm run build

# 2. Aşama: Nginx ile Sunma
FROM nginx:stable-alpine
COPY --from=build-stage /app/build /usr/share/nginx/html
COPY devops/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]