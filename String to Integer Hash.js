/*
Description:

Your mission is to implement Java's "public int hashCode()" method for any string, which takes in a string and converts it into an integer hash.

The function in general form for a string s of length n is:

hashCode(s) = s[0]*31^(n-1) + s[1]*31^(n-2) + ... + s[n-1]

Where ^ denotes exponentiation. As Java uses 32-bit integers to hold the hash value, all values should be kept as such.

e.g hashCode("hello world") should return 1794106052.
*/
hashCode = function (str) {
  const ASCII_OFFSET = 31;

  return str.split``.reduce((acc, el) => {
    return (acc * ASCII_OFFSET + el.charCodeAt(0)) | 0;
  }, 0);
};

console.log(hashCode('hello world')); //1794106052
console.log(hashCode('hello dave')); //-1605272966
console.log(hashCode('Codewars is awesome!!!')); //718208364);
