import type { FastifyRequest, FastifyReply } from "fastify";

export const authorize = (role: 'admin' | 'user') => {
    return async (request: FastifyRequest, reply: FastifyReply) => {
        const user = request.user as { role: string };

        if (user.role !== role) {
            reply.code(403).send({ error: 'Forbidden - insufficient permissions' });
        }
    }
}