import { useUser } from '../components/User';
import PleaseSignIn from '../components/PleaseSignIn';

export default function AccountPage({ query }) {
  const me = useUser();
  console.log(me);

  return (
    <div>
      <PleaseSignIn>
        <p>Hello {me?.email} </p>
      </PleaseSignIn>
    </div>
  );
}
