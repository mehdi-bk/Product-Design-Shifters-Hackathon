FROM node:18-bullseye-slim

WORKDIR /usr/src/app

# Install production dependencies
COPY package.json ./
RUN npm install --production

# Install Postgres client so we can wait for the DB to be ready
RUN apt-get update && apt-get install -y postgresql-client && rm -rf /var/lib/apt/lists/*

# Copy app files
COPY . .

# Generate Prisma client after schema and node_modules are present
RUN npx prisma generate || true

# Copy entrypoint script and make executable
COPY docker-entrypoint.sh ./docker-entrypoint.sh
# Normalize line endings to avoid CRLF issues on Linux
RUN sed -i 's/\r$//' ./docker-entrypoint.sh
RUN chmod +x ./docker-entrypoint.sh

ENV PORT=3000
EXPOSE 3000

ENTRYPOINT ["/usr/src/app/docker-entrypoint.sh"]
CMD ["node", "index.js"]
