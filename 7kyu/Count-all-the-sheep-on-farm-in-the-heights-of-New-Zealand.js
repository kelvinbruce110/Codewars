/*Description:
Given the sheep counts for Friday and Saturday and the total number of sheep, return how many are still missing.

Kata: https://www.codewars.com/kata/58e0f0bf92d04ccf0a000010*/

// Solution:
function lostSheep(friday, saturday, total) {
  let sum = 0;
  for (let i = 0; i < friday.length; i++) {
    sum += friday[i];
  }
  for (let n = 0; n < saturday.length; n++) {
    sum += saturday[n];
  }
  return total - sum;
}
