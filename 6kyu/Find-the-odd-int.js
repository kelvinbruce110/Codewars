/*Description:
Given an array of integers, find the one that appears an odd number of times.

Kata: https://www.codewars.com/kata/54da5a58ea159efa38000836*/

// Solution:
function findOdd(A) {
  var counts = {};
  for (var i = 0; i < A.length; i++) {
    var num = A[i];
    if (counts[num]) {
      counts[num]++;
    } else {
      counts[num] = 1;
    }
  }
  for (var num in counts) {
    if (counts[num] % 2 !== 0) {
      return Number(num);
    }
  }
}
