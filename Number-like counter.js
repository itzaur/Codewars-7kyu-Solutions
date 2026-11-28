/*
Description:

You're going to implement a simple counter class. The counter will start at zero, and every time its incr method is called, it will increase by 1.

There's one caveat: Your counter must act like a number and support arithmetic operations and comparisons.

For example:

let c = new Counter();
c.incr();     //  counter is now at 1
c + 1;        //  2
c > 1;        //  false
c > 0;        //  true
c == 1;       //  true
Math.sqrt(c); //  1

You are not required to support equality comparison between two Counter instances.
*/
class Counter {
  constructor(value = 0) {
    this.value = value;
  }

  incr() {
    this.value++;
  }

  valueOf() {
    return this.value;
  }
}

let c = new Counter();
let d = new Counter();
console.log(c == 0); //false
c.incr();
console.log(c > d); //false
console.log(c + d); //1
console.log(c * d); //0
c.incr();
c.incr();
c.incr();
console.log(Math.sqrt(c)); //2
