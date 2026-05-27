// What is the Big O of the below function? (Hint, you may want to go line by line)
function anotherFunChallenge(input) {
  let a = 5; // O(1)
  let b = 10; // O(1)
  let c = 50; // O(1)
  for (let i = 0; i < input; i++) {
    let x = i + 1; // O(n)
    let y = i + 2; // O(n)
    let z = i + 3; // O(n)
  } // O(n)
  for (let j = 0; j < input; j++) {
    let p = j * 2; // O(n)
    let q = j * 2; // O(n)
  } // O(n)
  let whoAmI = "I don't know"; // O(1)
}

// Total complexity:
// 1 + 1 + 1 + n + n + n + n + n + n + n + 1 = 4 + 7n
// O(4 + 7n) => O(n) - Linear Time Complexity - Big O depends on the size of the input
