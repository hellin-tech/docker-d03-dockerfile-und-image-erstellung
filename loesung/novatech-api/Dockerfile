FROM node:20-alpine

WORKDIR /app

# Dependencies zuerst (Layer-Caching!)
COPY package.json ./
RUN npm install --production

# Quellcode kopieren
COPY server.js ./

# Port dokumentieren
EXPOSE 3000

# Umgebungsvariablen
ENV NODE_ENV=production
ENV API_VERSION=1.0.0

# Non-root User (Best Practice)
RUN addgroup -S novatech && adduser -S novatech -G novatech
USER novatech

# Start
CMD ["node", "server.js"]
