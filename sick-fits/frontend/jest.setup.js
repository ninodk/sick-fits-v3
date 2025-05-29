// Allows us the test runner (jest) to know about the testing library additions it adds to jest
import '@testing-library/jest-dom';

/**
 * HEADLESS MODE
 *  Testing in headless mode means it does not open a real browser
 *  It uses js-dom under the hood to render out the components
 *
 *  Problem: we do not have access to a window object (when running the tests)
 */
// Any window.alert methods that are called in our code, it will just do the equivalent
window.alert = console.log;
