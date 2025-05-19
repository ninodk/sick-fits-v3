import { text, password, relationship } from '@keystone-next/fields';
import { list } from '@keystone-next/keystone/schema';
import { permissions, rules } from '../access';
/**
 * About this file: creating our User datatype (schema)
 * We pass it later in our keystone to our list of datatypes
 */

// Note: data types in keystone are represented by lists
export const User = list({
  access: {
    create: () => true, // everyone has to be able to make a user (signing up)
    read: rules.canManageUsers, // able to read yourself or everybody if you have the associated permission
    update: rules.canManageUsers,
    // Only people with the permission can delete themselves!
    // You can't delete yourself
    delete: permissions.canManageUsers,
  },
  ui: {
    // hide the backend UI from regular users
    hideCreate: (args) => !permissions.canManageUsers(args),
    hideDelete: (args) => !permissions.canManageUsers(args),
  },
  fields: {
    name: text({ isRequired: true }),
    email: text({ isRequired: true, isUnique: true }),
    password: password(),
    // TODO: Add roles, cart and orders
    cart: relationship({
      ref: 'CartItem.user',
      many: true,
      ui: {
        createView: { fieldMode: 'hidden' },
        itemView: { fieldMode: 'read' },
      },
    }),
    orders: relationship({ ref: 'Order.user', many: true }),
    role: relationship({
      ref: 'Role.assignedTo',
      // Limit access creating a new role
      access: {
        // Only IF you have the checkbox permission you can create or update it
        create: permissions.canManageUsers,
        update: permissions.canManageUsers,
        read: permissions.canManageUsers,
      },
    }),
    products: relationship({
      ref: 'Product.user',
      many: true,
    }),
  },
});
