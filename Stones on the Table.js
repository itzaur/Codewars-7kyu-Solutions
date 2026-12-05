/*
Description:

There are some stones on Bob's table in a row, and each of them can be red, green or blue, indicated by the characters R, G, and B.

Help Bob find the minimum number of stones he needs to remove from the table so that the stones in each pair of adjacent stones have different colors.

Examples:

"RGBRGBRGGB"   => 1
"RGGRGBBRGRR"  => 3
"RRRRGGGGBBBB" => 9
*/
function solve(stones) {
  return stones.split``.reduce((acc, el, i, arr) => {
    return acc + (el === arr[i - 1] ? 1 : 0);
  }, 0);
}
////////////////////////////////////!SECTION
// const solve = (stones) => --stones.match(/(.)(?=\1)|$/g).length;

console.log(solve('')); //0
console.log(solve('RRGGBB')); //3
console.log(solve('RGBRGB')); //0
console.log(solve('BGRBBGGBRRR')); //4
console.log(solve('GBBBGGRRGRB')); //4
console.log(solve('GBRGGRBBBBRRGGGB')); //7
