/*Description:
Given two integers in any order, return the sum of all integers between them, including both. If they are equal, return that number.

Kata: https://www.codewars.com/kata/55f2b110f61eb01779000053*/

// Solution:
function getSum(a, b) {
  if (a === b) {
    return a;
  }
  var sum = 0;
  var start = Math.min(a, b);
  var end = Math.max(a, b);
  for (var i = start; i <= end; i++) {
    sum += i;
  }
  return sum;
}
