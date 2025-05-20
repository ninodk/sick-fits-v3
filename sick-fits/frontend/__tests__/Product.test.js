import { render } from '@testing-library/react'; // important to check if this is the correct import!
import { MockedProvider } from '@apollo/react-testing';
import Product from '../components/Product';
import { fakeItem } from '../lib/testUtils';

const product = fakeItem();

describe('<Product/>', () => {
  it('renders out the price tag and title', () => {
    // Container: the component we render uit
    const { container, debug } = render(
      // Apollo provides us a Mock Provider (fakes an Apollo instance and fake API responses for the data)
      <MockedProvider>
        <Product product={product} />
      </MockedProvider>
    );

    // Debug method: to see what our component looks like
    debug();
  });
});
