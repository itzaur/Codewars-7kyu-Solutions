/*
Description:

Your task is to add up letters to one letter.

The function will be given a variable amount of arguments, each one being a letter to add.
Notes:

    Letters will always be lowercase.
    Letters can overflow (see second to last example of the description)
    If no letters are given, the function should return 'z'

Examples:

addLetters('a', 'b', 'c') = 'f'
addLetters('a', 'b') = 'c'
addLetters('z') = 'z'
addLetters('z', 'a') = 'a'
addLetters('y', 'c', 'b') = 'd' // notice the letters overflowing
addLetters() = 'z'

Confused? Roll your mouse/tap over here
*/
function addLetters(...letters) {
  const ALPHABET_LENGTH = 26;
  const ASCII_OFFSET = 97;

  return letters.length === 0
    ? 'z'
    : String.fromCharCode(
        ((letters.reduce(
          (acc, el) => acc + el.charCodeAt(0) - (ASCII_OFFSET - 1),
          0,
        ) -
          1) %
          ALPHABET_LENGTH) +
          ASCII_OFFSET,
      );
}

console.log(addLetters('a', 'b', 'c')); //'f'
console.log(addLetters('a', 'b')); //'c'
console.log(addLetters('z')); // 'z'
