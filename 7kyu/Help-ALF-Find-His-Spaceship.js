/* Description:
Late last night in the Tanner household, ALF was repairing his spaceship so he might get back to Melmac. Unfortunately for him, he forgot to put on the parking brake, and the spaceship took off during repair. Now it's hovering in space.
ALF has the technology to bring the spaceship home if he can lock on to its location.
Can you help ALF?
Given a map:
..........
..........
..........
.......X..
..........
..........
The map will be given in the form of a string with \n separating lines. The bottom left of the map is [0, 0]. X is ALF's spaceship.
In this example, the spaceship is at coordinates [7, 2].
If you find the spaceship, return an array of 2 integers [x, y] (JavaScript, CoffeeScript, Ruby) / a formatted string "[x, y]" (C++, Java).
If you cannot find the spaceship, return "Spaceship lost forever."
The map may not be square, but it will always be rectangular. There will be no leading or trailing newlines.*/

// Solution:
function findSpaceship(map) {
  if (!map.includes('X')) {
    return 'Spaceship lost forever.'
  } else {
    let rows = map.split('\n').reverse();
    for (let i = 0; i < rows.length; i++) {
      for (let n = 0; n < rows[i].length; n++) {
        if (rows[i][n] === 'X') {
          let location = [];
          location.push(n, i);
          return location;
        }
      }
    }
  }
}