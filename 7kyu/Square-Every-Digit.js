/*Description:
Square each digit of a number, join the results together and return them as an integer.

Kata: https://www.codewars.com/kata/546e2562b03326a88e000020*/

// Solution:
function squareDigits(num) {
  num = String(num);
  var solution = "";
  for (var i = 0; i < num.length; i++) {
    solution += String(num[i] * num[i]);
  }
  solution = Number(solution);
  return solution;
}
