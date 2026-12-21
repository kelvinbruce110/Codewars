/*Description:
Convert a hexadecimal string to a decimal number.

Kata: https://www.codewars.com/kata/57a4d500e298a7952100035d*/

// Solution:
function hexToDec(hexString) { // hex number is a number that is in base 16.
  // it uses values 0-9 and A=10, B=11, C=12, D=13, E=14, F=15.
  // Every position is a multiple of 16.
  // I have to change this hex number into a decimal number.
  return Number.parseInt(hexString, 16);
}
