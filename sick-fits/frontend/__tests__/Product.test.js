import { render } from '@testing-library/react'; // important to check if this is the correct import!
import Product from '../components/Product';
import { fakeItem } from '../lib/testUtils';

const product = fakeItem();

describe('<Product/>', () => {
  it('renders out the price tag and title', () => {
    // Container: the component we render uit
    const { container, debug } = render(<Product product={product} />);

    // Debug method: to see what our component looks like
    debug();
  });
});
