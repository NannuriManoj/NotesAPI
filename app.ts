import Fastify from 'fastify';
import notesRoutes from './routes/notes/index.js';

export function buildapp() {
    const app = Fastify({ logger: true });

    app.register(notesRoutes);
    return app;
}