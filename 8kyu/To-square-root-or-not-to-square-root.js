/*Description:
For each number in an array, take its square root if that is a whole number. Otherwise, square it.

Kata: https://www.codewars.com/kata/57f6ad55cca6e045d2000627*/

// Solution:
function squareOrSquareRoot(array) {
  let newArray = [];
  for (let i = 0; i < array.length; i++) {
    if (Number.isInteger(array[i] ** (1 / 2))) {
      newArray.push(array[i] ** (1 / 2));
    } else {
      newArray.push(array[i] ** 2);
    }
  }
  return newArray;
}
