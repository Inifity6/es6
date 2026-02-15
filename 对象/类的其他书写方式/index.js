const printName = 'print';
class Animal {
  constructor(type, name, age, sex) {
    this.type = type;
    this.name = name;
    this.age = age;
    this.sex = sex;
  }
  set age(age) {
    if (typeof age !== 'number') {
      throw new TypeError('age propetry must be a number');
    }
    if (age < 0) {
      age = 0;
    } else if (age > 1000) {
      age = 1000;
    }
    this._age = age;
  }
  get age() {
    return `${this._age}岁`;
  }

  [printName]() {
    console.log(`【种类】：${this.type}`);
    console.log(`【名字】：${this.name}`);
    console.log(`【年龄】：${this.age}`);
    console.log(`【公母】：${this.sex}`);
  }
}

const wolf = new Animal('狼', '旺财', 3, '公');

class Chess {
  constructor(name) {
    this.name = name;
  }
  static width = 50;
  static height = 50;
  static method() {}
}
console.log(Chess.width);

class Test {
  static a = 1;
  b = 2;
  c = 3;
  constructor() {
    this.d = this.b + this.c;
  }
}

const t = new Test();
console.log(t);

class Text {
  constructor() {
    this.a = 123;
  }
  print = () => {
    console.log(this.a);
  };
}

const t1 = new Text();
const t2 = new Text();
console.log(t1.print === t2.print);

const A = class {
  // 匿名类，类表达式
  a = 1;
  b = 2;
}

const a = new A();
console.log(a)