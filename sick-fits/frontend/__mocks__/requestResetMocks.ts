import { REQUEST_RESET_MUTATION } from '../components/RequestReset';

const requestResetMocks = [
  {
    request: {
      query: REQUEST_RESET_MUTATION,
      variables: 'nino@gmail.com',
    },
    result: {
      data: { sendUserPasswordResetLink: null },
    },
  },
];
export { requestResetMocks };
