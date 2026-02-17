FROM node:20-alpine AS build
<<<<<<< HEAD

WORKDIR /app
COPY package*.json ./
COPY bun.lock ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

=======
WORKDIR /app
ENV CI=true
ENV NPM_CONFIG_AUDIT=false
ENV NPM_CONFIG_FUND=false
COPY package.json package-lock.json ./
RUN npm install --legacy-peer-deps --no-audit --no-fund
COPY . .
ENV VITE_API_URL=/api
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
