import type { FastifyRequest, FastifyReply } from 'fastify'
import { NotesRepository } from '../repositories/note.repositories.js'
import type { AuthUser } from '../types/index.js'
import type { CreateNoteInput } from '../schemas/auth.schema.js'
import { randomUUID } from 'crypto'

export const notesController = {

  create: async (
    request: FastifyRequest,
    reply: FastifyReply
  ) => {
    const user = request.user as AuthUser
    const body = request.body as CreateNoteInput

    // request.body is already validated and typed as CreateNoteInput
    const note = NotesRepository.create({
      id: randomUUID(),
      title: body.title,
      content: body.content,
      userId: user.id,
      createdAt: new Date()
    })

    reply.code(201).send({ note })
  },

  getMyNotes: async (
    request: FastifyRequest,
    reply: FastifyReply
  ) => {
    const user = request.user as AuthUser
    const notes = NotesRepository.findByUserId(user.id)
    reply.send({ notes })
  },

  getAllNotes: async (
    request: FastifyRequest,
    reply: FastifyReply
  ) => {
    const notes = NotesRepository.findAll()
    reply.send({ notes })
  }

}