/* eslint-disable */
import { KeystoneContext } from '@keystone-next/types';
import {  OrderCreateInput } from '../.keystone/schema-types';
import { Session } from '../types';

const graphql = String.raw;
interface Arguments {
    token: string
}
async function checkout(
  root: any,
  { token }: Arguments,
  context: KeystoneContext
): Promise<OrderCreateInput> {
  // 1. Make sure they are signed in
  const userId = context.session.itemId;
  if(!userId){
    throw new Error('Sorry! You must be signed in to create an order');
  }
  // 2. Query the current user
  const user = await context.lists.User.findOne({
    where: { id: userId},
    resolveFields: graphql`
        id
        name
        email
        cart {
            id
            quantity
            product {
                id
                name
                price
                description
                photo {
                    id
                    image {
                        id
                        publicUrlTransformed
                    }
                }
            }
        }
    `
  });
  console.dir(user, {depth: null});
  
  // 2. Calculate the total price for their order
  // 3. Create the payment with the Stripe Library
  // 4. Convert the cartItems to OrderItems
  // 5. Create the order and return it
}
export default checkout;
