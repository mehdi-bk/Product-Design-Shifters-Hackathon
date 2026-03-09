FROM node:18-alpine AS build
WORKDIR /app

# Copy package files first to leverage cache
COPY package.json package-lock.json* ./

# Install deps; allow legacy peer deps and install react/react-dom to satisfy build
RUN npm install --legacy-peer-deps
RUN npm install react@18.3.1 react-dom@18.3.1 --save

# Copy source and build
COPY . .
RUN npm run build

FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
