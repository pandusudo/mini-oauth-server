# Mini OAuth Server

A lightweight OAuth 2.0 style authorization server built with NestJS, Sequelize, PostgreSQL, and JWT.

This project demonstrates how to design and implement a custom OAuth flow from scratch, including client validation, authorization codes, token exchange, and protected resources. It’s intended as a **portfolio project** to showcase backend architecture, authentication flows, and database-driven auth systems.

---

## Features

- OAuth-style Authorization Code flow  
- Client ID & Client Secret validation  
- Authorization Code generation and verification  
- JWT-based Access Tokens  
- User authentication    
- Database migrations & seeders  
- Clean modular NestJS architecture  

---

## Tech Stack

- Framework: NestJS  
- ORM: Sequelize  
- Database: PostgreSQL (or any Sequelize-supported DB)  
- Authentication: JWT  
- Package Manager: pnpm  

---

## High-Level Flow

1. Client App redirects user to `/oauth/authorize`
2. User logs in
3. Server generates an **authorization code** and associates it with:
   - user
   - client
   - redirect URI
4. Client exchanges the code at `/oauth/token`
5. Server validates the code and client credentials
6. Server returns a **JWT access token**
7. Client uses the token to access protected APIs

---

## Getting Started

### 1. Create Environment (Update Database and JWT Variables)

```bash
$ cp .env.example .env
```

### 2. Migrate Database
```bash
$ pnpm dlx sequelize-cli db:migrate
$ pnpm dlx sequelize-cli db:seed:all
```

---
## How To Start Develop

```bash
$ pnpm run start
```

---
## Design Notes

- Authorization codes are persisted in database
- Codes are single-use
- JWT access tokens are short-lived
- Client credentials validated at token endpoint
- Sequelize handles model relationships
- No external OAuth providers used

---
## Future Improvements

- Refresh tokens
- PKCE
- Consent screen
- Scope permissions
- Rate limiting
- Token revocation
- OpenID Connect
- Improve security