export type UserRole = "BUYER" | "SELLER" | "ADMIN";

export interface User {
    id: string;
    email: string;
    role: UserRole;
}

