import { render, screen, fireEvent } from '@testing-library/react';
// Different import then other test files. Gives error for some reason.
import { MockedProvider } from '@apollo/client/testing';
import SignUp, { SIGNUP_MUTATION } from '../components/SignUp';
import { CURRENT_USER_QUERY } from '../components/User';
import { fakeUser } from '../lib/testUtils';

const me = fakeUser();
const password = 'nino';
const mocks = [
  // Mutation mock
  {
    request: {
      query: SIGNUP_MUTATION,
      variables: {
        name: me.name,
        email: me.email,
        password,
      },
    },
    result: {
      data: {
        createUser: {
          email: me.email,
          id: 'abc123',
          name: me.name,
          __typename: 'User',
        },
      },
    },
  },
  /**
   * Because we do not execute a refetch query in our <SignUp/> we do not have to mock it here
   */
  // Current user mock
  // {
  //   request: { query: CURRENT_USER_QUERY },
  //   result: { data: { authenticatedItem: me } },
  // },
];

describe('<SignUp/>', () => {
  it('renders and matches snapshot', () => {
    const { container, debug } = render(
      <MockedProvider>
        <SignUp />
      </MockedProvider>
    );
    debug();
    expect(container).toMatchSnapshot();
  });
  it('calls the mutation properly', async () => {
    const { container, debug } = render(
      <MockedProvider mocks={mocks}>
        <SignUp />
      </MockedProvider>
    );
    // Type into the boxes
    // we use getByPlaceholderText because we want to write our tests in a point of view
    // as much as possible that the end user is seeing these things and typing them in
    // the placeholder (or the label) is what the user sees

    await fireEvent.change(screen.getByPlaceholderText(/name/i), {
      target: { value: me.name },
    });
    await fireEvent.change(screen.getByPlaceholderText(/email/i), {
      target: { value: me.email },
    });
    await fireEvent.change(screen.getByPlaceholderText(/password/i), {
      target: { value: password },
    });

    // Click the submit
    await fireEvent.click(screen.getByText('Sign Up!'));
    const success = await screen.findByText(/sign up with success/i);
    screen.debug(success);
  });
});
