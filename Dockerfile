FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY src ./src
COPY dist ./dist
ENV PORT=3000
EXPOSE 3000
USER node
HEALTHCHECK --interval=10s --timeout=3s CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "src/server.js"]
