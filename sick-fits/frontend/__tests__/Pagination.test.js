import { render, screen } from '@testing-library/react';
import { MockedProvider } from '@apollo/react-testing';
import { makePaginationMocksFor } from '../lib/testUtils';
import Pagination from '../components/Pagination';

describe('<Pagination/>', () => {
  it('displays a loading message', () => {
    const { container } = render(
      <MockedProvider mocks={makePaginationMocksFor(1)}>
        <Pagination />
      </MockedProvider>
    );
    expect(container).toHaveTextContent('Loading...');
  });
  it('renders pagination for 18 items with 2 items per page', async () => {
    const { container, debug } = render(
      <MockedProvider mocks={makePaginationMocksFor(18)}>
        <Pagination page={1} />
      </MockedProvider>
    );
    /**
     * IF we have 18 items, with 4 items per page -> 18 / 2 = 9
     * SO we should have 9 pages
     */

    // 1. Wait for the pagination to load
    await screen.findByTestId('pagination');
    // 2. show the result
    debug();

    expect(container).toHaveTextContent('Page 1 of 9'); // maybe a bit tricky when you have multiple languages
    const pageCountSpan = screen.getByTestId('pageCount');
    expect(pageCountSpan).toHaveTextContent('9');
    expect(container).toMatchSnapshot();
  });
});
