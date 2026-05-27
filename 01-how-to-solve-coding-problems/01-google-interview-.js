/*
  Given a collection of numbers, find the matching pair that is equal to a given sum value.
    Collection 1: [1,2,3,9]
    Collection 2: [1,2,4,4]
    Sum value: 8
*/

/*
  Reasoning:
    I will create a function with two parameters: an array of numbers and a sum value.
    The function should return the matching pair of numbers that, when added, are equal to the sum value.
*/

/*
  Questions:
    - Can the array be empty?
    - Can it have negative or floating point numbers?
    - Can it have values other than numbers?
    - Can I count the same element twice?
    - Will the sum value be always provided?
    - Will the sum always be positive and integer?
    - Is there any constraint on time (processing power) or space ( memory)?
*/

/*
  Pseudocode:
    function array sum
      check for edge cases (empty, non integers, etc.)

      iterate over array
        pick one number
          iterate over array
          check it number_1 + current number = sum
          if it is, return pair
      
      if no matches, return empty array
*/

function findSumPairs(array, sum) {
  // Defensive programming
  if (!Number(sum) || !Number.isInteger(sum)) return [];
  if (!Array.isArray(array) || !array.length) return [];

  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length; j++) {
      // We don't want to sum an element with itself
      if (i === j) continue;

      const addedElements = array[i] + array[j];

      if (addedElements === sum) {
        return [array[i], array[j]];
      }
    }
  }

  return [];
}

// Time complexity: O(n^2) - Quadratic Time Complexity - Big O depends on the size of the input squared
// Space complexity: O(1) - Constant Space Complexity - Big O is constant regardless of the size of the input

console.log('>>> no arg         ', findSumPairs());
console.log('>>> null arg       ', findSumPairs(null, null));
console.log('>>> undefined arg  ', findSumPairs(undefined, undefined));
console.log('>>> []             ', findSumPairs([]));
console.log('>>> [],0           ', findSumPairs([], 0));
console.log(">>> ['a'],'b'      ", findSumPairs(['a'], 'b'));
console.log('>>> [1.2],2.3      ', findSumPairs([1.2], 2.3));
console.log(">>> 'foo','bar'    ", findSumPairs('foo', 'bar'));
console.log('>>> [4, 1, 1, 1], 8', findSumPairs([4, 1, 1, 1], 8));
console.log('>>> [1, 2, 3, 9], 8', findSumPairs([1, 2, 3, 9], 8));
console.log('>>> [1, 2, 4, 4], 8', findSumPairs([1, 2, 4, 4], 8));

console.log('------------------');

function findSumPairs2(array, sum) {
  // Defensive programming
  if (!Number(sum) || !Number.isInteger(sum)) return [];
  if (!Array.isArray(array) || !array.length) return [];

  const set = new Set();
  let complement;

  for (element of array) {
    complement = sum - element;
    if (set.has(complement)) return [element, complement];
    set.add(element);
  }

  return [];
}

// Time complexity: O(n) - Linear Time Complexity - Big O depends on the size of the input
// Space complexity: O(n) - Linear Space Complexity - Big O depends on the size of the input (we create a set that grows in size as the input array grows)

console.log('>>> no arg         ', findSumPairs2());
console.log('>>> null arg       ', findSumPairs2(null, null));
console.log('>>> undefined arg  ', findSumPairs2(undefined, undefined));
console.log('>>> []             ', findSumPairs2([]));
console.log('>>> [],0           ', findSumPairs2([], 0));
console.log(">>> ['a'],'b'      ", findSumPairs2(['a'], 'b'));
console.log('>>> [1.2],2.3      ', findSumPairs2([1.2], 2.3));
console.log(">>> 'foo','bar'    ", findSumPairs2('foo', 'bar'));
console.log('>>> [4, 1, 1, 1], 8', findSumPairs2([4, 1, 1, 1], 8));
console.log('>>> [1, 2, 3, 9], 8', findSumPairs2([1, 2, 3, 9], 8));
console.log('>>> [1, 2, 4, 4], 8', findSumPairs2([1, 2, 4, 4], 8));
