const arr1 = [0, 45, 1531, 6];

const arr2 = [...arr1];
console.log(arr2, arr1 === arr2);

function createRandomNumber(length) {
  const arr = [];
  for (let i = 0; i < length; i++) {
    arr.push(Math.random());
  }
  return arr;
}

const number = createRandomNumber(10);
const arr = [...number];
console.log(arr);

const obj1 = {
  name: '邓哥',
  age: 18,
  address: {
    captial: '黑龙江',
    city: '哈尔滨',
  },
  loves: ['邓嫂', '嫂子2', '嫂子3'],
};

const obj2 = {
  ...obj1,
  address: {
    ...obj1.address,
  },
  loves: [...obj1.loves],
};
console.log(obj2);
