import { render, screen, fireEvent } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';

import RequestReset, {
  REQUEST_RESET_MUTATION,
} from '../components/RequestReset';

const email = 'nino@gmail.com';
const requestResetMocks = [
  {
    request: {
      query: REQUEST_RESET_MUTATION,
      variables: {
        email,
      },
    },
    result: {
      data: { sendUserPasswordResetLink: null },
    },
  },
];

describe('<RequestReset/>', async () => {
  it('renders and matches snapshot', () => {
    const { container, debug } = render(
      <MockedProvider>
        <RequestReset />
      </MockedProvider>
    );
    debug();
    expect(container).toMatchSnapshot();
  });
  it('calls the mutation when submitted', async () => {
    const { container, debug } = render(
      <MockedProvider mocks={requestResetMocks}>
        <RequestReset />
      </MockedProvider>
    );
    // Type into the email box
    await fireEvent.change(screen.getByPlaceholderText(/email/i), {
      target: { value: email },
    });
    // click submit
    await fireEvent.click(screen.getByText(/request reset/i));
    const success = await screen.findByText(/success/i);
    expect(success).toBeInTheDocument();
    screen.debug(success);
  });
});
