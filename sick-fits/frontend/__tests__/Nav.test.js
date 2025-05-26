import { render, screen } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import { fakeUser, fakeCartItem } from '../lib/testUtils';
import { CartStateProvider } from '../lib/cartState';
import { CURRENT_USER_QUERY } from '../components/User';
import Nav from '../components/Nav';


// Make some mocks for being logged out, logged in, and logged in with cart items
const notSignedInMocks = [
  {
    request: { query: CURRENT_USER_QUERY },
    result: { data: { authenticatedItem: null } },
  },
];

const signedInMocks = [
  {
    request: { query: CURRENT_USER_QUERY },
    result: { data: { authenticatedItem: fakeUser({ name: 'nino' }) } },
  },
];

const signedInMocksWithCartItems = [
  {
    request: { query: CURRENT_USER_QUERY },
    result: {
      data: { authenticatedItem: fakeUser({ cart: [fakeCartItem()] }) }, // overriding the cart with a fake Cart
    },
  },
];

console.log(signedInMocksWithCartItems);

describe('<Nav />', () => {
  // Testcase: Signed Out State
  it('renders the navigation component in a signedOut state', () => {
    const { container, debug } = render(
      <CartStateProvider>
        <MockedProvider mocks={notSignedInMocks}>
          <Nav />
        </MockedProvider>
      </CartStateProvider>
    );
    debug(); // always handy for our test what we need to expect

    expect(container).toHaveTextContent('Sign In');
    // make a snapshot
    expect(container).toMatchSnapshot();

    // [request] - <a> link tag that has `Sign In` as a value (async)
    const link = screen.getByText('Sign In');
    // [expect] - Is there a <a> link tag with the 'Sign In' text?
    expect(link).toBeInTheDocument();
    // [expect] - Does the <a> link tag have the /signin attribute?
    expect(link).toHaveAttribute('href', '/signin');

    // [request] - <a> link tag that has `Products` as a value (async)
    const productsLink = screen.getByText('Products');
    // [expect] - Is there a <a> link tag with the 'Products' text?
    expect(productsLink).toBeInTheDocument();
    // [expect] - Does the <a> link tag have the /products attribute?
    expect(productsLink).toHaveAttribute('href', '/products');
  });

  // Testcase: Signed In State
  it('renders the navigation component in a signedIn state', async () => {
    const { container, debug } = render(
      <CartStateProvider>
        <MockedProvider mocks={signedInMocks}>
          <Nav />
        </MockedProvider>
      </CartStateProvider>
    );
    /**
     * IMPORTANT! - Apollo Initial Render
     *  Apollo runs the initial render, cause it has no data, and therefor does not have a signed in user
     *  The next render is going to have a logged in state
     *
     *  We can wait for some amount of time OR wait for the account link to pop up on the screen
     */
    await screen.findByText('Account');
    debug();

    // throw in a snapshot because there is a lot stuff to test
    expect(container).toMatchSnapshot();

    // [expect] - Is there a Sign Out button?
    expect(container).toHaveTextContent('Sign Out');
    // [expect] - Is there a My Cart button?
    expect(container).toHaveTextContent('My Cart');
  });

  // Testcase: Signed In State With Cart Items
  it('renders the amount of items in the cart', async function () {
    const { container, debug } = render(
      <CartStateProvider>
        <MockedProvider mocks={signedInMocksWithCartItems}>
          <Nav />
        </MockedProvider>
      </CartStateProvider>
    );
    // Again, we have to wait for Apollo to render after the initial render
    await screen.findByText('Account');

    // Context: fakeCart has 3 fakeCartItems
    // [expect] - Are there 3 cart items in our Cart?
    expect(screen.getByText('3')).toBeInTheDocument();
  });
});
