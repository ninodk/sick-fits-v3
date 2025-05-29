// DESCRIBE BLOCK
//  Can contains multiple tests that are related to that Describe Block
describe('Same test 101', () => {
  it('works as expected', () => {
    // we run our expect statements to see if the test will pass
    //  methods .to* are called Expect Matchers
    expect(1).toEqual(1);
    const age = 100;
    expect(age).toEqual(100);
  });
});
