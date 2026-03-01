import type { User } from "../types/index.js";

const users: User[] = [];

export const userRepository = {
    findByEmail: (email: string): User | undefined => {
        return users.find(user => user.email === email);
    },

    findById: (id: string): User | undefined => {
        return users.find(user => user.id === id);
    },

    create: (user: User): User => {
        users.push(user);
        return user;
    },

    findAll: (): User[] => {
        return users;
    }

};