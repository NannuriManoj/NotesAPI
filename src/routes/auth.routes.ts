// src/routes/auth.routes.ts
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { authController } from '../controllers/auth.controller.js'
import { registerSchema, loginSchema } from '../schemas/auth.schema.js'

export const authRoutes = async (fastify: FastifyInstance) => {
    const zodFastify = fastify.withTypeProvider<ZodTypeProvider>();

  zodFastify.post('/auth/register', {
    schema: {
      body: registerSchema  // Fastify validates automatically before controller runs
    }
  }, authController.register)

  zodFastify.post('/auth/login', {
    schema: {
      body: loginSchema     // Invalid body → rejected here, never reaches controller
    }
  }, authController.login)

}