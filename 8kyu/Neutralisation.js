/*Description:
Compare two strings of "+" and "-" position by position. Keep the character where they match and put "0" where they differ.

Kata: https://www.codewars.com/kata/65128732b5aff40032a3d8f0*/

// Solution:
function neutralise(s1, s2) { // Here be dragons!
  // loop through the strings
  // compare elements of the same positinon
  // return a new string
  let neutralisedString = "";
  for (let i = 0; i < s1.length; i++) {
    if (s1[i] === s2[i]) {
      neutralisedString += s1[i];
    } else {
      neutralisedString += 0;
    }
  }
  return neutralisedString;
}
