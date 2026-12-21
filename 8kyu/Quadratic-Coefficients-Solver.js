/*Description:
Given the two roots of a quadratic equation, return its coefficients [a, b, c], with a equal to 1.

Kata: https://www.codewars.com/kata/5d59576768ba810001f1f8d6*/

// Solution:
function quadratic(x1, x2) {
  let coefficients = [1];
  let b = -(x1 + x2);
  coefficients.push(b);
  let c = (x1 * x2);
  coefficients.push(c);
  return coefficients;
}
