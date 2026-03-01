import bcrypt from 'bcrypt';
import { userRepository } from '../repositories/user.repositories.js';
import type { RegisterInput, LoginInput } from '../schemas/auth.schema.js';
import { randomUUID } from 'crypto';

const DUMMY_HASH = await bcrypt.hash('dummy_password', 10);

export const authService = {

    register: async (input: RegisterInput) => {
        const exisiting = userRepository.findByEmail(input.email);
        if (exisiting) {
            throw new Error('Email already in use');
        }

        const hashedPassword = await bcrypt.hash(input.password, 10);
        const user = userRepository.create({
            id: randomUUID(),
            name: input.name,
            email: input.email,
            password: hashedPassword,
            role: 'user',
            createdAt: new Date()
        })

        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    },

    login: async (input: LoginInput) => {
        const user = userRepository.findByEmail(input.email);

        const hash = user?.password ?? DUMMY_HASH;
        const isValid = await bcrypt.compare(input.password, hash);

        if (!isValid || !user) {
            throw new Error('Invalid email or password');
        }

        return {
            id: user.id,
            email: user.email,
            role: user.role
        }
    }
}
