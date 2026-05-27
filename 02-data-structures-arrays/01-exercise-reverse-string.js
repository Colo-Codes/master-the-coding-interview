// Write a function that takes a string as input and returns the string reversed.

function reverseString(string) {
  if (typeof string !== 'string' || !string.length) return '';

  const stringArray = string.split('');
  const numberOfChars = stringArray.length - 1;
  let tempChar;

  for (let i = 0; i < stringArray.length / 2; i++) {
    tempChar = stringArray[numberOfChars - i];
    stringArray[numberOfChars - i] = stringArray[i];
    stringArray[i] = tempChar;
  }

  return stringArray.join('');
}

// Time complexity: O(n) - Linear Time Complexity - Big O depends on the size of the input (we need to iterate through the string once)
// Space complexity: O(n) - Linear Space Complexity - Big O depends on the size of the input (we create an array that grows in size as the input string grows)

console.log('>>> no arg         :', reverseString());
console.log('>>> null arg       :', reverseString(null));
console.log('>>> undefined arg  :', reverseString(undefined));
console.log('>>> empty string   :', reverseString(''));
console.log('>>> number arg     :', reverseString(123));
console.log('>>> array arg      :', reverseString([]));
console.log('>>> single char    :', reverseString('a'));
console.log('>>> palindrome     :', reverseString('madam'));
console.log('>>> Hello, World!  :', reverseString('Hello, World!'));

const modernReverseString = string => {
  if (typeof string !== 'string' || !string.length) return '';

  return [...string].reverse().join('');
};

// Time complexity: O(n) - Linear Time Complexity - Big O depends on the size of the input (we need to iterate through the string once)
// Space complexity: O(n) - Linear Space Complexity - Big O depends on the size of the input (we create an array that grows in size as the input string grows)

console.log('------------------');
console.log('>>> no arg         :', modernReverseString());
console.log('>>> null arg       :', modernReverseString(null));
console.log('>>> undefined arg  :', modernReverseString(undefined));
console.log('>>> empty string   :', modernReverseString(''));
console.log('>>> number arg     :', modernReverseString(123));
console.log('>>> array arg      :', modernReverseString([]));
console.log('>>> single char    :', modernReverseString('a'));
console.log('>>> palindrome     :', modernReverseString('madam'));
console.log('>>> Hello, World!  :', modernReverseString('Hello, World!'));
