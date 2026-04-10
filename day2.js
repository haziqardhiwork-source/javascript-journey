// 1. Create function with input n
// 2. Create variable to count even numbers
// 3. Loop from 1 to n
// 4. For each number:
//    - if divisible by 2 AND 3 → special case
//    - else if divisible by 2 → even
//    - else → odd
// 5. Print each result
// 6. Print total numbers
// 7. Print total even numbers

function analyzeNumbers(n) {
  let evenCount = 0;

  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0 && i % 3 === 0) {
      console.log(i + " - Even & Multiple of 3");
      evenCount++;
    } else if (i % 2 === 0) {
      console.log(i + " - Even");
      evenCount++;
    } else {
      console.log(i + " - Odd");
    }
  }

  console.log("Total numbers: " + n);
  console.log("Total even numbers: " + evenCount);
}

// test
analyzeNumbers(6);