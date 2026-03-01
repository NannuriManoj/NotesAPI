// src/routes/notes.routes.ts
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { authenticate } from '../middlewares/authenticate.js'
import { authorize } from '../middlewares/authorize.js'
import { createNoteSchema } from '../schemas/auth.schema.js'
import { notesController } from '../controllers/notes.controller.js'

export const notesRoutes = async (fastify: FastifyInstance) => {
    const zodFastify = fastify.withTypeProvider<ZodTypeProvider>();

  zodFastify.post('/notes', {
    schema: {
      body: createNoteSchema  // Validated before controller runs
    },
    preHandler: [authenticate]
  }, notesController.create)

  zodFastify.get('/notes/me', {
    preHandler: [authenticate]
  }, notesController.getMyNotes)

  // authenticate runs first → then authorize
  // Know WHO they are → then check WHAT they can do
  zodFastify.get('/notes/all', {
    preHandler: [authenticate, authorize('admin')]
  }, notesController.getAllNotes)

}