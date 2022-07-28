FROM node:16.16.0 AS build-stage
WORKDIR /usr/src/app
COPY package.json ./
COPY yarn.lock ./
RUN yarn --ignore-engines
COPY . .
RUN yarn build

FROM nginx:alpine AS runner
COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html
