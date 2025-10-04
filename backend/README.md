## Companies API (Node.js + Express + MongoDB)

### Setup
- Copy `.env.example` to `.env` and set `MONGODB_URI`.
- Install deps: `npm install`
- Run dev: `npm run dev`

### Endpoints
- `GET /health`
- `GET /api/companies` with filters:
  - `q` or `search`: text search across name, industry, location, description
  - `industry`, `location`, `name`: partial match
  - `size`, `foundedYear`: exact or ranges via `minSize`, `maxSize`, `foundedYear[gte]`, `foundedYear[lte]`
  - `page`, `limit`, `sort`
- `POST /api/companies`
- `GET /api/companies/:id`
- `PATCH /api/companies/:id`
- `DELETE /api/companies/:id`

### Scripts
- `npm run dev`: start with nodemon
- `npm start`: start server

## Companies API (Node.js + Express + MongoDB)

### Setup

1. Copy `env.example` to `.env` and update values.
2. Install dependencies (already included in this folder):
   - `npm install`
3. Run in development:
   - `npm run dev`
4. Build and run production:
   - `npm run build && npm start`

### Environment

Required variables:

```
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/companies_db
```

### Endpoints

- `GET /health`
- `GET /api/companies` with filters: `q`, `name`, `industry`, `location`, `size`, `foundedYear`, `minSize`, `maxSize`, `foundedYear[gte]`, `foundedYear[lte]`, `page`, `limit`, `sort`
- `POST /api/companies`
- `GET /api/companies/:id`
- `PATCH /api/companies/:id`
- `DELETE /api/companies/:id`


