const syb1 = Symbol.for();
const syb2 = Symbol.for();
console.log(syb1 === syb2);

const obj1 = {
  a: 1,
  b: 2,
  [syb1]: 3,
};

const obj2 = {
  a: 'a',
  b: 'b',
  [syb2]: 'c',
};

const obj = {
  x: 'x',
  y: 'y',
  [Symbol.for('z')]: 'z',
};
console.log(obj[Symbol.for('z')]);

const symbolFor = (() => {
  // 用于记录有哪些共享符号
  const global = {};
  return function (name) {
    if (!global[name]) {
      global[name] = Symbol(name);
    }
    return global[name];
  };
})();

const syb3 = symbolFor();
const syb4 = symbolFor();
console.log(syb4 === syb3);
