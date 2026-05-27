/*
- I need to write a function:
    - The function needs to receive 2 arrays and return 1 boolean
    - Find common elements between 2 arrays
    - Arrays might be empty
    - Arrays might not have common elements
    - Arrays might have 1 or more common elements
*/

const array_1 = ['a', 'b', 'c', 'x'];
const array_2 = ['z', 'y', 'i'];
const array_3 = ['z', 'y', 'x'];

/*
1. get an array A and B
2. iterate over the elements or array A
    2.1 compare element with elements in array B
    2.2 if elements match
        2.2.1 return true
3. if no matching elements
    3.1 return false
*/

function hasMatchingElements(array_1, array_2) {
  if (!Array.isArray(array_1) || !Array.isArray(array_2)) return false;
  if (!array_1.length || !array_2.length) return false;

  for (elOf_1 of array_1) {
    for (elOf_2 of array_2) {
      if (elOf_1 === elOf_2) return true;
    }
  }

  return false;
}

console.log(hasMatchingElements());
console.log(hasMatchingElements(array_1));
console.log(hasMatchingElements(array_1, 'a'));
console.log(hasMatchingElements(array_1, 100));
console.log(hasMatchingElements(array_1, null));
console.log(hasMatchingElements(array_1, array_2));
console.log(hasMatchingElements(array_1, array_3));

// Time Complexity: O(a * b) where a and b are the lengths of the two arrays
// Space Complexity: O(1)

console.log('------------------');

function hasMatchingElements_2(array_1, array_2) {
  if (!Array.isArray(array_1) || !Array.isArray(array_2)) return false;
  if (!array_1.length || !array_2.length) return false;

  const object_1 = {};
  for (let i = 0; i < array_1.length; i++) {
    if (!object_1[array_1[i]]) {
      object_1[array_1[i]] = array_1[i];
    }
  }

  for (el of array_2) {
    if (Object.hasOwn(object_1, el)) return true;
  }

  return false;
}

console.log(hasMatchingElements_2());
console.log(hasMatchingElements_2(array_1));
console.log(hasMatchingElements_2(array_1, 'a'));
console.log(hasMatchingElements_2(array_1, 100));
console.log(hasMatchingElements_2(array_1, null));
console.log(hasMatchingElements_2(array_1, array_2));
console.log(hasMatchingElements_2(array_1, array_3));

// Time Complexity: O(a + b) where a and b are the lengths of the two arrays
// Space Complexity: O(a) where a is the length of the first array (we create an object that grows in size as the first array grows)

console.log('------------------');

function hasMatchingElements_3(array_1, array_2) {
  if (!Array.isArray(array_1) || !Array.isArray(array_2)) return false;
  if (!array_1.length || !array_2.length) return false;

  return array_1.some(element => array_2.includes(element));
}

console.log(hasMatchingElements_3());
console.log(hasMatchingElements_3(array_1));
console.log(hasMatchingElements_3(array_1, 'a'));
console.log(hasMatchingElements_3(array_1, 100));
console.log(hasMatchingElements_3(array_1, null));
console.log(hasMatchingElements_3(array_1, array_2));
console.log(hasMatchingElements_3(array_1, array_3));

// Time Complexity: O(a * b) where a and b are the lengths of the two arrays (some is O(a) and includes is O(b))
// Space Complexity: O(1)
