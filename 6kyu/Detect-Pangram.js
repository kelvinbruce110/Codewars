/*Description:
Check whether a string contains every letter of the alphabet at least once. Ignore case, numbers and punctuation.

Kata: https://www.codewars.com/kata/545cedaa9943f7fe7b000048*/

// Solution:
function isPangram(string) {
  let strs = string.toLowerCase().replace(/[^a-z]/g, '').split('');
  let uniStrs = new Set(strs);
  if (uniStrs.size >= 26) {
    return true;
  } else {
    return false;
  }
}
