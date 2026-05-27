const array = ['nemo'];
const array_2 = [
  'asdf',
  'sadf',
  'ert',
  '345',
  'xcvb',
  'dfghdfgh',
  '564567gt',
  'dsfgsdf',
  '67u',
  '10',
];
const compoundArray = [...array_2, ...array];
const largeArray = new Array(10000).fill('nemo');

// ----------------------------------------------------------------------
// O(n) - Linear Time Complexity - Big O depends on the size of the input
// ----------------------------------------------------------------------
function findNemo(array) {
  const t0 = performance.now();
  for (let i = 0; i < array.length; i++) {
    if (array[i] === 'nemo') {
      console.log('Nemo was found! 🐟');
    }
  }
  const t1 = performance.now();
  // The time performance will be different for each run and each machine,
  // so that's why we use big O notation to describe the time complexity of an algorithm
  console.log(`The function ran for: ${t1 - t0} milliseconds`);
}

// findNemo(array);
// findNemo(compoundArray);
findNemo(largeArray);
