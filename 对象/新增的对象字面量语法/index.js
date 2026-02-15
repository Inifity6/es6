const prop1 = 'name',
  prop2 = 'age',
  prop3 = 'sayHello';

const user = {
  [prop1]: '邓旭明',
  [prop2]: 100,
  [prop3]() {
    console.log(this[prop1], this[prop2]);
  },
};

user[prop3]();

console.log(user)
