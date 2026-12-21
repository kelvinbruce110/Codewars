/*Description:
A box holds columns of cubes. Given a direction, "R" or "L", return the column heights after gravity pulls the cubes that way: ascending for "R", descending for "L".

Kata: https://www.codewars.com/kata/5f70c883e10f9e0001c89673*/

// Solution:
const flip = (d, a) => {
  if (d === 'R') {
    return a.sort((a, b) => a - b);
  } else if (d === 'L') {
    return a.sort((a, b) => b - a);
  }
}
