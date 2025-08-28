# Instantly AI - AI-Powered Email Assistant

Instantly AI is a full-stack application that enables users to compose, classify, and manage emails with AI assistance.  
It combines a **Fastify + Knex (SQLite)** backend with a **Next.js (App Router) + React Query + MUI** frontend, following senior-level engineering practices.

---

## 🚀 Features

- 📧 Compose emails with AI assistance (Sales / Follow-up classification).
- 🤖 Dynamic AI routing: Sales prompts use **GPT-5**, follow-ups use **GPT-4o-mini**.
- 🔄 React Query for data fetching, caching, and synchronization.
- 🎨 Fully styled with **Material UI (MUI)**.
- 🔒 Backend with Fastify, Knex migrations, Zod schemas, and Swagger API docs.
- 📂 Modular and scalable folder structure with clean separation of concerns.

---

## 📂 Folder Structure

```
test-instantly-ai/
├── backend/
│   ├── migrations/        # Knex migrations
│   ├── seeds/             # Database seed data
│   ├── src/
│   │   ├── controllers/   # Fastify controllers
│   │   ├── routes/        # Fastify routes
│   │   ├── services/      # Business logic + AI integration
│   │   ├── schemas/       # Zod schemas for validation
│   │   ├── plugins/       # Fastify plugins (db, env, security)
│   │   ├── utils/         # Utility functions
│   │   └── app.js         # App entrypoint
│   ├── knexfile.js        # Knex config
│   └── .env               # Environment variables
│
├── frontend/
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── app/           # Next.js App Router
│   │   ├── components/    # Reusable UI components
│   │   ├── hooks/         # Custom React hooks (React Query)
│   │   ├── services/      # Axios API client + services
│   │   └── styles/        # Global styles
│   ├── .env.local         # Frontend environment variables
│   └── next.config.mjs    # Next.js config
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/test-instantly-ai.git
cd test-instantly-ai
```

### 2️⃣ Backend setup

```bash
cd backend
yarn install

# Run migrations
yarn knex migrate:latest

# Run seed data
yarn knex seed:run

# Start backend
yarn dev
```

### 3️⃣ Frontend setup

```bash
cd frontend
yarn install

# Run frontend
yarn dev
```

---

### Running Project from Root Directory

We are using concurrently, so its easy to start both of the projects from the root directory

```bash
#AUTOMATICALLY START THE FRONTEND AND BACKEND
yarn dev
```

---

## 🔑 Environment Variables

### Backend (`backend/.env`)

```
PORT=3001
NODE_ENV=development
OPENAI_API_KEY=your-openai-api-key
DATABASE_FILE=./dev.sqlite3
```

### Frontend (`frontend/.env.local`)

```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

---

## 📸 Screenshots

### Dashboard - Email List & Viewer

![Dashboard](./screenshots/dashboard.png)

### AI Email Composer

![Email Composer](./screenshots/compose-email.png)

---

## 🛠️ Optimizations Implemented

- ✅ **Zod Validation** for all input/output schemas.
- ✅ **Swagger API Docs** for backend.
- ✅ **React Query + Axios** for data fetching.
- ✅ **Dynamic token allocation** to optimize OpenAI costs.
- ✅ **Server Components in Next.js** to reduce client bundle size.
- ✅ **Database indexing** for optimized queries.
- ✅ **Fallback mock AI generation** when API quota is exceeded.

---

## 🧑‍💻 Tech Stack

- **Backend**: Fastify, Knex, SQLite, Zod, Swagger
- **Frontend**: Next.js (App Router), React Query, Axios, MUI
- **AI**: OpenAI GPT-5 / GPT-4o-mini

---

## 🚦 Running the Project

- Start backend on [http://localhost:3001](http://localhost:3001)
- Start frontend on [http://localhost:3000](http://localhost:3000)
- Swagger Docs at [http://localhost:3001/docs](http://localhost:3001/docs)

---

## 📌 Notes

- Requires **OpenAI API Key** with billing enabled.
- ChatGPT Plus subscription ≠ API access — API credits must be set up separately.

---

## 🤝 Contributing

Pull requests are welcome!

---

## 📜 License

MIT License © 2025 Instantly AI
