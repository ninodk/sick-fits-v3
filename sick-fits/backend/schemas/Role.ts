import { relationship, text } from '@keystone-next/fields';
import { list } from '@keystone-next/keystone/schema';
import { permissionFields } from './fields';

export const Role = list({
  fields: {
    name: text({ isRequired: true }),
    ...permissionFields, // copying all the permission fields and spreading them here
    assignedTo: relationship({
      ref: 'User.role', // TODO: Add this to the user
      many: true, // Many people can have this specific role
      ui: {
        itemView: { fieldMode: 'read' },
      },
    }),
  },
});
