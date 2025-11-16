# BigBrick Agents Guide

## Commands

- `bun run dev` - Start both Next.js (turbopack) and Convex dev servers
- `bun run dev:next` - Start Next.js only
- `bun run dev:convex` - Start Convex only
- `bun run build` - Build for production (turbopack)
- `bun run lint` - Run ESLint
- `bun run format` - Format with Prettier
- No test commands configured

## Architecture

- **Frontend**: Next.js 16 + React + TypeScript + Tailwind CSS + Radix UI
- **Backend**: Convex (serverless functions, real-time DB)
- **Auth**: Better Auth with role-based access
- **Database**: Convex tables (partner, service) with predefined enums
- **Key dirs**: `app/` (routes), `convex/` (backend), `components/`, `lib/` (utils)

## Code Style

- **TypeScript**: Strict mode, path aliases `@/*`
- **Formatting**: Prettier (tabs, double quotes, no semicolons, 100 width)
- **Linting**: ESLint + perfectionist (natural import sorting)
- **Naming**: PascalCase components, camelCase functions, snake_case data
- **Imports**: External → internal, sorted naturally
- **Errors**: `ConvexError` for custom errors, standard Error for auth

## Convex Guidelines

### Functions

- **New syntax**: Use `query`, `mutation`, `action` with args/returns validators
- **HTTP endpoints**: Use `httpAction` decorator in `convex/http.ts`
- **Validators**: Always include `args` and `returns` validators (use `v.null()` for no return)
- **Registration**: `query`/`mutation`/`action` for public, `internal*` for private
- **Calling**: Use `ctx.runQuery`/`ctx.runMutation`/`ctx.runAction` with function references
- **References**: `api.file.function` for public, `internal.file.function` for private

### Database

- **Queries**: Use `withIndex` instead of `filter`, no `.delete()` method
- **Mutations**: Use `ctx.db.patch` for updates, `ctx.db.replace` for full replacement
- **Schema**: Define in `convex/schema.ts`, include all index fields in index names
- **Types**: Use `Id<'table'>` for document IDs, strict typing required
- **System fields**: Convex auto-creates `_id` (Id<'table'>) and `_creationTime` (number) on all tables

### Actions

- **Node.js**: Add `"use node";` at top for Node modules
- **Database**: Never use `ctx.db` in actions
- **Async**: Actions are for external APIs, scheduled work, etc.

### File Storage

- **Storage**: Use `ctx.storage` for files, `ctx.storage.getUrl()` for URLs
- **Metadata**: Query `_storage` system table for file metadata

### Advanced Features

- **Pagination**: Use `paginationOptsValidator` and `.paginate()` method
- **Full-text search**: Use `withSearchIndex` and `.search()` method
- **Scheduling**: Use `crons.interval` or `crons.cron` with function references
