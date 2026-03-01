// src/types/fastify.d.ts

import '@fastify/jwt'

declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: {
      id: string
      email: string
      role: 'user' | 'admin'
    }
    user: {
      id: string
      email: string
      role: 'user' | 'admin'
    }
  }
}