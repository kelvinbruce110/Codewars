/*Description:
Add up the numbers in an array, leaving out one highest and one lowest value. Return 0 if the array is empty, null or too short.

Kata: https://www.codewars.com/kata/576b93db1129fcf2200001e6*/

// Solution:
function sumArray(array) { // I have to sum the element excluding the highest and lowest elements.
  let sum = 0;
  if (array === null) {
    return 0;
  } else if (!array || array.length < 3) {
    return 0;
  } else {
    let highest = Math.max(...array);
    let lowest = Math.min(...array);
    let indexOfHighest = array.indexOf(highest);
    array.splice(indexOfHighest, 1);
    let indexOfLowest = array.indexOf(lowest);
    array.splice(indexOfLowest, 1);
    for (let i = 0; i < array.length; i++) {
      sum += array[i];
    }
  }
  return sum;
}
