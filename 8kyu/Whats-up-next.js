/*Description:
Given a sequence and an item, return the element that comes right after the first occurrence of that item, or undefined if there is none.

Kata: https://www.codewars.com/kata/542ebbdb494db239f8000046*/

// Solution:
function nextItem(xs, item) {
  let found = false;
  for (const value of xs) {
    if (found) {
      return value;
    }
    if (value === item) {
      found = true;
    }
  }
  return undefined;
}
