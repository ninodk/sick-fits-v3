import { text, password, relationship } from '@keystone-next/fields';
import { list } from '@keystone-next/keystone/schema';
/**
 * About this file: creating our User datatype (schema)
 * We pass it later in our keystone to our list of datatypes
 */

// Note: data types in keystone are represented by lists
export const User = list({
  // access:
  // ui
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
      // TODO: Add Access Control
    }),
    products: relationship({
      ref: 'Product.user',
      many: true,
    }),
  },
});
