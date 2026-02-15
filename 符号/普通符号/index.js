const syb = Symbol();
const syl = Symbol();
console.log(syb === syl);

const obj = {
  m: 'm',
  n: 'n',
  [Symbol()]: 'x',
};
