/*Description:
Return a string of the given length made of alternating 1s and 0s, starting with 1.

Kata: https://www.codewars.com/kata/563b74ddd19a3ad462000054*/

// Solution:
function stringy(size) {
  let str = "1";
  for (let i = 1; i < size; i++) {
    if (str[i - 1] === "1") {
      str += "0";
    } else if (str[i - 1]) {
      str += "1";
    }
  }
  return str;
}
