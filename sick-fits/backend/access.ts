import { ListAccessArgs } from './types';

/**
 * Access Functions
 *  The access control returns a yes or no value depending on the users session
 *
 *  This function always has access to the context
 *  Inside the context we have access to the session of the User
 */

export function isSignedIn({ session }: ListAccessArgs) {
  // IF session is undefined, a double bang (!!) will return false, else it will return true meaning that there is a user logged in
  return !!session;
}
