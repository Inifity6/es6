function getValues() {
  const inputs = document.querySelectorAll('input');
  const arr = [];
  inputs.forEach((item) => {
    arr.push(item.value);
  });
  return arr;
}

const btn = document.querySelector('button');
btn.onclick = function(){
  const numbers = getValues();
  const max = Math.max(...numbers);
  const min = Math.min(...numbers);
  spanmax.innerText = max;
  spanmin.innerText = min;
}