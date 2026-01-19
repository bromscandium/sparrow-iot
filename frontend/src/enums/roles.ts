export enum Role {
    USER = 'user',
    ADMIN = 'admin',
}

export const RoleLabels: Record<Role, string> = {
    [Role.USER]: 'User',
    [Role.ADMIN]: 'Administrator',
};
