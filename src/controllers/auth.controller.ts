import type { FastifyRequest, FastifyReply } from "fastify";
import { authService } from "../services/auth.services.js";
import type { RegisterInput, LoginInput } from "../schemas/auth.schema.js";

export const authController = {
    register: async (request: FastifyRequest<{ Body: RegisterInput }>, reply: FastifyReply) => {
        try {
            // No parse() needed — Fastify already validated the body
            // request.body is already typed as RegisterInput
            const input = request.body;
            const user = await authService.register(input);
            reply.code(201).send(user);
        } catch (err) {
            reply.code(400).send({ error: err instanceof Error ? err.message : 'Registration failed' });
        }
    },

    login: async (request: FastifyRequest<{ Body: LoginInput }>, reply: FastifyReply) => {
        try {
            const input = request.body;
            const user = await authService.login(input);

            const token = await reply.jwtSign({
                id: user.id,
                email: user.email,
                role: user.role
            }, { expiresIn: '1h' });
            reply.code(200).send({ token });
        } catch (err) {
            reply.code(400).send({ error: err instanceof Error ? err.message : 'Login failed' });
        }
    }
}
