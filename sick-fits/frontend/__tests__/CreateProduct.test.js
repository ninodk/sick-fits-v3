import { render, screen, fireEvent } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import Router from 'next/router'; // We will mock this
import { fakeItem } from '../lib/testUtils';
import CreateProduct from '../components/CreateProduct';

const item = fakeItem();

describe('<CreateProduct/>', () => {
  it('renders and matches snapshot', () => {
    const { container, debug } = render(
      <MockedProvider>
        <CreateProduct />
      </MockedProvider>
    );
    expect(container).toMatchSnapshot();
  });
  it('handles the updating', async () => {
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
    debug();
  });
});
