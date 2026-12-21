/*Description:
Given an array of one-minute steps ("n", "s", "e", "w"), check that the walk takes exactly ten minutes and ends where it started.

Kata: https://www.codewars.com/kata/54da539698b8a2ad76000228*/

// Solution:
function isValidWalk(walk) {
  if (walk.length !== 10) {
    return false;
  } else {
    let n = walk.filter((d) => d === 'n').length;
    let s = walk.filter((d) => d === 's').length;
    let e = walk.filter((d) => d === 'e').length;
    let w = walk.filter((d) => d === 'w').length;
    if (n === s && e === w) {
      return true;
    } else {
      return false;
    }
  }
}
