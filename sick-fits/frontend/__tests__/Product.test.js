import { render, screen } from '@testing-library/react'; // important to check if this is the correct import!
import { MockedProvider } from '@apollo/client/testing';
import Product from '../components/Product';
import { fakeItem } from '../lib/testUtils';

// Fake Data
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
    const priceTag = screen.getByText('$50');
    // Debug method: to see what our component looks like
    debug(priceTag);
    expect(priceTag).toBeInTheDocument();

    // Making sure all our Link components are being rendered out appropriately
    const link = container.querySelector('a');
    debug(link);
    expect(link).toHaveAttribute('href', '/product/abc123');
    expect(link).toHaveTextContent(product.name);
  });

  it('renders and matches the snapshot', () => {
    const { container, debug } = render(
      <MockedProvider>
        <Product product={product} />
      </MockedProvider>
    );
    expect(container).toMatchSnapshot();
  });

  it('renders the image properly', () => {
    const { container, debug } = render(
      <MockedProvider>
        <Product product={product} />
      </MockedProvider>
    );
    // grab the image
    //  .getBy* will always return 1 item
    const img = screen.getByAltText(product.name);
    expect(img).toBeInTheDocument();
  });
});
