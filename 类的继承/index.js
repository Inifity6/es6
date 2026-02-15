class Animal {
  constructor(type, name, age, sex) {
    if (new.target === Animal) {
      throw TypeError('不能直接创建Anima的对象，应该通过子类创建');
    }
    this.type = type;
    this.name = name;
    this.age = age;
    this.sex = sex;
  }
  print() {
    console.log(`【种类】：${this.type}`);
    console.log(`【名字】：${this.name}`);
    console.log(`【年龄】：${this.age}`);
    console.log(`【公母】：${this.sex}`);
  }
}

class Dog extends Animal {
  constructor(name, age, sex) {
    super('犬类', name, age, sex);
    this.loves = '吃骨头';
  }
  print() {
    super.print();
    console.log(`【爱好】：${this.loves}`);
  }
  jiao() {
    console.log('汪汪！');
  }
}
