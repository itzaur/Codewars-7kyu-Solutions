/*
Description:

You are trying to make a checkerboard made up of X's and O's. You've implemented the function before in a different language but it just won't work. The function should create an n by n board of X's and O's.

For example (Input --> Output)

# n = 5 should give
[['X', 'O', 'X', 'O', 'X'],
 ['O', 'X', 'O', 'X', 'O'],
 ['X', 'O', 'X', 'O', 'X'],
 ['O', 'X', 'O', 'X', 'O'],
 ['X', 'O', 'X', 'O', 'X']]
*/
function makeCheckeredBoard(n) {
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (!((i + j) % 2) ? 'X' : 'O')),
  );
}

console.log(makeCheckeredBoard(5)); //[['X', 'O', 'X', 'O', 'X'],['O', 'X', 'O', 'X', 'O'],['X', 'O', 'X', 'O', 'X'],['O', 'X', 'O', 'X', 'O'],['X', 'O', 'X', 'O', 'X']]
