/*Description:
Background
I have stacked some pool balls in a triangle.
Like this,
pool balls
Kata Task
Given the number of layers of my stack, what is the total height?
Return the height as multiple of the ball diameter.
Example
The image above shows a stack of 5 layers.
Notes
layers >= 0
approximate answers (within 0.001) are good enough*/

// Solution:
function stackHeight2d(layers) {
  if (layers === 0) {
    return 0;
  } else {
    let height = (1 + (((3 ** (1/2)) / 2) * (layers - 1)));
    return height.toFixed(3);
  }
}