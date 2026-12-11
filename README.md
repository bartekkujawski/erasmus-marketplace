# Erasmus Marketplace

A marketplace where exchange students leaving Tarragona sell furniture, kitchenware, bikes and electronics to newcomers.

Angular client, Node.js + Express API in TypeScript, MongoDB with Mongoose.

## Run with Docker

```sh
docker-compose up --build
```

Open http://localhost:8080. nginx serves the client and proxies `/api` and `/uploads` to the API.

## Run for development

Start MongoDB on `localhost:27017`, then:

```sh
cp .env.example .env
cd server && npm install && npm run dev
cd client && npm install && npm start
```

Open http://localhost:4200. The Angular dev proxy forwards `/api` and `/uploads` to the API on port 3000.

## Environment

| Variable | Meaning |
|---|---|
| `PORT` | API port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret for signing tokens |
| `UPLOAD_DIR` | Folder for uploaded photos |

## API

Every error has the shape `{ "error": { "code": "...", "message": "..." } }`.

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | no | Create an account (`name`, `email`, `password`) |
| POST | `/api/auth/login` | no | Returns `{ token, user: { id, name, email } }` |
