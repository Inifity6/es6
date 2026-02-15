const txt = String.raw`要是账上有五百个\n就原地养老`;
// console.log(txt);

const love1 = '生蚝',
  love2 = '牡蛎';
const text = tag`我喜欢吃${love1}和${love2}。`;
function tag(parts, ...regs) {
  // const values = Array.prototype.slice.apply(arguments).slice(1);
  let str = '';
  for (let i = 0; i < regs.length; i++) {
    str += parts[i] + regs[i];
    if (i === regs.length - 1) {
      str += parts[parts.length - 1];
    }
  }
  return str;
}

const textarea = document.getElementById('text');
const btn = document.getElementById('btn');
const content = document.getElementById('content');
btn.onclick = function () {
  content.innerHTML = safe`<p>
  ${textarea.value}
  </p>`;
};

function safe(parts, ...regs) {
  let str = '';

  for (let i = 0; i < regs.length; i++) {
    // const values = Array.prototype.slice.apply(arguments).slice(1);
    // const v = values.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const value = regs.map((str) =>
      str.replace(/</g, '&lt;').replace(/>/g, '&gt;')
    );
    str += parts[i] + value;
    if (i === regs.length - 1) {
      str += parts[parts.length - 1];
    }
  }
  return str;
}
