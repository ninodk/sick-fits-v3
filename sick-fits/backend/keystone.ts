import { config, createSchema } from '@keystone-next/keystone/schema';
import {
  withItemData,
  statelessSessions,
} from '@keystone-next/keystone/session';
// 1. Import environmental variables (.env file)
import 'dotenv/config';
import { createAuth } from '@keystone-next/auth';
import { User } from './schemas/User';
import { Product } from './schemas/Product';
import { ProductImage } from './schemas/ProductImage';
import { insertSeedData } from './seed-data';
import { sendPasswordResetEmail } from './lib/mail';
import { CartItem } from './schemas/CartItem';
import { extendGraphqlSchema } from './mutations';
import { OrderItem } from './schemas/OrderItem';
import { Order } from './schemas/Order';
import { Role } from './schemas/Role';
import { permissionsList } from './schemas/fields';

// 2. Define what our database url is
//      Import the database url OR fallback to a localhost
const databaseURL =
  process.env.DATABASE_URL || 'mongodb://localhost/keystone-sick-fits-tutorial'; // nice to do if you send this code to someone who has mongodb locally installed

// 3. Session config - enabling authentication to our keystone backend
const sessionConfig = {
  maxAge: 60 * 60 * 24 * 360, // How long does the user stay signed in / how long does the authentication cookie stay valid
  secret: process.env.COOKIE_SECRET, // When generating the auth cookie you need a secret. Should not be available to anybody else!
};

// 3b. Creating a method withAuth to ensure authorization in Keystone
const { withAuth } = createAuth({
  listKey: 'User', // Which datatype/schema is responsible for the user? (It can be Customer, Company, Person, ...)
  identityField: 'email', // Which field in User is going to identify the person? With what are they going to log in with?
  secretField: 'password',
  initFirstItem: {
    fields: ['name', 'email', 'password'],
    // TODO: Add in initial roles here
  },
  passwordResetLink: {
    async sendToken(args) {
      // send the email
      await sendPasswordResetEmail(args.token, args.identity);
    },
  },
});

export default withAuth(
  config({
    server: {
      cors: {
        origin: [process.env.FRONTEND_URL],
        credentials: true, // Means it will pass along the cookie that will be created
      },
    },
    db: {
      adapter: 'mongoose',
      url: databaseURL,
      // Data seeding
      async onConnect(keystone) {
        console.log('Connected to the database');
        if (process.argv.includes('--seed-data')) {
          await insertSeedData(keystone);
        }
      },
    },
    lists: createSchema({
      // Schema items go in here
      User, // It should be User: User but our property name and the variable we are setting it to is the same so we can just write it like this
      Product,
      ProductImage,
      CartItem,
      OrderItem,
      Order,
      Role,
    }),
    extendGraphqlSchema,
    // Do you want people to be able to access the UI of keystone JS?
    ui: {
      // Show the UI only for people who pass this test
      isAccessAllowed: ({ session }) => {
        console.log(session);
        return !!session?.data;
      },
    },
    /* Setting up an Authentication Session
     *    When a User gets logged in we get access to its data we define down below
     *     For example: id, name, email and role (which we use to manage permissions)
     *  Every single session this information will be provided
     */
    session: withItemData(statelessSessions(sessionConfig), {
      User: `id name email role { ${permissionsList.join(' ')} }`, // prints out: canManageCart canManageUsers canManageRoles
    }),
  })
);
