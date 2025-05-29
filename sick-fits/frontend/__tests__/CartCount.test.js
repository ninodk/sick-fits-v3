import { render, screen } from '@testing-library/react';
import wait from 'waait';
import CartCount from '../components/CartCount';

describe('<CartCount/>', () => {
  it('Renders', () => {
    render(<CartCount count={10} />);
  });
  it('Matches snapshot', () => {
    const { container } = render(<CartCount count={11} />);
    expect(container).toMatchSnapshot();
  });
  it('updates via props', async () => {
    const { container, rerender, debug } = render(<CartCount count={11} />);
    // More typed in like a vanilla JavaScript way
    expect(container.textContent).toBe('11');
    // exact same thing as this
    expect(container).toHaveTextContent('11');

    // Update the props by re-rendering
    rerender(<CartCount count="12" />);
    /**
     * IMPORTANT! - Logic behind CartCount
     *  CartCount will temporarily store the new and old value because of the transition animation we use from the react-transition-group
     *
     *  We have to wait for the animation to be done (otherwise the incoming and outgoing value will be joined in our test result)
     */
    // When the transition is doing its work
    expect(container.textContent).toBe('1211');
    // wait for 400 ms (bcs thats how we defined it in our CSSTransition)
    await wait(400);
    expect(container.textContent).toBe('12');
    debug();
    // alternative - findBy is not async so we wait for the result
    // -- await screen.findByText('12');
    expect(container).toMatchSnapshot();
  });
});
