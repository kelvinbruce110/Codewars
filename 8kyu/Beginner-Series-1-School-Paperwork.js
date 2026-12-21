/*Description:
Given the number of classmates and the number of pages, return how many blank pages are needed in total. Return 0 if either value is negative.

Kata: https://www.codewars.com/kata/55f9b48403f6b87a7c0000bd*/

// Solution:
function paperwork(n, m) {
  if (n < 0 || m < 0) {
    return 0;
  } else {
    return n * m;
  }
}
