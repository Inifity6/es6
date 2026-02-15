function Person(firstName, lastName) {
  // 以前的判断方式
  // if (!(this instanceof Person)) {
  //   throw Error('该函数没有使用new来调用');
  // }
  if (new.target === undefined) {
    throw Error('该函数没有使用new来调用');
  }
  this.firstName = firstName;
  this.lastName = lastName;
  this.fullName = `${firstName} ${lastName}`;
}

const p1 = new Person('邓', '旭明');
console.log(p1);
