/*Description:
Convert words separated by dashes or underscores to camel case. The first word keeps its original capitalization.

Kata: https://www.codewars.com/kata/517abf86da9663f1d2000003*/

// Solution:
function toCamelCase(str) {
  var words = str.replace(/_/g, "-").split("-");
  for (var i = 1; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  return words.join("");
}
