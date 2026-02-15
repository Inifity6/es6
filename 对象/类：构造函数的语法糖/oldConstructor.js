function Animal(type, name, age, sex) {
  this.type = type;
  this.name = name;
  this.age = age;
  this.sex = sex;
}

Animal.prototype.print = function () {
  console.log(`【种类】：${this.type}`);
  console.log(`【名字】：${this.name}`);
  console.log(`【年龄】：${this.age}`);
  console.log(`【公母】：${this.sex}`);
};

const dog = new Animal('狗', '阿黄', 3, '公');

dog.print();
dog.print();
dog.print();
