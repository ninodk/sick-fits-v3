import { useMutation } from '@apollo/client';
import gql from 'graphql-tag';
import { CURRENT_USER_QUERY } from './User';

const SIGNOUT_MUTATION = gql`
  mutation {
    endSession # mutation in the keystone backend
  }
`;
export default function SignOut() {
  const [signout, { loading, error, data }] = useMutation(SIGNOUT_MUTATION, {
    refetchQueries: [{ query: CURRENT_USER_QUERY }],
  });
  return (
    <button
      type="button"
      //   onClick={() => {
      //     console.log('signing out');
      //     signout();
      //   }}
      onClick={signout}
    >
      Sign Out
    </button>
  );
}
