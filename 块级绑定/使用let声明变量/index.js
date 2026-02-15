let div = document.getElementById('btnContainer');
for (let i = 1; i <= 10; i++) {
  let btn = document.createElement('button');
  btn.innerText = '按钮' + i;
  div.appendChild(btn);
  btn.onclick = function () {
    console.log(i);
  };
}

{
  let c = 'kevin';
  console.log(c);
}
