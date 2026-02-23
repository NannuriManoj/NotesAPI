import type { FastifyRequest, FastifyReply } from "fastify";
import { createNoteSchema, updateNoteSchema, noteIdParamSchema } from "./schema.js";
import type { CreateNoteInput, UpdateNoteInput, NoteIdParam, Note } from "./schema.js";

let notes: Note[] = [];
let nextId = 1;

export async function createNoteHandler(
    request: FastifyRequest<{ Body: CreateNoteInput }>,
    reply: FastifyReply
) {
    const { title, content } = createNoteSchema.parse(request.body);
    const newNote: Note = {
        id: `${nextId++}`,
        title,
        content
    };
    notes.push(newNote);
    reply.status(201).send(newNote);
}

export async function getNotesHandler(
    request: FastifyRequest,
    reply: FastifyReply
) {
    reply.send(notes);
}

export async function getNoteByIdHandler(
    request: FastifyRequest<{ Params: NoteIdParam }>,
    reply: FastifyReply
) {
    const { id } = noteIdParamSchema.parse(request.params);
    const note = notes.find(n => n.id === id);
    if (!note) {
        return reply.status(404).send({ message: 'Note not found' });
    }
    reply.send(note);
}

export async function updateNoteHandler(
    request: FastifyRequest<{ Params: NoteIdParam; Body: UpdateNoteInput }>,
    reply: FastifyReply
) {
    const { id } = noteIdParamSchema.parse(request.params);
    const { title, content } = updateNoteSchema.parse(request.body);
    
    const noteIndex = notes.findIndex(n => n.id === id);
    if (noteIndex === -1) {
        return reply.status(404).send({ message: 'Note not found' });
    }

    const existingNote = notes[noteIndex];
    if(!existingNote) {
        return reply.status(404).send({ message: 'Note not found' });
    }
    
    const updatedNote = { 
        ...existingNote, 
        ...(title !== undefined && { title }), 
        ...(content !== undefined && { content })
    };
    notes[noteIndex] = updatedNote;
    reply.send(updatedNote);
}

export async function deleteNoteHandler(
    request: FastifyRequest<{ Params: NoteIdParam }>,
    reply: FastifyReply
) {
    const { id } = noteIdParamSchema.parse(request.params);
    const noteIndex = notes.findIndex(n => n.id === id);
    if (noteIndex === -1) {
        return reply.status(404).send({ message: 'Note not found' });
    }
    
    notes.splice(noteIndex, 1);
    reply.status(204).send();
}