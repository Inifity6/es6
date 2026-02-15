function print({ name, age, sex, adderss: { province, city } }) {
  console.log(`姓名：${name}`);
  console.log(`年龄：${age}`);
  console.log(`性别：${sex}`);
  console.log(`省份：${province}`);
  console.log(`城市：${city}`);
}

const user = {
  name: 'kevin',
  age: 11,
  sex: '男',
  adderss: {
    province: '四川',
    city: '成都',
  },
};

print(user);

function ajax({ method = 'get', url = '/abc' } = {}) {
  console.log(method, url);
}

ajax();
