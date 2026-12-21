/*Description:
Mangoes are sold as "3 for the price of 2". Return the total cost for a given quantity and price per mango.

Kata: https://www.codewars.com/kata/57a77726bb9944d000000b06*/

// Solution:
function mango(quantity, price) {
  let freeMangoes = Math.trunc(quantity / 3);
  return ((quantity - freeMangoes) * price);
}
