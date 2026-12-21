/*Description:
You stand at the end of a queue of sheep that hides one wolf. Warn the sheep directly in front of the wolf by its number, counting from the end. If the wolf is the closest animal to you, tell it to go away.

Kata: https://www.codewars.com/kata/5c8bfa44b9d1192e1ebd3d15*/

// Solution:
function warnTheSheep(queue) {
  let count = 0;
  for (let i = queue.length - 1; i >= 0; i--) {
    if (queue[queue.length - 1] === 'wolf') {
      return 'Pls go away and stop eating my sheep';
    } else if (queue[i] === 'sheep') {
      count++;
      if (queue[i - 1] === 'wolf') {
        return `Oi! Sheep number ${count}! You are about to be eaten by a wolf!`;
      }
    }
  }
}
