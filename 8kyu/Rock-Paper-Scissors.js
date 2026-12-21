/*Description:
Given two players' moves in rock paper scissors, return which player won, or "Draw!" if the moves are the same.

Kata: https://www.codewars.com/kata/5672a98bdbdd995fad00000f*/

// Solution:
const rps = (p1, p2) => {
  if (p1 == 'scissors' && p2 == 'paper') {
    return 'Player 1 won!';
  } else if (p1 == 'rock' && p2 == 'scissors') {
    return 'Player 1 won!';
  } else if (p1 == 'paper' && p2 == 'rock') {
    return 'Player 1 won!';
  } else if (p2 == 'scissors' && p1 == 'paper') {
    return 'Player 2 won!';
  } else if (p2 == 'rock' && p1 == 'scissors') {
    return 'Player 2 won!';
  } else if (p2 == 'paper' && p1 == 'rock') {
    return 'Player 2 won!';
  } else if (p1 == p2) {
    return 'Draw!'
  }
}
