/*Description:
Return the given sentence with every word of five or more letters reversed.

Kata: https://www.codewars.com/kata/5264d2b162488dc400000001*/

// Solution:
function spinWords(string) {
  var string = string.split(" ");
  var fullString = [];
  for (var i = 0; i < string.length; i++) {
    if (string[i].length < 5) {
      fullString.push(string[i]);
    } else {
      var reversedString = [];
      for (var n = (string[i].length - 1); n >= 0; n--) {
        reversedString.push(string[i][n]);
      }
      reversedString = reversedString.join("");
      fullString.push(reversedString);
    }
  }
  return fullString.join(" ");
}
