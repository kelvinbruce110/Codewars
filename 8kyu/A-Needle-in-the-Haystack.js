/*Description:
Find the string "needle" in an array of mixed values and return a message with its position.

Kata: https://www.codewars.com/kata/56676e8fabd2d1ff3000000c*/

// Solution:
function findNeedle(haystack) {
  for (let i = 0; i < haystack.length; i++) {
    if (haystack[i] === "needle") {
      return `found the needle at position ${i}`
    }
  }
}
