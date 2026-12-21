/*Description:
Given a father's and son's current ages, return how many years ago the father was twice as old as his son, or in how many years he will be.

Kata: https://www.codewars.com/kata/5b853229cfde412a470000d0*/

// Solution:
const twiceAsOld = (dadYearsOld, sonYearsOld) => 2 * sonYearsOld >= dadYearsOld ? 2 * sonYearsOld - dadYearsOld : dadYearsOld - (2 * sonYearsOld);
