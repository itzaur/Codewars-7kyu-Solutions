/*
Description:

You are given two strings. In a single move, you can choose any of them, and delete the first (i.e. leftmost) character.

For Example:

    By applying a move to the string "where", the result is the string "here".
    By applying a move to the string "a", the result is an empty string "".

Implement a function that calculates the minimum number of moves that should be performed to make the given strings equal.
Notes

    Both strings consist of lowercase latin letters.
    If the string is already empty, you cannot perform any more delete operations.

*/
function shiftLeft(s, t) {
  const minLength = Math.min(s.length, t.length);
  let count = 0;

  while (
    count < minLength &&
    s[s.length - count - 1] === t[t.length - count - 1]
  ) {
    count++;
  }

  return s.length + t.length - count * 2;
}
////////////////////////////////////////!SECTION
// const shiftLeft = (s, t) =>
//   s === t
//     ? 0
//     : 1 +
//       (s.length > t.length
//         ? shiftLeft(s.slice(1), t)
//         : shiftLeft(s, t.slice(1)));

console.log(shiftLeft('test', 'west')); //2
console.log(shiftLeft('test', 'yes')); //7
console.log(shiftLeft('b', 'ab')); //1
