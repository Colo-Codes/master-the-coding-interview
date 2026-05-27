/*
  Find the first recurring number in an array (check if current element has already been seen before).
  Given an array: [2,5,1,2,3,5,1,2,4]
  It should return: 2
  Given the array: [2,1,1,2,3,5,1,2,4]
  It should return: 1
  Given the array: [2,3,4,5]
  It should return: undefined
*/

function findFirstRecurringNumberInefficient(array) {
  if (!Array.isArray(array)) return undefined;
  if (array.length < 2) return undefined;
  if (!array.some(num => Number.isInteger(num) && num >= 0)) return undefined; // O(n)

  const referenceArray = []; // O(n)
  // O(n)
  for (let i = 0; i < array.length; i++) {
    if (referenceArray.includes(array[i])) return array[i]; // O(n)

    referenceArray.push(array[i]); // O(1)
  }

  return undefined;
}

// Time complexity: O(n²)
// Space complexity: O(n)

console.log(findFirstRecurringNumberInefficient(undefined));
console.log(findFirstRecurringNumberInefficient(null));
console.log(findFirstRecurringNumberInefficient('hi'));
console.log(findFirstRecurringNumberInefficient(12345));
console.log(findFirstRecurringNumberInefficient([]));
console.log(findFirstRecurringNumberInefficient([1]));
console.log(findFirstRecurringNumberInefficient([2, 5, 1, 2, 3, 5, 1, 2, 4]));
console.log(findFirstRecurringNumberInefficient([2, 1, 1, 2, 3, 5, 1, 2, 4]));
console.log(findFirstRecurringNumberInefficient([2, 3, 4, 5]));

function findFirstRecurringNumber(array) {
  if (!Array.isArray(array)) return undefined;
  if (array.length < 2) return undefined;
  if (!array.some(num => Number.isInteger(num) && num >= 0)) return undefined; // O(n)

  const referenceSet = new Set(); // O(n)
  // O(n)
  for (let i = 0; i < array.length; i++) {
    if (referenceSet.has(array[i])) return array[i]; // O(1)

    referenceSet.add(array[i]); // O(1)
  }

  return undefined;
}

// Time complexity: O(n)
// Space complexity: O(n)

console.log('-----------------------------');
console.log(findFirstRecurringNumber(undefined));
console.log(findFirstRecurringNumber(null));
console.log(findFirstRecurringNumber('hi'));
console.log(findFirstRecurringNumber(12345));
console.log(findFirstRecurringNumber([]));
console.log(findFirstRecurringNumber([1]));
console.log(findFirstRecurringNumber([2, 5, 1, 2, 3, 5, 1, 2, 4]));
console.log(findFirstRecurringNumber([2, 1, 1, 2, 3, 5, 1, 2, 4]));
console.log(findFirstRecurringNumber([2, 3, 4, 5]));
