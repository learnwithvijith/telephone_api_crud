# Telephone API

A simple Express.js and MongoDB backend API for storing telephone records with `name` and `phoneNumber`.

## Features

- Express.js REST API
- MongoDB with Mongoose
- Full CRUD for `/api/phones`
- CORS enabled for all domains
- Centralized error handling

## Requirements

- Node.js 18+
- MongoDB running locally or a remote MongoDB connection string

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your environment file:

   ```bash
   copy .env.example .env
   ```

3. Update `MONGODB_URI` in `.env` if needed.

## Run

- Development:

  ```bash
  npm run dev
  ```

- Production:

  ```bash
  npm start
  ```

The API runs on `http://localhost:5000` by default.

## API Endpoints

### Create phone

`POST /api/phones`

```json
{
  "name": "Alice",
  "phoneNumber": "+1-555-123-4567"
}
```

### Get all phones

`GET /api/phones`

### Get one phone

`GET /api/phones/:id`

### Update phone

`PUT /api/phones/:id`

```json
{
  "name": "Alice",
  "phoneNumber": "+1-555-999-0000"
}
```

### Delete phone

`DELETE /api/phones/:id`

## Response Notes

- `201` for successful create
- `200` for read, update, and delete
- `400` for invalid input or invalid MongoDB ID
- `404` when a record does not exist
- `500` for unexpected server errors
