export type UserRole = 'user' | 'editor' | 'admin';

export interface User {
    id: string;
    name: string;
    email: string;
    isActive: boolean;
    role: UserRole;
}

export interface UserMutation {
    name: string;
    email: string;
    isActive: boolean;
    role: string;
}