const text = 'Hello World!!!';
const reg = /W\w+/;

console.log(reg.test(text));
const reg1 = /W\W+/y;
// reg1.lastIndex = 6;
console.log(reg1.lastIndex, reg1.test(text));
