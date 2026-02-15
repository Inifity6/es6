/**
 * 可移动的矩形类
 * 属性：宽度，高度，横坐标，纵坐标，横向速度，纵向速度，对应的dom对象
 * xSpeed 横向速度，单位（像素/秒），正数向右，负数向左
 * ySpeed 纵向速度，单位（像素/秒），正数向下，负数向上
 */
class Rectangle {
  constructor(width, height, left, top, xSpeed, ySpeed, dom) {
    this.width = width;
    this.height = height;
    this.left = left;
    this.top = top;
    this.xSpeed = xSpeed;
    this.ySpeed = ySpeed;
    this.dom = dom;
    this.render();
  }

  render() {
    this.dom.style.width = this.width + 'px';
    this.dom.style.height = this.height + 'px';
    this.dom.style.left = this.left + 'px';
    this.dom.style.top = this.top + 'px';
  }

  /**
   *按照指定的时间和指定的速度移动矩形
   * @param {number} duration 秒
   */
  move(duration) {
    const xDis = this.xSpeed * duration;
    const yDis = this.ySpeed * duration;
    this.left = this.left + xDis;
    this.top = this.top + yDis;

    if (this.onMove) {
      this.onMove();
    }
    // 重新渲染

    this.render();
  }
}
