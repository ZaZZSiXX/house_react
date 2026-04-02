FROM node:20-alpine

WORKDIR /app

# Instalamos Vite de forma global para evitar el error "not found"
RUN npm install -g vite

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]