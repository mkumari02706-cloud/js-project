// const employees = {
//     caltxt() {
//         console.log("Hello from employees");
//     }
// };

// const karanarjun = {
//     salary: 100000
// };

// // prototype link
// karanarjun.__proto__ = employees;

// // call
// karanarjun.caltxt();
// class toyata {
//     start() {
//         console.log("toyota started");
//     }
//     stop() {
//         console.log("toyota stopped");
//     }
//     set price(value) {
//         this._price = value;
//     }
// }   
// let innova = new toyata();//object creation
// let fortuner = new toyata();//object creation
// fortuner.price =setprice(500000);
// innova.start()
// console. log(typeof undefined) ; // undefined
// console. log(typeof null) ; // object
console.log("Hello world");
class Person {
  constructor(name) {
    this.species = "homo sapiens";
    this.name = name;
  }
  eat() {
    console.log("eat");
  }
}

class Engineer extends Person {
  constructor(name) {
    super(name);
  }   
  work() {
    super.eat();
    console.log("solve problems, build something");
  }
}

let engobj = new Engineer("sharma");
engobj.work();