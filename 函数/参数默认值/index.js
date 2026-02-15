function createElement(
  name = 'div',
  container = document.querySelector('.container'),
  content
) {
  const ele = document.createElement(name);
  ele.innerHTML = content;
  container.appendChild(ele);
  
  return ele;
}

createElement(undefined,undefined,'click me')