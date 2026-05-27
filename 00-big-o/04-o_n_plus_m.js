const numbers = [1, 2, 3, 4, 5];
const letters = ['a', 'b', 'c', 'd', 'e'];

function logAllPairsOfArray(array_1, array_2) {
  for (let i = 0; i < array_1.length; i++) {
    console.log(`The first array element is: ${array_1[i]}`);
  } // O(n)

  for (let i = 0; i < array_2.length; i++) {
    console.log(`The second array element is: ${array_2[i]}`);
  } // O(m)
} // O(n + m) => O(x) - Linear Time Complexity - Big O depends on the size of both inputs added together

logAllPairsOfArray(numbers, letters);
