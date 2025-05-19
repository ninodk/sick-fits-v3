import { integer, relationship, select, text } from '@keystone-next/fields';
import { list } from '@keystone-next/keystone/schema';
import { isSignedIn, rules } from '../access';

/**
 * * RULE BASED FUNCTIONS - Read Access of an Order Item
 *    Context
 *      You want to see the order items from your order, IF you own that order
 *    Problem
 *      BUT we never associated a user with an OrderItem
 *    Solution: Two options
 *      1. Add a user relationship to the orderItem
 *      2. Use the existing relationship between the order and orderItem
 *          -> show us the related order's user
 *
 */
export const OrderItem = list({
  access: {
    create: isSignedIn,
    read: rules.canManageOrderItems,
    update: () => false, // they should never be updated
    delete: () => false,
  },
  fields: {
    name: text({ isRequired: true }),
    description: text({
      ui: {
        displayMode: 'textarea',
      },
    }),
    photo: relationship({
      ref: 'ProductImage', // 1-way relationship
      ui: {
        displayMode: 'cards', // displaying the images into cards
        cardFields: ['image', 'altText'], // fields that are visible when editing a product
        inlineCreate: { fields: ['image', 'altText'] }, // allows us to create a Product Image inside the Product Edit panel
        inlineEdit: { fields: ['image', 'altText'] },
      },
    }),
    // Price will be in cents
    price: integer(),
    quantity: integer(),
    order: relationship({ ref: 'Order.items' }),
  },
});
