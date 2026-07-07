# RRYO Technologies - Backend

Enterprise-grade Node.js + Express backend for AI-powered Lending Platform

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Cache**: Redis
- **Authentication**: JWT + OAuth
- **Queue**: Bull Queue
- **Logging**: Winston

## Features

- ✅ Role-Based Access Control (RBAC)
- ✅ JWT Authentication with Refresh Tokens
- ✅ Rate Limiting & DDoS Protection
- ✅ Comprehensive Audit Logging
- ✅ Error Handling & Validation
- ✅ Database Migrations
- ✅ Async Task Queue
- ✅ Real-time Notifications

## Project Structure

```
src/
  ├── controllers/     # Request handlers
  ├── services/        # Business logic
  ├── repositories/    # Data access layer
  ├── middlewares/     # Express middleware
  ├── routes/          # API routes
  ├── validators/      # Input validation schemas
  ├── config/          # Configuration files
  ├── utils/           # Helper utilities
  ├── types/           # TypeScript types
  ├── interfaces/      # TypeScript interfaces
  └── database/        # Database initialization
prisma/
  └── schema.prisma   # Database schema
```

## Installation

```bash
npm install
```

## Environment Setup

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Update environment variables in `.env.local`

## Database Setup

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database
npm run prisma:seed
```

## Development

```bash
npm run dev
```

## Build & Start

```bash
npm run build
npm start
```

## Deployment

### Docker

```bash
docker build -t rryo-backend .
docker run -p 3001:3001 --env-file .env.local rryo-backend
```

### Docker Compose

```bash
docker-compose up -d
```

## API Documentation

API documentation is available at `/api/docs` when server is running

## Testing

```bash
npm test
npm run test:watch
```

## License

Proprietary - RRYO Technologies
