import { render, screen } from '@testing-library/react';
// Different import then other test files. Gives error for some reason.
import { MockedProvider } from '@apollo/client/testing';
import userEvent from '@testing-library/user-event';
import SignUp, { SIGNUP_MUTATION } from '../components/SignUp';
import { CURRENT_USER_QUERY } from '../components/User';
import { fakeUser } from '../lib/testUtils';
import { CartStateProvider } from '../lib/cartState';

const me = fakeUser();

const mocks = [
  // Mutation mock
  {
    request: {
      query: SIGNUP_MUTATION,
      variables: {
        name: me.name,
        email: me.email,
        password: 'nino',
      },
    },
    result: {
      createUser: {
        data: {
          __typename: 'User',
          id: 'abc123',
          email: me.email,
          name: me.name,
        },
      },
    },
  },
  // Current user mock
  {
    request: { query: CURRENT_USER_QUERY },
    result: { data: { authenticatedItem: me } },
  },
];

describe('<SignUp/>', () => {
  it('renders and matches snapshot', () => {
    const { container, debug } = render(
      <MockedProvider mocks={mocks}>
        <SignUp />
      </MockedProvider>
    );
    debug();
    expect(container).toMatchSnapshot();
  });
  it('calls the mutation properly', async () => {
    const { container, debug } = render(
      <CartStateProvider>
        <MockedProvider mocks={mocks}>
          <SignUp />
        </MockedProvider>
      </CartStateProvider>
    );
    // Type into the boxes
    // we use getByPlaceholderText because we want to write our tests in a point of view
    // as much as possible that the end user is seeing these things and typing them in
    // the placeholder (or the label) is what the user sees

    await userEvent.type(screen.getByPlaceholderText(/name/i), me.name);
    await userEvent.type(screen.getByPlaceholderText(/email/i), me.email);
    await userEvent.type(screen.getByPlaceholderText(/password/i), me.password);
    // Click the submit
    await userEvent.click(screen.getByText('Sign Up!'));
    await screen.findByText(
      `Signed up with ${me.email} - Please Go Head and Sign in!`
    );
    debug();
  });
});
