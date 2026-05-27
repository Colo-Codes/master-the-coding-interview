// What Causes Space Complexity?
// - Variables
// - Data Structures
// - Function Call
// - Allocations

function boooo(n) {
  for (let i = 0; i < n; i++) {
    console.log('booooo');
  }
}

boooo(5);

// - Time complexity: O(n) - Linear Time Complexity - Big O depends on the size of the input
// - Space complexity: O(1) - Constant Space Complexity - Big O is constant regardless of the
// size of the input (we only set a variable i, which takes up a constant amount of space)

function arrayOfHiNTimes(n) {
  var hiArray = [];
  for (let i = 0; i < n; i++) {
    hiArray[i] = 'hi';
  }
  return hiArray;
}

arrayOfHiNTimes(6);

// - Time complexity: O(n) - Linear Time Complexity - Big O depends on the size of the input
// - Space complexity: O(n) - Linear Space Complexity - Big O depends on the size of the input
// (we create an array that grows in size as n grows)
