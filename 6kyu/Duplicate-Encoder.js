/*Description:
Convert a string so that each character becomes "(" if it appears only once in the string, or ")" if it appears more than once. Ignore upper and lower case.

Kata: https://www.codewars.com/kata/54b42f9314d9229fd6000d9c*/

// Solution:
function duplicateEncode(word) {
  var word = word.toLowerCase();
  var result = "";
  for (var i = 0; i < word.length; i++) {
    var count = 0;
    for (var j = 0; j < word.length; j++) {
      if (word[i] === word[j]) {
        count++;
      }
    }
    if (count === 1) {
      result += "(";
    } else {
      result += ")";
    }
  }
  return result;
}
