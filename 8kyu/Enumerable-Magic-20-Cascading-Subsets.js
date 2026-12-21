/*Description:
Given an array and a number n, return every group of n consecutive elements.

Kata: https://www.codewars.com/kata/545af3d185166a3dec001190*/

// Solution:
function eachCons(array, n) {
  let result = [];
  for (let i = 0; i < array.length - n + 1; i++) {
    result.push(array.slice(i, i + n));
  }
  return result;
}
