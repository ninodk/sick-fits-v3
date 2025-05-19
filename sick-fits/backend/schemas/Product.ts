import { integer, relationship, select, text } from '@keystone-next/fields';
import { list } from '@keystone-next/keystone/schema';
import { isSignedIn, rules } from '../access';

export const Product = list({
  access: {
    create: isSignedIn,
    read: rules.canReadProducts,
    update: rules.canManageProducts,
    delete: rules.canManageProducts,
  },
  fields: {
    name: text({ isRequired: true }),
    description: text({
      ui: {
        displayMode: 'textarea',
      },
    }),
    photo: relationship({
      ref: 'ProductImage.product',
      ui: {
        displayMode: 'cards', // displaying the images into cards
        cardFields: ['image', 'altText'], // fields that are visible when editing a product
        inlineCreate: { fields: ['image', 'altText'] }, // allows us to create a Product Image inside the Product Edit panel
        inlineEdit: { fields: ['image', 'altText'] },
      },
    }),
    status: select({
      options: [
        { label: 'Draft', value: 'DRAFT' },
        { label: 'Available', value: 'AVAILABLE' },
        { label: 'Unavailable', value: 'UNAVAILABLE' },
      ],
      defaultValue: 'DRAFT',
      ui: {
        displayMode: 'segmented-control', // select is equal to dropdown ; segmented-control is like select buttons
        createView: { fieldMode: 'hidden' }, // Wether or not you want to hide it from the create panel in keystone
      },
    }),
    // Price will be in cents
    price: integer(),
    // When a product is created, make a relationship to 'User.products'
    user: relationship({
      ref: 'User.products',
      // defaultValue is going to be the currently signed in User
      //    It returns an object with a connect property on it which connects to the id of the user (authenticatedItem)
      defaultValue: ({ context }) => ({
        connect: { id: context.session.itemId },
      }),
    }),
  },
});
