/* eslint-disable */
import { KeystoneContext } from '@keystone-next/types';
import {  CartItemCreateInput, OrderCreateInput } from '../.keystone/schema-types';
import { Session } from '../types';
import stripeConfig from '../lib/stripe';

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
  console.dir(user, {depth: null}); // depth property makes sure it won't truncate any objects
  
  // 3. Calculate the total price for their order
  //    3a. Filter out the cart items that do not have any products
  const cartItems = user.cart.filter(cartItem => cartItem.product);
  const amount = cartItems.reduce(
    function(tally: number, cartItem: CartItemCreateInput){
        return tally + cartItem.quantity * cartItem.product.price;
    }, 0
  );
  //console.log(amount);
  
  // 4. Create the charge (payment) with the Stripe Library
  const charge = await stripeConfig.paymentIntents.create({
    amount: amount, // Stripe also works in cents so conversion is not necessary
    currency: 'USD',
    confirm: true, // Immediately confirm it - charge the card instantly
    payment_method: token, 
  }).catch(err => {
    console.log(err);
    throw new Error(err.message);
    
  })
  console.log(charge);
  
  // 5. Convert the cartItems to OrderItems
  const orderItems = cartItems.map(cartItem => {
    const orderItem = {
      name: cartItem.product.name,
      description: cartItem.product.description,
      price: cartItem.product.price,
      quantity: cartItem.quantity,
      photo: { connect: { id: cartItem.product.photo.id }},
    }
    return orderItem;
  })
  console.log(`Order items:`);
  console.log(orderItems);
  
  
  // 6. Create the order and return it
  const order = await context.lists.Order.createOne({
    data: {
      total: charge.amount,
      charge: charge.id,
      items: {create: orderItems}, // we can create orderItems inline
      user: { connect: { id: userId }}
    }
  });
  // 7. Clean up any old cart items
  const cartItemIds = user.cart.map(cartItem => cartItem.id);
  await context.lists.CartItem.deleteMany({
    ids: cartItemIds
  });
  return order;
}
export default checkout;