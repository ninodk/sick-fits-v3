import { permissionsList } from './schemas/fields';
import { ListAccessArgs } from './types';
// -----------------------------------------------------------------------------------------------------------------------------------------
/**
 * Note: difference between a permission and a rule
 *     Permissions: you must have the checkbox under your role in order to fulfill that specific operation
 *     Rule: either the checkbox or you own the specific items
 */
// -----------------------------------------------------------------------------------------------------------------------------------------
/**
 * ACCESS PERMISSION FUNCTIONS
 *  The access control returns a yes or no value depending on the users session
 *
 *  This function always has access to the context
 *  Inside the context we have access to the session of the User
 */
export function isSignedIn({ session }: ListAccessArgs) {
  // IF session is undefined, a double bang (!!) will return false, else it will return true meaning that there is a user logged in
  return !!session;
}

/**
 * GENERATED PERMISSION
 *      Converting an array of permissions (keys) into an object and let a function decide wether or not the user has that permission
 *      key: permission
 *      value: true / false
 *
 * Object.fromEntries
 *      Takes an array of arrays, of key-value pairs and returns an object
 */
const generatedPermissions = Object.fromEntries(
  permissionsList.map((permission) => [
    permission,
    function ({ session }: ListAccessArgs) {
      return !!session?.data.role?.[permission];
    },
  ])
);

/**
 * Permissions check if someone meets a criteria - yes or no
 */
export const permissions = {
  // Spreading our generated permissions (avoids manually typing a check for every permission)
  ...generatedPermissions,

  // You can additionally add your own if you want...
  //    for example
  //   isAwesome({ session }: ListAccessArgs) {
  //     return session?.data.name.includes('nino');
  //   },
};

// -----------------------------------------------------------------------------------------------------------------------------------------
/**
 * RULE BASED FUNCTIONS
 *      Logical functions that can be used for list (products, orders, cart items, ....) access
 *      They allow us to return a boolean OR a set of filters which can limit the amount of items they can update
 *
 * @constant rules can return a boolean (yes/no) or a filter which limits which products they can CRUD
 */
export const rules = {
  canManageProducts({ session }: ListAccessArgs) {
    // 1. Is the user signed in?
    //  IF NOT - we return false to prevent an internal server error.
    //      We expect following error message: "You do not have access to this resource"
    if (!isSignedIn({ session })) {
      return false;
    }

    // 2. Do they have the permission of canManageProducts?
    if (permissions.canManageProducts({ session })) {
      return true;
    }

    // 3. IF NOT, do they own this item?
    //      IF the where filter does not find anything it will return a falsy value
    return { user: { id: session.itemId } }; // This will bind as a where clause
  },
  canOrder({ session }: ListAccessArgs) {
    // 1. Is the user signed in?
    //  IF NOT - we return false to prevent an internal server error.
    //      We expect following error message: "You do not have access to this resource"
    if (!isSignedIn({ session })) {
      return false;
    }

    // 2. Do they have the permission of canManageCart?
    if (permissions.canManageCart({ session })) {
      return true;
    }

    // 3. IF NOT, the user should only be able to update items (Cart Item, Order Item or Order itself) that they own
    return { user: { id: session.itemId } };
  },
  canManageOrderItems({ session }: ListAccessArgs) {
    // 1. Is the user signed in?
    //  IF NOT - we return false to prevent an internal server error.
    //      We expect following error message: "You do not have access to this resource"
    if (!isSignedIn({ session })) {
      return false;
    }

    // 2. Do they have the permission of canManageCart?
    if (permissions.canManageCart({ session })) {
      return true;
    }

    // 3. IF NOT, the user should only be able to update items (Cart Item, Order Item or Order itself) that they own
    return { order: { user: { id: session.itemId } } };
  },
  canReadProducts({ session }: ListAccessArgs) {
    // 1. Is the user signed in?
    //  IF NOT - we return false to prevent an internal server error.
    //      We expect following error message: "You do not have access to this resource"
    // ----
    // TODO! Unauthorized visitors should be able to view all the products
    //      BUT - they need to be prevented from clicking on the edit/delete button
    //      AND - clicking on the 'Add To Cart' button throws an error right now. This should be allowed.
    if (!isSignedIn({ session })) {
      return false;
    }

    // 2. Do they have the permission of canManageProducts?
    if (permissions.canManageProducts({ session })) {
      return true; // they can read everything (e.g. Admin Role)
    }
    // IF NOT - they should only see available products (based on the status field)
    return { status: 'AVAILABLE' }; // This will bind as a where clause in the graphQL API
  },
  canManageUsers({ session }: ListAccessArgs) {
    // 1. Is the user signed in?
    //  IF NOT - we return false to prevent an internal server error.
    //      We expect following error message: "You do not have access to this resource"
    if (!isSignedIn({ session })) {
      return false;
    }

    // 2. Do they have the permission of canManageUsers?
    if (permissions.canManageUsers({ session })) {
      return true;
    }

    // 3. IF NOT, they may only update themselves!
    //  Note: we don't have an associated user, it's just an Id (where the id is the current signed in user)
    return { id: session.itemId };
  },
};
