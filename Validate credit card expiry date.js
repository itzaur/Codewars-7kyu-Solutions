/*
Description:

It is a simple, real world task. You will receive a single string as input. It will have the month (2 digits) and year(2 or 4 digits). These are separated by one character ("-" or "/", maybe some spaces too). For example:

    02/21
    02 / 21
    02 / 2021
    02-2021

Assume that all dates are in the XXI century.

Your task is to write a function that returns true or false if the expiry date is not in the past. Note, current month should still return true.

Good luck.
*/
function checkExpiryValid(date) {
  const now = new Date();
  const [month, year] = date.split(/[-/]/);
  const fullYear = year.length === 2 ? `20${year}` : year;
  const end = new Date(fullYear, month - 1);

  return end >= new Date(now.getFullYear(), now.getMonth());
  //////////////////////////////////////////!SECTION
  //   return new Date() < new Date('20' + date.slice(-2), date.slice(0, 2), 1);
}

console.log(checkExpiryValid('03/15')); //false
console.log(checkExpiryValid('03/33')); //true
console.log(checkExpiryValid('03-15')); //false
console.log(checkExpiryValid('03 / 15')); //false
console.log(checkExpiryValid('03-2015')); //false
