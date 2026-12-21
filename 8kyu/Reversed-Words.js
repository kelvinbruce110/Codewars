/*Description:
Reverse the order of the words in a sentence.

Kata: https://www.codewars.com/kata/51c8991dee245d7ddf00000e*/

// Solution:
function reverseWords(str) {
  let words = str.split(" ");
  let revWords = [];
  for (let i = (words.length - 1); i >= 0; i--) {
    revWords.push(words[i]);
  }
  return revWords.join(" ");
}
