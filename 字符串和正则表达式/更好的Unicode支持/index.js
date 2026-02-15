const text = '𠮷'; //占用了两个码元（32位）
console.log('字符串长度：', text.length);
console.log('使用正则测试：', /^.$/.test(text));
console.log('得到第一个码元：', text.charCodeAt(0));
console.log('得到第二个码元：', text.charCodeAt(1));
console.log('得到第一个码元：', text.charCodeAt(0).toString(16));
console.log('得到第二个码元：', text.charCodeAt(1).toString(16));

// 𠮷：\ud842\udfb7
console.log('得到第一个码点：', text.codePointAt(0));
console.log('得到第二个码点：', text.codePointAt(1));

/**
 * 判断字符串是32位，还是16位
 * @param {string} char 字符串
 * @param {i} i 指定的码元位置
 * @returns boolean
 */
function is32bit(char, i = 0) {
  // 如果码点大于了16位二进制的最大值，就是32位
  return char.codePointAt(i) > 0xffff;
}

/**
 * 得到一个字符串码点的真实长度
 * @param {string} str 字符串
 * @returns number
 */
function getLengthofCodePoint(str) {
  let len = 0;
  for (let i = 0; i < str.length; i++) {
    if (is32bit(str, i)) {
      // 当前字符串，在i这个位置，占用了两个码元
      i++;
    }
    len++;
  }
  return len;
}

console.log('𠮷是否是32位的：', is32bit('𠮷', 0));
console.log('ab𠮷ab的码点长度：', getLengthofCodePoint('ab𠮷ab'));
