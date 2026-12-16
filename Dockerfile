FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS runtime
ENV GATEWAY_URL=http://healthcare-gateway:8080
ENV NGINX_ENVSUBST_FILTER=^GATEWAY_URL$
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist/healthcare-portal/browser /usr/share/nginx/html
RUN printf '%s\n' 'window.__HEALTHCARE_API_BASE_URL__ = "";' > /usr/share/nginx/html/runtime-config.js
EXPOSE 80
