/*Description:
Take a non-negative integer and rearrange its digits from highest to lowest to make the largest possible number.

Kata: https://www.codewars.com/kata/5467e4d82edf8bbf40000155*/

// Solution:
function descendingOrder(number) {
  return Number(
    String(number)
    .split("")
    .sort((a, b) => b - a)
    .join("")
  );
}
