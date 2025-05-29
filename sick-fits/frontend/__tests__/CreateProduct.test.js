import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import Router from 'next/router'; // We will mock this
import wait from 'waait';
import { fakeItem } from '../lib/testUtils';
import CreateProduct, {
  CREATE_PRODUCT_MUTATION,
} from '../components/CreateProduct';
import { ALL_PRODUCTS_QUERY } from '../components/Products';

const item = fakeItem();

/**
 * Mocking out the router and spying on it
 * "don't actually call the router"
 *  We create a fake router so that we can spy on it, and determine if that function has been called
 *
 * .mock(...)
 *      takes the entire package and replaces the entire thing
 *      in this case we replace the push function with a mock function
 *      and we spy on it
 *
 * jest.fn(): creates the mock function
 */
jest.mock('next/router', () => ({
  // this creates the mock function
  push: jest.fn(),
}));

describe('<CreateProduct/>', () => {
  it('renders and matches snapshot', () => {
    const { container, debug } = render(
      <MockedProvider>
        <CreateProduct />
      </MockedProvider>
    );
    expect(container).toMatchSnapshot();
  });
  it('handles updating the values and checks if the boxes are filled in', async () => {
    // 1. render the form out
    const { container, debug } = render(
      <MockedProvider>
        <CreateProduct />
      </MockedProvider>
    );
    // 2. type into the boxes
    await fireEvent.change(screen.getByPlaceholderText(/name/i), {
      target: { value: item.name },
    });
    await fireEvent.change(screen.getByPlaceholderText(/price/i), {
      target: { value: item.price },
    });
    await fireEvent.change(screen.getByPlaceholderText(/description/i), {
      target: { value: item.description },
    });
    // 3. check that those boxes are populated!
    //  a. find something that has been typed into an input box (checking for its existence)
    //      getByDisplayValue: query the document and find me something with this value
    expect(screen.getByDisplayValue(item.name)).toBeInTheDocument();
    expect(screen.getByDisplayValue(item.price)).toBeInTheDocument();
    expect(screen.getByDisplayValue(item.description)).toBeInTheDocument();
    debug();
  });
  it('creates the items when the form is submitted', async () => {
    // create the mocks for this one
    const mocks = [
      {
        request: {
          query: CREATE_PRODUCT_MUTATION,
          variables: {
            name: item.name,
            description: item.description,
            image: '',
            price: item.price,
          },
        },
        result: {
          data: {
            createProduct: {
              ...item, // spreading all fake item fields (name: item.name, price: item.price, ...)
              id: 'pid1',
              __typename: 'Item', // when mocking things we have to mainly type it ourselves!
            },
          },
        },
      },
      {
        request: {
          query: ALL_PRODUCTS_QUERY,
          variables: { skip: 0, first: 2 },
        },
        result: {
          data: {
            allProducts: [item],
          },
        },
      },
    ];
    // 1. render the form out
    const { container, debug } = render(
      <MockedProvider mocks={mocks}>
        <CreateProduct />
      </MockedProvider>
    );
    // 2. type into the boxes
    await fireEvent.change(screen.getByPlaceholderText(/name/i), {
      target: { value: item.name },
    });
    await fireEvent.change(screen.getByPlaceholderText(/price/i), {
      target: { value: item.price },
    });
    await fireEvent.change(screen.getByPlaceholderText(/description/i), {
      target: { value: item.description },
    });
    // 3. Submit and see if the page change has been called
    await fireEvent.click(screen.getByText(/add product/i));
    /**
     * We don't have to wait but we are still waiting for 0s
     *  the expect has to be called at the end of the JS call stack
     *  because of the asynchronous nature of JS, sometimes you just have to make sure it doesn't get called right away
     *  but put at the end of the call stack
     *
     */
    const pId = mocks[0].result?.data?.createProduct?.id;
    await waitFor(() => wait(0));
    expect(Router.push).toHaveBeenCalledWith({ pathname: `/product/${pId}` });
  });
});
