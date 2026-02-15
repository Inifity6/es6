const arr = ['a', 'b', 'c', 'd', [1, 2, 3, 4]];

const [n1, , , n2] = arr;
console.log(n1, n2);

const [, , , , [, , n]] = arr;
console.log(n);

const numbers = [1, 2, 3, { a: 4, b: 5 }];
const { a: A } = numbers[3];
console.log(A);
