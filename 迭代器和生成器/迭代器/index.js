const arr = [1, 2, 3, 4, 5];
const iterator = {
  i: 0,
  next() {
    const result = {
      value: arr[this.i],
      done: this.i >= arr.length,
    };
    this.i++;
    return result;
  },
};
let data = iterator.next();
while (!data.done) {
  console.log(data.value);
  data = iterator.next();
}
console.log('迭代完成');

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [6, 7, 8, 9];
function createIterator(arr) {
  let i = 0;
  return {
    next() {
      const result = {
        value: arr[i],
        done: i >= arr.length,
      };
      i++;
      return result;
    },
  };
}
const iter1 = createIterator(arr1);
const iter2 = createIterator(arr2);

// 依次得到斐波那契数列前n位的值
function createFeiboIterator() {
  let prev1 = 1,
    prev2 = 2,
    n = 1;
  return {
    next() {
      let value;
      if (n <= 2) {
        value = 1;
      } else {
        value = prev1 + prev2;
      }
      const result = {
        value,
        done: false,
      };
      prev1 = prev2;
      prev2 = result.value;
      n++;
      return result;
    },
  };
}

const iteratorFeibo = createFeiboIterator();
