# Backend Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["node", "src/server.js"]
