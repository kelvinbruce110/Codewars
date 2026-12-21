/*Description:
Split a string into pairs of characters. If the length is odd, complete the last pair with an underscore.

Kata: https://www.codewars.com/kata/515de9ae9dcfc28eb6000001*/

// Solution:
function solution(str) {
  let arr = [];
  if (str.length % 2 !== 0) {
    str += "_";
  }
  for (let i = 0; i < str.length; i += 2) {
    arr.push(str[i] + str[i + 1]);
  }
  return arr;
}
