/* eslint-disable */
import { KeystoneContext } from '@keystone-next/types';
import { CartItemCreateInput } from '../.keystone/schema-types';
import { Session } from '../types';

async function addToCart(
  root: any,
  { productId }: { productId: string },
  context: KeystoneContext
): Promise<CartItemCreateInput> {
  console.log('ADDING TO CART!');
  // 1. Query the current user and see if they are signed in
  const sesh = context.session as Session;
  if (!sesh.itemId) {
    throw new Error('You must be logged in to do this!');
  }
  // 2. Query the current user's cart
  //    lists are your schemas

  const allCartItems = await context.lists.CartItem.findMany({
    where: { user: { id: sesh.itemId }, product: { id: productId } },
    resolveFields: 'id, quantity'
  });
  //console.log(productId);
  //console.log(allCartItems);
  
  
  const [existingCartItem] = allCartItems; // destructures the first item of the array
  if (existingCartItem) {
    console.log(
      `There are already ${existingCartItem.quantity} in the cart, increment by 1!`
    );
    // 3. See if the current item is in their cart
    // 4. If it is, increment by 1
    return await context.lists.CartItem.updateOne({
      id: existingCartItem.id,
      data: { quantity: existingCartItem.quantity + 1 },
    });
  }
  // 5. If it isn't, create a new cart item!
  return await context.lists.CartItem.createOne({
    data: {
      product: { connect: { id: productId } }, // connect - creates a relationship
      user: { connect: { id: sesh.itemId } }, // connect - creates a relationship
    },
  });
}
export default addToCart;
