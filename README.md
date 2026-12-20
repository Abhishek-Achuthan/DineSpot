# DineSpot 🍽️

A full-stack restaurant management app. Add, view, edit, and delete restaurants through a clean UI backed by a REST API and a PostgreSQL database.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| HTTP Client | Axios |
| Frontend Validation | Zod |
| Backend | Node.js, Express 5, TypeScript |
| Backend Validation | Zod |
| ORM | Sequelize v7 |
| Database | PostgreSQL |

---

## Project Structure

```
DineSpot/
├── backend/
│   └── src/
│       ├── app.ts                  # Entry point — connects DB, starts server
│       ├── config/
│       │   └── database.ts         # Sequelize instance + DB connection
│       ├── domain/
│       │   └── RestaurantEntity.ts # Core entity interface (plain object)
│       ├── application/
│       │   ├── interfaces/         # Repository + service contracts
│       │   ├── services/           # Business logic (Create, Read, Update, Delete)
│       │   └── dtos/               # Data Transfer Objects
│       ├── infrastructure/
│       │   ├── models/             # Sequelize model (maps to DB table)
│       │   ├── repositories/       # DB queries via Sequelize
│       │   ├── controllers/        # Request handling + response formatting
│       │   ├── mappers/            # Model → Entity conversion
│       │   └── routes/             # Express route definitions
│       ├── validators/             # Zod schemas for request validation
│       └── container/              # Dependency wiring (repo → service → controller)
│
└── frontend/
    └── src/
        ├── api/                    # URL builders
        ├── config/                 # Axios instance setup
        ├── services/               # API call methods (RestaurantService)
        ├── hooks/                  # Custom React hooks (fetch, create, update, delete)
        ├── components/
        │   ├── pages/              # Dashboard (main view)
        │   ├── Table/              # Generic table component
        │   ├── modal/              # Add / Edit / Delete modals
        │   ├── pagination/         # Pagination controls
        │   └── EmptyState/         # Empty state UI
        ├── validators/             # Zod schemas for form validation
        └── types/                  # Shared TypeScript types
```

---

## How the Backend is Structured

The backend follows a layered architecture — each layer has one job and only talks to the layer directly below it.

```
Request
   │
   ▼
Router          (maps HTTP method + path to a controller method)
   │
   ▼
Controller      (validates input with Zod, calls the service, sends response)
   │
   ▼
Service         (business logic — no DB code here)
   │
   ▼
Repository      (Sequelize queries — the only place that touches the DB)
   │
   ▼
PostgreSQL
```

### Sequelize Model

Sequelize acts as the bridge between your TypeScript code and the PostgreSQL database. You define a model that describes the table structure, and Sequelize generates the SQL for you.

```ts
// The model describes the `restaurants` table
RestaurantModel.init({
  id:              INTEGER  (auto-increment primary key)
  restaurant_name: STRING   (not null)
  address:         STRING   (not null)
  contact:         STRING   (not null)
  createdAt:       DATE
  updatedAt:       DATE
}, { tableName: 'restaurants', timestamps: true })
```

On startup, `sequelize.sync()` checks if the table exists and creates it if it doesn't — no manual SQL needed.

### API Endpoints

Base path: `/api/restaurant`

| Method | Path | Description |
|---|---|---|
| `GET` | `/` | Get all restaurants (paginated, searchable) |
| `POST` | `/` | Create a new restaurant |
| `GET` | `/:id` | Get a single restaurant |
| `PATCH` | `/:id` | Update a restaurant |
| `DELETE` | `/:id` | Delete a restaurant |

Query params for listing: `?page=1&limit=5&query=pizza`

---

## How the Frontend Works

The frontend talks to the API through a simple layered setup:

```
Component
   │  calls hook
   ▼
Custom Hook     (useCreateHook, useUpdateHook, etc.)
   │  calls service
   ▼
RestaurantService   (wraps Axios calls)
   │
   ▼
Axios (apiClient)   → Backend API
```

Form data is validated with **Zod** before any API call is made. If validation fails, error messages appear under each field — no request is sent.

---

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL running locally (or a connection URI)

### Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
URI=postgresql://user:password@localhost:5432/dinespot
PORT=8080
```

Start the dev server:

```bash
npm run dev
```

The server starts on `http://localhost:8080`. On first run, Sequelize automatically creates the `restaurants` table.

### Frontend

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:8080/api/restaurant
```

Start the dev server:

```bash
npm run dev
```

---

## Features

- **List restaurants** with server-side pagination and live search
- **Add** a new restaurant via a modal form
- **Edit** restaurant details inline
- **Delete** with a confirmation modal
- **Empty state** shown when no results match
- **Form validation** on both frontend (Zod) and backend (Zod)
- **Debounced search** to avoid hammering the API on every keystroke
