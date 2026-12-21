/*Description:
Return the sum of all multiples of 3 or 5 below the given number. Count a multiple of both only once, and return 0 for negative input.

Kata: https://www.codewars.com/kata/514b92a657cdc65150000006*/

// Solution:
function solution(number) {
  if (number < 0) {
    return 0;
  }
  var sumOfMultiples = 0;
  for (var i = 0; i < number; i++) {
    if ((i % 3 === 0) || (i % 5 === 0)) {
      sumOfMultiples += i;
    }
  }
  return sumOfMultiples;
}
