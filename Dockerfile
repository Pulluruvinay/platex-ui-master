FROM node:17-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4201

ENV NODE_OPTIONS=--max_old_space_size=4096

CMD ["node_modules/.bin/ng", "serve", "--host", "0.0.0.0", "--port", "4201", "--configuration", "development"]
