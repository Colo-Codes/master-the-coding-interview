// Write a function that merges two sorted arrays into a single sorted array.
// [0, 3, 4, 31] and [4, 6, 30] should return [0, 3, 4, 4, 6, 30, 31]

function mergeArrays(array1, array2) {
  if (!Array.isArray(array1) || !Array.isArray(array2)) return []; // TC: O(1)
  if (!array1.every(el => Number.isInteger(el))) return []; // TC: O(n)
  if (!array2.every(el => Number.isInteger(el))) return []; // TC: O(n)

  // Assuming input arrays are already sorted
  // Take the first elements from array1 and array2 and compare them
  // Keep the smaller element
  // Compare that element with all elements in the other array
  // Decide which one is the smaller and store it (and remove it from the array)
  // Repeat

  // Make a copy of the input arrays to avoid mutating them
  const arrayA = [...array1]; // SC: O(a)
  const arrayB = [...array2]; // SC: O(b)
  const totalLength = arrayA.length + arrayB.length; // SC: O(1)
  let n = 0; // SC: O(1)
  let sortedArray = []; // SC: O(a + b)

  // TC: O(a + b)
  while (n < totalLength) {
    if (arrayA.length === 0) {
      sortedArray.push(...arrayB); // TC: O(1)
      break;
    }

    if (arrayB.length === 0) {
      sortedArray.push(...arrayA); // TC: O(1)
      break;
    }

    if (arrayA[0] < arrayB[0]) {
      sortedArray.push(arrayA[0]); // TC: O(1)
      arrayA.shift(); // TC: O(a)
    } else {
      sortedArray.push(arrayB[0]); // TC: O(1)
      arrayB.shift(); // TC: O(b)
    }

    n++;
  }

  return sortedArray;
}

// Time complexity: O(a + b) + O(a² + b²) => O(a² + b²) => O(n²)
// Space complexity: O(a + b) => O(n)

console.log(mergeArrays(undefined, undefined));
console.log(mergeArrays(undefined, undefined));
console.log(mergeArrays(null, null));
console.log(mergeArrays(123, 456));
console.log(mergeArrays('abc', 'xyz'));
console.log(mergeArrays([], []));
console.log(mergeArrays([0, 3, 4, 31], [4, 6, 30]));
console.log(mergeArrays([0, 3, 4, 31, 50, 70], [4, 6, 30]));

// Improved version, more efficient in time
function mergeArrays2(array1, array2) {
  if (!Array.isArray(array1) || !Array.isArray(array2)) return []; // TC: O(1)
  if (!array1.every(el => Number.isInteger(el))) return []; // TC: O(n)
  if (!array2.every(el => Number.isInteger(el))) return []; // TC: O(n)

  // Assuming input arrays are already sorted
  // Take the first elements from array1 and array2 and compare them
  // Keep the smaller element
  // Compare that element with all elements in the other array
  // Decide which one is the smaller and store it (and remove it from the array)
  // Repeat

  // Make a copy of the input arrays to avoid mutating them
  const arrayA = [...array1]; // SC: O(a)
  const arrayB = [...array2]; // SC: O(b)
  const totalLength = arrayA.length + arrayB.length; // SC: O(1)
  let n = 0; // SC: O(1)
  let sortedArray = []; // SC: O(a + b)
  // Pointers
  let a = 0;
  let b = 0;

  // TC: O(a + b)
  while (n < totalLength) {
    if (arrayA.length === a) {
      sortedArray.push(...arrayB.slice(b)); // TC: O(1)
      break;
    }

    if (arrayB.length === b) {
      sortedArray.push(...arrayA.slice(a)); // TC: O(1)
      break;
    }

    if (arrayA[a] < arrayB[b]) {
      sortedArray.push(arrayA[a]); // TC: O(1)
      a++; // TC: O(1)
    } else {
      sortedArray.push(arrayB[b]); // TC: O(1)
      b++; // TC: O(1)
    }

    n++;
  }

  return sortedArray;
}

// Time complexity: O(a + b) => O(n)
// Space complexity: O(a + b) => O(n)

console.log('-----------------------');
console.log(mergeArrays2(undefined, undefined));
console.log(mergeArrays2(undefined, undefined));
console.log(mergeArrays2(null, null));
console.log(mergeArrays2(123, 456));
console.log(mergeArrays2('abc', 'xyz'));
console.log(mergeArrays2([], []));
console.log(mergeArrays2([0, 3, 4, 31], [4, 6, 30]));
console.log(mergeArrays2([0, 3, 4, 31, 50, 70], [4, 6, 30]));
