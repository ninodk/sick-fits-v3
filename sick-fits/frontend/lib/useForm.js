import { useEffect, useState } from 'react';

// default to empty object just in case someone does not pass in state
export default function useForm(initial = {}) {
  // create a state object for our inputs
  const [inputs, setInputs] = useState(initial);

  // Gives us an array of values from an object
  // .join('') retourneert een string
  const initialValues = Object.values(initial).join('');
  useEffect(() => {
    // This function runs when the things we are watching change
    setInputs(initial);
  }, [initialValues]);

  function handleChange(e) {
    // destructuring are input
    let { value, name, type } = e.target;
    // we expect a number to be send to the server but html inputs will always give you a string
    if (type === 'number') {
      value = parseInt(value);
    }
    if (type === 'file') {
      // destructuring the array of files. We want the first one.
      // If we would like the second one as well it'll look like this: [value, secondValue]
      [value] = e.target.files;
    }
    setInputs({
      // copy the existing state (spread)
      ...inputs,
      /*
       * Dynamic property
       *     we use a dynamic property because we don't know which value will be changed at any time in our form.
       *     it could be the price, name, ...
       */
      [name]: value,
    });
  }

  // Reset to initial state
  function resetForm() {
    setInputs(initial);
  }
  // zero out the inputs
  function clearForm() {
    /*
     * Object.entries creates an array of an object, with inside arrays of the key value pairs
     * Object.fromEntries turns an array back into an object
     */
    const blankState = Object.fromEntries(
      Object.entries(inputs).map(([key, value]) => [key, ''])
    );
    setInputs(blankState);
  }
  // return the things we want to surface from this custom hook
  return {
    inputs,
    handleChange,
    resetForm,
    clearForm,
  };
}
