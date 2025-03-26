import { config, createSchema } from '@keystone-next/keystone/schema';

// 1. Import environmental variables (.env file)
import 'dotenv/config';
import { User } from './schemas/User';

// 2. Define what our database url is
//      Import the database url OR fallback to a localhost
const databaseURL =
  process.env.DATABASE_URL || 'mongodb://localhost/keystone-sick-fits-tutorial'; // nice to do if you send this code to someone who has mongodb locally installed

// 3. Session config - enabling authentication to our keystone backend
const sessionConfig = {
  maxAge: 60 * 60 * 24 * 360, // How long does the user stay signed in / how long does the authentication cookie stay valid
  secret: process.env.COOKIE_SECRET, // When generating the auth cookie you need a secret. Should not be available to anybody else!
};

export default config({
  server: {
    cors: {
      origin: [process.env.FRONTEND_URL],
      credentials: true, // Means it will pass along the cookie that will be created
    },
  },
  db: {
    adapter: 'mongoose',
    url: databaseURL,
    // TODO: Add data seeding here
  },
  lists: createSchema({
    // Schema items go in here
    User, // It should be User: User but our property name and the variable we are setting it to is the same so we can just write it like this
  }),
  // Do you want people to be able to access the UI of keystone JS?
  ui: {
    // TODO: change this for roles
    isAccessAllowed: () => true,
  },
  // TODO: Add session values here
});
