console.log(NaN === NaN); // false
console.log(+0 === -0); // true

console.log(Object.is(NaN, NaN)); // true
console.log(Object.is(+0, -0)); // false

const obj = {
  a: 1,
  b: 2,
  0: 1,
  1: 2,
};

const obj2 = {
  d: 'f',
  g: 'k',
};

const obj3 = Object.assign(obj, obj2);

console.log(obj3 === obj); //true
console.log(obj3);
/**
 * {
 *  '0': 1,
 *  '1': 2,
 *  a: 1,
 *  b: 2,
 * d: 'f',
 * g: 'k'
 *  }
 * 属性名存在排序，
 * 先排数字，并按照升序排序
 * 再排其他，按照书写顺序排序
 */

const arr = Object.getOwnPropertyNames(obj);
console.log(arr);
/** 
Object.getOwnPropertyNames方法之前就存在，
只不过官方没有明确要求对属性的顺序如何排序，
完全由浏览器厂商决定
ES6规定了该方法返回字符串数组的排序方式如下：
先排数字，并按照升序排序
再排其他，按照书写顺序排序
 */

Object.setPrototypeOf(obj, obj3);
// 设置obj的隐式原型为obj3
// 相当于obj.__proto__ = obj3
