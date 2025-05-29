import { render, screen } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import { makePaginationMocksFor } from '../lib/testUtils';
import Pagination from '../components/Pagination';
// -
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
  it('disables the prev page button on the first page', async () => {
    // 6 items, 2 items per page, so we have 3 pages
    // Currently on page 1
    const { container, debug } = render(
      <MockedProvider mocks={makePaginationMocksFor(6)}>
        <Pagination page={1} />
      </MockedProvider>
    );
    await screen.findByTestId('pagination');
    /**
     * Looking for a button that has the word 'Prev' in it by using / /
     * i : marking it as insensitive
     */
    const prevButton = screen.getByText(/Prev/i); // /Prev/ looking for a button that has the word 'Prev' in it
    const nextButton = screen.getByText(/Next/i);
    expect(prevButton).toHaveAttribute('aria-disabled', 'true'); // html does not have booleans
    expect(nextButton).toHaveAttribute('aria-disabled', 'false');
  });
  it('disables the next page button on the last page', async () => {
    // 6 items, 2 items per page, so we have 3 pages
    // Currently on page 3
    const { container, debug } = render(
      <MockedProvider mocks={makePaginationMocksFor(6)}>
        <Pagination page={3} />
      </MockedProvider>
    );
    await screen.findByTestId('pagination');
    /**
     * Looking for a button that has the word 'Prev' in it by using / /
     * i : marking it as insensitive
     */
    const prevButton = screen.getByText(/Prev/i); // /Prev/ looking for a button that has the word 'Prev' in it
    const nextButton = screen.getByText(/Next/i);
    expect(prevButton).toHaveAttribute('aria-disabled', 'false'); // html does not have booleans
    expect(nextButton).toHaveAttribute('aria-disabled', 'true');
  });

  it('enables all buttons when we are not on the first or last page', async () => {
    // 6 items, 2 items per page, so we have 3 pages
    // Currently on page 2
    const { container, debug } = render(
      <MockedProvider mocks={makePaginationMocksFor(6)}>
        <Pagination page={2} />
      </MockedProvider>
    );
    await screen.findByTestId('pagination');
    /**
     * Looking for a button that has the word 'Prev' in it by using / /
     * i : marking it as insensitive
     */
    const prevButton = screen.getByText(/Prev/i); // /Prev/ looking for a button that has the word 'Prev' in it
    const nextButton = screen.getByText(/Next/i);
    expect(prevButton).toHaveAttribute('aria-disabled', 'false'); // html does not have booleans
    expect(nextButton).toHaveAttribute('aria-disabled', 'false');
  });
});
