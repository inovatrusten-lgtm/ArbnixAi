# ArbniX - AI-Powered Arbitrage Trading Platform

## Overview

ArbniX is a full-stack web application that simulates an AI-powered cryptocurrency arbitrage trading platform. The application features a modern React frontend with a Node.js/Express backend, using PostgreSQL for data persistence. The platform includes user authentication via Replit Auth, a dashboard for trading activities, wallet management, support messaging, and an admin panel for user management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state caching and synchronization
- **Styling**: Tailwind CSS with custom dark theme (primary: #00a3ff, background: #0b0e14, card: #11161d)
- **UI Components**: Radix UI primitives with shadcn/ui component library (New York style)
- **Build Tool**: Vite with path aliases (@/ for client/src, @shared/ for shared)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: REST endpoints defined in shared/routes.ts with Zod validation schemas
- **Authentication**: Replit Auth (OpenID Connect) with session storage in PostgreSQL
- **Session Management**: express-session with connect-pg-simple store

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema validation
- **Schema Location**: shared/schema.ts (shared between frontend and backend)
- **Migrations**: drizzle-kit with migrations stored in /migrations folder

### Key Data Models
1. **Users** (auth table): Stores Replit Auth user data (id, email, name, profile image)
2. **Profiles**: Extended user data (balances, role, referral code, trading stats)
3. **Messages**: Support chat messages between users and admins
4. **Sessions**: Authentication session storage

### Authentication Flow
- Uses Replit's OIDC provider for authentication
- Session-based auth with PostgreSQL session store
- Middleware `isAuthenticated` protects authenticated routes
- User profiles are auto-created on first login

### API Structure
Routes are defined declaratively in shared/routes.ts with path, method, and Zod schemas for type-safe API contracts:
- `/api/auth/user` - Get authenticated user
- `/api/user/profile-data` - Get/update user profile
- `/api/admin/*` - Admin endpoints for user management and support
- `/api/support/*` - Support messaging endpoints

### Build Process
- Development: Vite dev server with HMR proxied through Express
- Production: Vite builds client to dist/public, esbuild bundles server to dist/index.cjs
- Server dependencies are selectively bundled via allowlist to optimize cold starts

## External Dependencies

### Core Services
- **PostgreSQL Database**: Required, connection via DATABASE_URL environment variable
- **Replit Auth**: OIDC authentication provider (ISSUER_URL, REPL_ID environment variables)

### Key NPM Packages
- **drizzle-orm / drizzle-kit**: Database ORM and migration tooling
- **@tanstack/react-query**: Server state management
- **express-session / connect-pg-simple**: Session management
- **passport / openid-client**: Authentication handling
- **zod / drizzle-zod**: Schema validation
- **Radix UI**: Accessible UI component primitives

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- `SESSION_SECRET`: Secret for session encryption
- `REPL_ID`: Replit environment identifier (auto-set in Replit)
- `ISSUER_URL`: OIDC issuer (defaults to https://replit.com/oidc)