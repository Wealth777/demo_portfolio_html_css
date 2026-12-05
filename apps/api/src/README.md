# Portfolio API

Node.js and Express API workspace. The initial server includes Helmet, CORS allow-listing, JSON body limits, request rate limiting, a health endpoint and MongoDB connection handling.

## Run

1. Copy `.env.example` to `.env` at the repository root.
2. Set `MONGODB_URI` and allowed client origins.
3. From the repository root run `npm install` and `npm run dev:api`.

The current API is a foundation. Admin authentication, content CRUD, contact enquiries, mail delivery, uploads and the Ollama assistant endpoints still need implementation before production use.
