/*
Description:

Implement the method indexOf (index_of in PHP), which accepts a linked list (head) and a value, and returns the index (zero based) of the first occurrence of that value if exists, or -1 otherwise.

For example: Given the list: 1 -> 2 -> 3 -> 3, and the value 3, indexOf / index_of should return 2.

The linked list is defined as follows:

function Node(data, next = null) {
  this.data = data;
  this.next = next;
}

Note: the list may be null and can hold any type of value.

Good luck!
*/
function indexOf(head, value, i = 0) {
  if (!head) return -1;
  if (head.data === value) return i;

  return indexOf(head.next, value, i + 1);
  ////////////////////////////!SECTION
  //   for (let index = 0, node = head; node; index++, node = node.next) {
  //     if (node.data === value) {
  //       return index;
  //     }
  //   }

  //   return -1;
}

console.log(indexOf(null, 17)); //-1
console.log(indexOf([1, 2, 3], 2)); //1
console.log(indexOf(['aaa', 'b', 'abc'], 'aaa')); //0
console.log(indexOf([17, '17', 1.2], 17)); //0
console.log(indexOf([17, '17', 1.2], '17')); //1
console.log(indexOf([1, 2, 3, 3], 3)); //2
