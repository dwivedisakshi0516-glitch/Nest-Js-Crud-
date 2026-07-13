# NestJS Production Starter

Production-ready NestJS starter using TypeScript, PostgreSQL, Redis, TypeORM, Swagger, validation, caching, and a clean modular architecture.

## Stack

- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- Redis
- Swagger/OpenAPI
- Jest
- class-validator
- class-transformer

## Features

- Clean architecture friendly module structure
- DTO-first request and response flow
- Global validation, exception handling, request IDs
- Response and logging interceptors
- Redis cache service with TTL and pattern invalidation
- Users module with repository/service/controller layers
- Swagger documentation generated from DTOs

## Setup

1. Copy `.env.example` to `.env`
2. Install dependencies
3. Run the app

```bash
npm install
npm run start:dev
```

## Docker

Start PostgreSQL, Redis, and the API with:

```bash
docker compose up --build
```

## Scripts

- `npm run build`
- `npm run start:dev`
- `npm run test`
- `npm run test:e2e`
- `npm run lint`

## API Docs

Swagger is available at `/docs` when the app is running.
