# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js + Convex example application that demonstrates server-side rendering (SSR) with Convex backend integration.

## Key Technologies

- **Frontend**: Next.js 15.3.5 with App Router
- **Backend**: Convex 1.25.2 (Backend-as-a-Service)
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS v4
- **Package Manager**: pnpm

## Development Commands

```bash
# Install dependencies
pnpm install

# Start development server with Turbopack
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linting
pnpm lint

# Start Convex development
pnpm convex dev

# Deploy Convex functions
pnpm convex deploy
```

## Architecture Overview

### Convex Integration Pattern

1. **Client Provider** (`app/convex-client-provider.tsx`): Wraps the app with ConvexProvider for client-side data fetching
2. **SSR Implementation** (`app/page.tsx`): Uses `preloadQuery` for server-side data fetching
3. **Backend Functions** (`convex/` directory): Contains all Convex query and mutation functions

### Directory Structure

- `/app` - Next.js App Router pages and components
- `/convex` - Convex backend functions and schema
- `/convex/_generated` - Auto-generated Convex types (do not edit)
- `/public` - Static assets

## Convex Development

### Current Deployment
- **URL**: https://admired-skunk-409.convex.cloud
- **Project**: nextjs-convex-example

### Writing Convex Functions

Functions go in the `/convex` directory. Example pattern:

```typescript
// convex/tasks.ts
import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("tasks").collect();
  },
});
```

### Using Convex in Components

For client components:
```typescript
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const tasks = useQuery(api.tasks.get);
```

For server components with SSR:
```typescript
import { preloadQuery } from "convex/nextjs";
const preloadedTasks = await preloadQuery(api.tasks.get);
```

## Important Notes

- Always run `pnpm convex dev` alongside `pnpm dev` during development
- Convex generates types automatically - never edit files in `/convex/_generated/`
- The project uses path aliases: `@/*` maps to the root directory
- No testing framework is currently configured
- No ESLint/Prettier config files exist - Next.js defaults are used