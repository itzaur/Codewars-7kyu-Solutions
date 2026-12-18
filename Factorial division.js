/*
Description:

You have to define a function to calculate the division of two factorial numbers. This can be useful for large numbers.

In mathematics, the factorial of integer n is written as n!. It is equal to the product of n and every integer preceding it. For example: 5! = 5 * 4 * 3 * 2 * 1 = 120.

Some hints: We can see that (n + 1)! = (n + 1) * n!. So (n + 1)! / n! = (n + 1)

We know that 0! = 1 (because n! = (n + 1)! / (n + 1) therefore 0! = 1! / 1 = 1)

And your solution should be able to calculate n! / d!.

*** Please, don't worry about the parameters. You will only receive positive integers, and the first one will be greater than the second one
*/
function factorialDivision(n, d) {
  return n === d ? 1n : n * factorialDivision(n - 1n, d);
  //////////////////////////////////////!SECTION
  //   let res = 1n;

  //   while (n > d) {
  //     res *= n--;
  //   }

  //   return res;
}

console.log(factorialDivision(5n, 3n)); //20n
console.log(factorialDivision(8n, 5n)); //336n
console.log(factorialDivision(10000n, 9999n)); //10000n
console.log(factorialDivision(98n, 90n)); //6345015248033280n
console.log(factorialDivision(262n, 256n)); //305328778307280n
console.log(factorialDivision(9741n, 9737n)); //8998013414063880n
