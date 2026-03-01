export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    role : 'admin' | 'user';
    createdAt: Date;
}

export interface Note {
    id: string;
    title: string;
    content: string;
    userId: string;
    createdAt: Date;
}

export interface AuthUser {
    id: string;
    email: string;
    role : 'admin' | 'user';
}