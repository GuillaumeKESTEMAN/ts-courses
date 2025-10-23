const PermissionsType = {
  read: "read",
  write: "write",
  delete: "delete"
} as const;

type PermissionType = keyof typeof PermissionsType;

const Roles = {
	admin: 'admin',
	editor: 'editor',
	viewer: 'viewer',
} as const;

type Role = keyof typeof Roles;

const roles: Record<Role, PermissionType[]> = {
	admin: ['read', 'write', 'delete'],
	editor: ['read', 'write'],
	viewer: ['read'],
} as const;

const hasPermission = (role: Role, permission: PermissionType): boolean => {
  return roles[role]?.includes(permission) ?? false;
};
