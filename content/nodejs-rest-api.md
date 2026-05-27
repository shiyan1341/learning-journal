---
title: "Building a REST API with Node.js and Express"
date: 2026-03-05
tags: ["Node.js", "Backend", "JavaScript"]
excerpt: "A step-by-step guide to building a clean, well-structured REST API using Node.js, Express, and best practices for routing and middleware."
---

## Project Setup

Start with a clean Node.js project:

```bash
mkdir my-api && cd my-api
npm init -y
npm install express
npm install -D typescript @types/express
```

## Basic Server Structure

```ts
import express from 'express'

const app = express()
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.listen(3000, () => {
  console.log('Server running on port 3000')
})
```

## Route Organization

Keep routes modular by feature:

```
routes/
  auth.ts
  users.ts
  posts.ts
```

```ts
// routes/users.ts
import { Router } from 'express'

const router = Router()

router.get('/', async (_req, res) => {
  const users = await getUsers()
  res.json(users)
})

router.get('/:id', async (req, res) => {
  const user = await getUserById(req.params.id)
  if (!user) return res.status(404).json({ error: 'Not found' })
  res.json(user)
})

export default router
```

## Middleware Pattern

```ts
function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization
  if (!token) return res.status(401).json({ error: 'Unauthorized' })
  // validate token...
  next()
}

app.use('/api/protected', authMiddleware)
```

## Error Handling

Centralized error handling keeps controllers clean:

```ts
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})
```

## Key Principles

- Keep routes thin — business logic belongs in services
- Use middleware for cross-cutting concerns (auth, logging, validation)
- Standardize error responses
- Validate input at the boundary
