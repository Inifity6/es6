function A() {}
Object.defineProperty(A, Symbol.hasInstance, {
  value: function (obj) {
    return false;
  },
});
const obj = new A();
console.log(A[Symbol.hasInstance](obj)); //false
console.log(obj instanceof A); //false

const arr1 = [3];
const arr2 = [5, 6, 7, 8];
arr2[Symbol.isConcatSpreadable] = false;
const obj1 = {
  0: 1,
  1: 2,
  length: 2,
  [Symbol.isConcatSpreadable]: true,
};
const result = arr1.concat(obj1);
console.log(result); //[3,1,2]
console.log(arr1.concat(arr2)); //[3,[5,6,7,8]]

class Temperature {
  constructor(degree) {
    this.degree = degree;
  }
  [Symbol.toPrimitive](type) {
    if (type === 'default') {
      return this.degree + '摄氏度';
    } else if (type === 'number') {
      return this.degree;
    } else if (type === 'string') {
      return this.degree + '℃';
    }
  }
}
const t = new Temperature(30);
console.log(t + '!'); //30摄氏度！
console.log(t / 2); //15
console.log(String(t)); //30℃

class Person {
  [Symbol.toStringTag] = 'Person';
}
const p = new Person();
const arr = [11124, 25636, 364];
console.log(Object.prototype.toString.apply(p)); //[object Person]
console.log(Object.prototype.toString.apply(arr)); //[object Array]
