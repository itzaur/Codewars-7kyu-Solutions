/*
Description:

Create an OR function that takes a list of boolean values and runs OR against all of them, without ( depending on language ) the or keyword or the || operator,.

There will be between 0 and 6 elements ( inclusive ).
Return None, nil or a similar empty value for an empty list.
*/
function alternate(items) {
  return items.length === 0 ? null : items.reduce((acc, el) => acc + el) > 0;
}
//////////////////////////!SECTION
// alternate=i=>i.length?i.some(e=>e):null
//////////////////////////!SECTION
// const alternate = items => items.length === 0 ? null : items.includes(true)

console.log(alternate([])); //null
console.log(alternate([true])); //true
console.log(alternate([false])); //false
console.log(alternate([true, false, true])); //true
console.log(alternate([true, true, true])); //true
console.log(alternate([false, false, false])); //false
