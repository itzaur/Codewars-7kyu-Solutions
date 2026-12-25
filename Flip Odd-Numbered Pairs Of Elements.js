/*
Description:
Task

You are given a list of numbers, and your job is to return a list with every odd-numbered pair of elements flipped around.
Example

[15,6,3,19,4,2,103] becomes [6,15,3,19,2,4,103]

In this example, the pairs [15,6] and [4,2] have been flipped, because they are pairs 1 and 3.
Notes

You will only be given lists with numbers.
*/
function flipPairs(xs) {
  let result = [];

  for (let i = 0; i < xs.length; i += 2) {
    result.push([xs[i], xs[i + 1] ?? null]);
  }

  return result
    .map((pair, i) => {
      if (!(i % 2)) {
        return pair.reverse();
      }

      return pair;
    })
    .flat()
    .filter((el) => el !== null);
  ////////////////////////////////////////////!SECTION
  //   const res = [...xs];

  //   for (let i = 1; i < res.length; i += 4) {
  //     [res[i - 1], res[i]] = [res[i], res[i - 1]];
  //   }

  //   return res;
}

console.log(flipPairs([15, 6, 3, 19, 4, 2, 103])); //[6,15,3,19,2,4,103]
console.log(flipPairs([1, 2, 3, 4])); //[2,1,3,4]
console.log(flipPairs([1, 2, 3, 4, 5, 6, 7, 8])); //[2,1,3,4,6,5,7,8]
