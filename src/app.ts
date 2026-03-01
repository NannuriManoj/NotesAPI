// src/app.ts
import Fastify from 'fastify'
import jwt from '@fastify/jwt'
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod'
import { authRoutes } from './routes/auth.routes.js'
import { notesRoutes } from './routes/notes.routes.js'

export function buildApp() {
  const app = Fastify({ logger: true })

  app.setValidatorCompiler(validatorCompiler)
  app.setSerializerCompiler(serializerCompiler)
  // ── Register JWT plugin
app.register(jwt, {
  secret: process.env.JWT_SECRET || 'fallback-secret'
})

  // ── Register Routes
  app.register(authRoutes)
  app.register(notesRoutes)

  return app
}