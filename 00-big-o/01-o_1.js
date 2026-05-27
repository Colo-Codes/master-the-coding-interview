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
// O(1) - Constant Time Complexity - Big O is constant regardless of the size of the input
// ----------------------------------------------------------------------
function findNemo(array) {
  // Always accessing an element by the same index is O(1)
  if (array[0] === 'nemo') {
    console.log('Nemo comes first! 🐟');
  } else {
    console.log('Nemo was not found at the first position! 🐟');
  }
}

// findNemo(array);
// findNemo(compoundArray);
findNemo(largeArray);

// ----------------------------------------------------------------------
// O(2) - Constant Time Complexity - Big O is constant regardless of the size of the input
// ----------------------------------------------------------------------
const numbers = [1, 2, 3, 4, 5];
function logFirstTwoNumbers(array) {
  console.log(array[0]); // O(1)
  console.log(array[1]); // O(1)
} // O(1) + O(1) = O(2) => O(1) - Big O is constant regardless of the size of the input

logFirstTwoNumbers(numbers);
