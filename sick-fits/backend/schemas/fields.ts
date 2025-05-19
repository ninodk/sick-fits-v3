import { checkbox } from '@keystone-next/fields';

export const permissionFields = {
  canManageProducts: checkbox({
    defaultValue: false,
    label: 'User can Update and delete any product',
  }),
  canSeeOtherUsers: checkbox({
    defaultValue: false,
    label: 'User can query other users',
  }),
  canManageUsers: checkbox({
    defaultValue: false,
    label: 'User can Edit other users',
  }),
  canManageRoles: checkbox({
    defaultValue: false,
    label: 'User can CRUD roles',
  }),
  canManageCart: checkbox({
    defaultValue: false,
    label: 'User can see and manage cart and cart items',
  }),
  canManageOrders: checkbox({
    defaultValue: false,
    label: 'User can see and manage orders',
  }),
};

// Permission type is being made base on the key (keyof) and type (typeof) of the permission fields
export type Permission = keyof typeof permissionFields;

/**
 * Exporting our permissions
 *    Object.keys returns us an array of all the keys (of type permissions)
 *        In this case: [canManageProducts, canSeeOtherUsers, ...]
 *  We interpolate this into our User Session information
 */
export const permissionsList: Permission[] = Object.keys(
  permissionFields
) as Permission[];
