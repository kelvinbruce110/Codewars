/*Description:
Given an array of "good" and "bad" ideas, return "Publish!" for one or two good ones, "I smell a series!" for more than two, and "Fail!" for none.

Kata: https://www.codewars.com/kata/57f222ce69e09c3630000212*/

// Solution:
function well(x) {
  if (!x.includes('good')) {
    return 'Fail!';
  } else {
    let goodVals = x.filter(word => word === 'good');
    if (goodVals.length > 2) {
      return 'I smell a series!';
    } else {
      return 'Publish!';
    }
  }
}
