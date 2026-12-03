/*
Description:

The flatMap() method first maps each element using a mapping function, then flattens the result into a new array. It is identical to a map followed by a flatten of depth 1, but flatMap is quite often useful and merging both into one method is slightly more efficient.

for example: we have an array arr = [0,1,2] , we have mapping function (x => [x, x+1]). we expect: arr.flatMap(x => [x, x+1]) = [0, 1, 1, 2, 2, 3]

Good luck!
*/
Array.prototype.flatMap = function (f) {
  return this.reduce((acc, el) => [...acc, ...f(el)], []);
  //////////////////////////////////!SECTION
  //   return [].concat(...this.map(f))
};

console.log([1].flatMap((x) => [x, x - 1, x + 2])); //[1, 0, 3]
console.log(['a'].flatMap((x) => [x, x, x])); //['a', 'a', 'a']
console.log([0, 2].flatMap((x) => [x, x, x])); //[0, 0, 0, 2, 2, 2]
console.log([].flatMap((x) => [x, x, x])); //[]
console.log([[], []].flatMap((x) => [x, x])); //[[], [], [], []]
