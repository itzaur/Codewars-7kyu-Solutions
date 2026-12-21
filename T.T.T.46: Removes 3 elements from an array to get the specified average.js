/*
Description

You are given an array arr(length>=3) that contains some positive integers, try to remove 3 elements let the average of array equals to a specified value average.
Task

Complete function remove3Elements() that accepts two arguments arr and average. return an array that contains three elements which should be removed. The order of the three elements is arranged according to the sequence of the original array, you should not sort them. If there are more than one combinations meet the conditions, select the element that the index is smaller in the original array. If you can't find the 3 elements that match the condition, return an empty array [].
Example

remove3Elements([1,2,3,4],1) should return [2,3,4]

remove3Elements([1,2,3,4,5,6],4) should return [1,2,6]

remove3Elements([6,5,4,3,2,1],4) should return [6,2,1]

remove3Elements([6,5,4,3,2,1],5) should return [3,2,1]

remove3Elements([6,5,4,3,2,1],7) should return []

remove3Elements([1,2,3],0) should return [1,2,3]

remove3Elements([1,2,3],1) should return []

remove3Elements([1,2,3,4,5,7,8,9,5,1,3,5,4,52,0],0) should return []
*/
function remove3Elements(arr, average) {
  if (average === 0) return arr.length === 3 ? arr : [];

  const averageOfArray = (array) =>
    array.reduce((acc, el) => acc + el, 0) / array.length;

  return arr.reduce((acc, _, i) => {
    if (acc.length) return acc;

    for (let j = i + 1; j < arr.length; j++) {
      for (let k = j + 1; k < arr.length; k++) {
        const newArr = [...arr];

        newArr.splice(k, 1);
        newArr.splice(j, 1);
        newArr.splice(i, 1);

        if (averageOfArray(newArr) === average) {
          return [arr[i], arr[j], arr[k]];
        }
      }
    }

    return acc;
  }, []);
}

console.log(remove3Elements([1, 2, 3, 4], 1)); //[2,3,4]
console.log(remove3Elements([1, 2, 3, 4, 5, 6], 4)); //[1,2,6]
console.log(remove3Elements([6, 5, 4, 3, 2, 1], 4)); //[6,2,1]
console.log(remove3Elements([6, 5, 4, 3, 2, 1], 5)); //[3,2,1]
console.log(remove3Elements([6, 5, 4, 3, 2, 1], 7)); //[]
console.log(remove3Elements([1, 2, 3], 0)); //[1,2,3]
console.log(remove3Elements([1, 2, 3], 1)); //[]
console.log(
  remove3Elements([1, 2, 3, 4, 5, 7, 8, 9, 5, 1, 3, 5, 4, 52, 10], 0),
); //[]
