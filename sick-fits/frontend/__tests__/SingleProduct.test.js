import { render, screen } from '@testing-library/react'; // important to check if this is the correct import!
import { MockedProvider } from '@apollo/client/testing';
import SingleProduct, { SINGLE_ITEM_QUERY } from '../components/SingleProduct';
import { fakeItem } from '../lib/testUtils';

const product = fakeItem();
/**
 * MOCKS
 *  We create an array of mocks
 *  Mocks lines up with what is being queried
 *  We use a query without going to the network
 */
const mocks = [
  {
    // When someone requests this query and variable combo
    request: {
      query: SINGLE_ITEM_QUERY,
      variables: {
        id: '123',
      },
    },
    // Return this data
    result: {
      data: {
        item: product,
      },
    },
  },
];

describe('<SingleProduct/>', () => {
  it('renders with proper data', async () => {
    // We need to make some fake data
    const { container, debug } = render(
      <MockedProvider mocks={mocks}>
        <SingleProduct id="123" />
      </MockedProvider>
    );

    // Wait for the test ID to show up
    //  getBy* will immediately go out and get it
    // findBy* is async - it will wait for the result to come on the screen
    await screen.findByTestId('singleProduct');
    // debug();
    expect(container).toMatchSnapshot();
  });

  it('Errors out when an item is not found', async () => {
    const errorMock = [
      {
        // When someone requests this query and variable combo
        request: {
          query: SINGLE_ITEM_QUERY,
          variables: {
            id: '123',
          },
        },
        // Return this data
        result: {
          errors: [
            {
              message: 'Item not found!',
            },
          ],
        },
      },
    ];
    const { container, debug } = render(
      <MockedProvider mocks={errorMock}>
        <SingleProduct id="123" />
      </MockedProvider>
    );
    await screen.findByTestId('graphql-error');
    // debug();
    expect(container).toHaveTextContent('Shoot!');
    expect(container).toHaveTextContent('Item not found!');
  });
});
