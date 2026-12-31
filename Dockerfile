FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package.json server.js ./
COPY public ./public
EXPOSE 3000
CMD ["npm","start"]
