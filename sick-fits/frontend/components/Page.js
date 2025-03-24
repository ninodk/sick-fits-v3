import PropTypes from 'prop-types';
import Header from './Header';

export default function Page({ children, cool }) {
  return (
    <div>
      <Header />
      <h2>I am the page component</h2>
      <h3>{cool}</h3>
      {children}
    </div>
  );
}

Page.propTypes = {
  cool: PropTypes.string,
  children: PropTypes.any, // 1
};
/**
 * 1
 * Error: Failed prop type: Invalid prop `children` of type `object` supplied to `Page`, expected an array. Error Component Stack
 * Solution: use any
 * Explanation: Children can be anything, from an array of nodes to a single node to a number, ...
 *
 */
