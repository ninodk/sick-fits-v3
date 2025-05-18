import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import CheckoutForm from './CheckoutForm';

/**
 * Checkout Component (Provider)
 *  This Component wraps the CheckoutForm component into the Elements Provider
 *  The Elements Provider gives us access to the Stripe object
 */
const stripeLib = loadStripe(process.env.NEXT_PUBLIC_STRIPE_KEY);

export default function Checkout() {
  return (
    <Elements stripe={stripeLib}>
      <CheckoutForm />
    </Elements>
  );
}
