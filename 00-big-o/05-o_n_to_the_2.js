const numbers = [1, 2, 3, 4, 5];

function logAllPairsOfArray(array) {
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length; j++) {
      console.log(`Pair: ${array[i]}-${array[j]}`); // O(n) * O(n) = O(n^2)
    } // O(n)
  } // O(n)
} // O(n) * O(n) = O(n^2) - Quadratic Time Complexity - Big O depends on the size of the input squared

logAllPairsOfArray(numbers);
