function sendMessage(name) {
  return new Promise((resolve, reject) => {
    console.log(
      `邓哥->${name}：最近有谣言说我喜欢你，我澄清一下，那不是谣言😘`
    );
    console.log(`等待${name}的回复...`);
    setTimeout(() => {
      if (Math.random() <= 0.1) {
        resolve(`${name}->邓哥：我是九，你是三，除了你还是你😘`);
      } else {
        reject(`${name}->邓哥：邓哥你是个好人😜`);
      }
    }, 1000);
  });
}
