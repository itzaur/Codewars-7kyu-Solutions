/*
Description:
Area of an annulus

When given the length of the arrow as a, where a is an integer and ≥ 1, calculate the area of the annulus (the grey ring).

annulus

Round the answer to two decimal places. In case you need pi, you can use the standard Math.PI/M_PI.
*/
function annulusArea(a) {
  return +((Math.PI * a ** 2) / 4).toFixed(2);
}

console.log(annulusArea(7)); //38.48
console.log(annulusArea(13)); //132.73
