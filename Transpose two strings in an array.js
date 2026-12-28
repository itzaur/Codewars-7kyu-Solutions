/*
Description:

You will be given an array that contains two strings. Your job is to create a function that will take those two strings and transpose them, so that the strings go from top to bottom instead of left to right.

Formatting:

    There should be one space in between the two characters
    If one string is longer than the other, there should be a space where the missing character from the shorter string would be
    Lines should be separated by a newline character. The last line should not contain a trailing newline.

Examples

['Hello','World']

-->
`
H W
e o
l r
l l
o d`

// or, with escape sequences:
"H W\ne o\nl r\nl l\no d"

Mismatched lengths:

['ab', '123'] -->
`
a 1
b 2
  3`
// or, with escape sequences:
"a 1\nb 2\n  3"
*/
function transposeTwoStrings([a, b]) {
  return Array.from(
    { length: Math.max(a.length, b.length) },
    (_, i) => `${a[i] || ` `} ${b[i] || ` `}`,
  ).join('\n');
}

console.log(transposeTwoStrings(['Hello', 'World'])); //"H W\ne o\nl r\nl l\no d"
console.log(transposeTwoStrings(['joey', 'louise'])); //"j l\no o\ne u\ny i\n  s\n  e"
console.log(transposeTwoStrings(['a', 'cat'])); //"a c\n  a\n  t"
console.log(transposeTwoStrings(['cat', ''])); //"c  \na  \nt  "
console.log(transposeTwoStrings(['!a!a!', '?b?b'])); //"! ?\na b\n! ?\na b\n!  "
