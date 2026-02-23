import { z } from 'zod';

export const createNoteSchema = z.object( {
    title: z.string().min(1, 'Title is required'),
    content: z.string().min(1, 'Content is required')
})

export const updateNoteSchema = z.object( {
    title: z.string().min(1, 'Title is required').optional(),
    content: z.string().min(1, 'Content is required').optional()
})

export const noteIdParamSchema = z.object( {
    id: z.string()
})

export const notesSchema = z.object( {
    id: z.string(),
    title: z.string(),
    content: z.string()
})

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>;
export type NoteIdParam = z.infer<typeof noteIdParamSchema>;
export type Note = z.infer<typeof notesSchema>;