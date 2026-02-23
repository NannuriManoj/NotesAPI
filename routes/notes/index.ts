import type { FastifyPluginAsync } from "fastify";
import { createNoteHandler, getNotesHandler, getNoteByIdHandler, updateNoteHandler, deleteNoteHandler } from "./handler.js";
import { de } from "zod/locales";

const notesRoutes: FastifyPluginAsync = async (app) => {
    app.post('/notes', createNoteHandler);
    app.get('/notes', getNotesHandler);
    app.get('/notes/:id', getNoteByIdHandler);
    app.put('/notes/:id', updateNoteHandler);
    app.delete('/notes/:id', deleteNoteHandler);
};

export default notesRoutes;