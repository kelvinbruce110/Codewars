/*Description:
Return the numbers in an array that are divisible by the given divisor.

Kata: https://www.codewars.com/kata/55edaba99da3a9c84000003b*/

// Solution:
function divisibleBy(numbers, divisor) {
  let div = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % divisor === 0) {
      div.push(numbers[i]);
    }
  }
  return div;
}
