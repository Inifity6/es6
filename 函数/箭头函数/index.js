const obj = {
  count: 0,
  start() {
    setInterval(() => {
      this.count++;
      console.log(this.count);
    }, 1000);
  },
  regEvent() {
    window.onclick = () => {
      console.log(this.count);
    };
  },
  print() {
    console.log(this);
    console.log(this.count);
  },
  methed() {
    const func = () => {
      console.log(this);
      console.log(arguments);
    };
    func();
  },
};

const isOdd = (num) => num % 2 !== 0;

const sum = (a, b) => ({
  a,
  b,
  sum: a + b,
});

// obj.start();
obj.regEvent();
obj.print();
obj.methed(2);
console.log(isOdd(2));
