/*Description:
Given three positive integers in a fixed order, return the largest result you can get by placing +, * and brackets between them.

Kata: https://www.codewars.com/kata/5ae62fcf252e66d44d00008e*/

// Solution:
function expressionMatter(a, b, c) {
  let array = [];
  array.push((a * b) + c);
  array.push(a * (b + c));
  array.push((a + b) * c);
  array.push(a + (b * c));
  array.push(a * b + c);
  array.push(a + b * c);
  array.push(a * b * c);
  array.push(a + b + c);
  return Math.max(...array);
}
