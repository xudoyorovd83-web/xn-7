//1-masala
// class Person{
//     constructor(ism ,yosh){
//         this.name=ism
//         this.age=yosh
//     }
//     greet(){
//         return  `Salom, mening ismim ${this.name}, yoshim ${this.age}`
//     }
// }
// let p1 = new Person("dilshod", 18)
// console.log(p1.greet());

//2-masala
// class BankAccount{
//     constructor(balance=0){
//         this.balance=balance
//     }
//     deposit(summa){
//         if(summa<=0){
//             return"summa noto'g'ri"
//         }
//         this.balance+=summa
//         return`sizning balansingizda: ${this.balance} bor`;
//     }
//     withdraw(summa){
//         if(summa <=0){
//             return"noto'gri numma"
//         }
//         if(summa >this.balance){
//             return "balanse yetari emas"
//         }
//         this.balance -=summa 
//         return "pul yechildi"
//     }

// }
// let Account=new BankAccount(100)
// console.log(Account.withdraw(500));

//3-masala
// class Rectangle {
//   constructor(width,height){
//     this.width =width
//     this.height =height
//   }
//   area() {
//     return this.width * this.height
//   }
//   perimeter() {
//     return 2 * (this.width + this.height)
//   }
// }
// let rect1 = new Rectangle(10,5)    
// console.log(rect1.perimeter()); 

//4-masala
// class Student {
//   constructor(ism, id,grades=[]) {
//     this.name = ism
//     this.id = id
//     this.grades = grades
//   }

//   calculateAverage() {
//     if (this.grades.length === 0) return 0

//     let sum = 0
//     for (let i = 0; i < this.grades.length; i++){
//       sum += this.grades[i]
//     }

//     return sum / this.grades.length
//   }
// }
// let student1 = new Student("ali", 101, [5, 4, 3, 5]);
// console.log(student1.calculateAverage()); 

//5-masala
// class Clock {
//   constructor() {
//     this.time = new Date()
//     this.timer = setInterval(() => {
//       this.time = new Date()
//     }, 1000)

//   }
//   displayTime() {
//     let hours = this.time.getHours().toString().padStart(2,"0")
//     let minutes = this.time.getMinutes().toString().padStart(2,"0")
//     let seconds = this.time.getSeconds().toString().padStart(2,"0")
//     return `${hours}:${minutes}:${seconds}`
//   }
//   stop() {
//     clearInterval(this.timer)
//   }
// }
// let clock = new Clock()
// setInterval(() => {
//   console.log(clock.displayTime())
// }, 1000)

//6-masala
// class Employee {
//   constructor(name, position, salary) {
//     this.name =name
//     this.position =position
//     this.salary =salary
//   }

//   giveRaise(percentage) {
//     if (percentage <= 0) {
//       return "musbat"
//     }

//     let increase = this.salary * (percentage / 100)
//     this.salary += increase

//     return `Yangi maosh: ${this.salary}`
//   }
// }
// let emp1 = new Employee("Ali", "Developer", 500)
// console.log(emp1.giveRaise(10))

//7-masala
// class Order {
//   constructor() {
//     this.items = {}
//   }
//   addItem(item, quantity){
//     const { name, price } = item

//     if (quantity <= 0 || price <= 0) {
//       return "narx noto'gri";
//     }

//     if (this.items[name]) {
//       this.items[name].quantity += quantity
//     } else {
//       this.items[name] = { price, quantity }
//     }
//   }
//   removeItem(item) {
//     const name = typeof item === "string" ? item : item.name
//     if (this.items[name]) {
//       delete this.items[name];
//     } else {
//       return "mahsulot topilmadi"
//     }
//   }

//   calculateTotal() {
//     let total = 0
//     for (let key in this.items) {
//       total += this.items[key].price * this.items[key].quantity
//     }
//     return total
//   }
// }
// let order = new Order();
// order.addItem({ name: "olma", price: 5 },1);
// console.log(order.calculateTotal());
// order.removeItem("olma");
// console.log(order.calculateTotal()); 

//8-masala
// class Calculator {
//   add(a, b) {
//     return a + b
//   }

//   subtract(a, b) {
//     return a - b
//   }

//   multiply(a, b) {
//     return a * b
//   }

//   divide(a, b) {
//     if (b === 0) {
//       return "xatolik"
//     }
//     return a / b
//   }
// }
// const calc = new Calculator()
// console.log(calc.add(5, 3));      
// console.log(calc.subtract(10, 4)); 
// console.log(calc.multiply(6, 7));  
// console.log(calc.divide(8, 2));   
// console.log(calc.divide(5, 0));  

//9-masala
// class Stack {
//   constructor() {
//     this.items = []
//   }
//   push(item) {
//     this.items.push(item)
//   }
//   pop() {
//     if (this.isEmpty()) {
//       return "bo'sh"
//     }
//     return this.items.pop()
//   }
//   isEmpty() {
//     return this.items.length === 0
//   }
// }
// let stack = new Stack()
// console.log(stack.isEmpty())
// stack.push(10)
// stack.push(50)
// console.log(stack.pop()); 
// console.log(stack.isEmpty());

//10-masala
// class Vehicle {
//   constructor(speed) {
//     this.speed = speed
//   }

//   getSpeed() {
//     return this.speed
//   }
// }
// class Car extends Vehicle {
//   constructor(speed, fuel) {
//     super(speed)
//     this.fuel = fuel
//   }

//   getFuel() {
//     return this.fuel
//   }
// }
// let car1 = new Car(120, 50)

// console.log(car1.getSpeed());
// console.log(car1.getFuel());
