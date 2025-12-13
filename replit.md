# Capsule Wardrobe Builder

## Overview

A visual capsule wardrobe tool that lets users see outfit combinations by stacking clothing layers. The app provides an outfit builder for manually selecting pieces, an outfit generator that creates all viable combinations with smart filtering, and inventory management to track owned vs. needed items. Built with a modern, minimal aesthetic using React and Express.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing (pages: Builder, Generator, Inventory)
- **State Management**: React useState for local component state; TanStack Query available for server state
- **Styling**: Tailwind CSS v4 with custom CSS variables for a wardrobe-specific color palette (black, charcoal, navy, olive, forest, saffron, terracotta, wine)
- **UI Components**: shadcn/ui component library (New York style) with Radix UI primitives
- **Animations**: Framer Motion for smooth transitions

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful routes under `/api` prefix
- **Development**: Vite dev server with HMR proxied through Express
- **Build**: Custom esbuild script bundles server, Vite builds client to `dist/public`

### Data Layer
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Validation**: Zod schemas via drizzle-zod
- **Current Storage**: In-memory storage implementation (`MemStorage` class) with interface for easy database swap
- **Wardrobe Data**: Currently hardcoded in `client/src/lib/data.ts` as static TypeScript arrays

### Key Design Patterns
- **Monorepo Structure**: Single repo with `client/`, `server/`, and `shared/` directories
- **Path Aliases**: `@/` for client src, `@shared/` for shared code, `@assets/` for attached assets
- **Component Organization**: Feature-based folders under `components/` (outfit, layout, ui)
- **Smart Image Handling**: Canvas-based background removal and auto-cropping for AI-generated clothing images

### Outfit Generation Logic
The generator creates all possible outfit combinations across 5 layers (hat, layer, top, pants, shoes) while filtering out clashing color combinations:
- Navy on navy blocked
- Olive on olive blocked  
- Same color layer + top blocked

## External Dependencies

### Database
- **PostgreSQL**: Primary database via `@neondatabase/serverless` driver
- **Drizzle Kit**: Database migrations in `./migrations` directory
- **Connection**: Requires `DATABASE_URL` environment variable

### Third-Party Services
- Currently no external API integrations
- Session storage: `connect-pg-simple` for PostgreSQL-backed sessions (configured but not actively used)

### Asset Management
- AI-generated clothing images stored in `attached_assets/` directory
- Images referenced via Vite aliases and imported directly in components
- CSS `mix-blend-mode: darken` used for transparent background effect on white-background images