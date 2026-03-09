## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

**Docker**

- **Build images and start services:**

```bash
docker compose build
docker compose up -d
```

- The frontend will be available at http://localhost:8080 and the backend at http://localhost:3000.

Files added for Docker:

- [backend/Dockerfile](backend/Dockerfile)
- [frontend/Dockerfile](frontend/Dockerfile)
- [docker-compose.yml](docker-compose.yml)
