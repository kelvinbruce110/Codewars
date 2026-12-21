/*Description:
Given an array of bird names, return it without the breeds that are geese, keeping the original order.

Kata: https://www.codewars.com/kata/57ee4a67108d3fd9eb0000e7*/

// Solution:
function gooseFilter(birds) {
  var geese = ["African", "Roman Tufted", "Toulouse", "Pilgrim", "Steinbacher"];
  let result = [];
  for (let i = 0; i < birds.length; i++) {
    if (!geese.includes(birds[i])) {
      result.push(birds[i]);
    }
  }
  return result;
};
