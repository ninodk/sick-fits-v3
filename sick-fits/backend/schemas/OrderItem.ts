import { integer, relationship, select, text } from '@keystone-next/fields';
import { list } from '@keystone-next/keystone/schema';

export const OrderItem = list({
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
