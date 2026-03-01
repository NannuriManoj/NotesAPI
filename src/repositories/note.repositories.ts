import type { Note } from "../types/index.js";

const notes: Note[] = [];

export const NotesRepository = {

    create: (note: Note): Note => {
        notes.push(note);
        return note;
    },

    findById: (id: string): Note | undefined => {
        return notes.find(note => note.id === id);
    },
    
    findByUserId: (userId: string): Note[] => {
        return notes.filter(note => note.userId === userId);
    },

    findAll: (): Note[] => {
        return notes;
    }
};