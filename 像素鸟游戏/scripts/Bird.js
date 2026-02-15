const birdDom = document.querySelector('.bird');
const birdStyles = getComputedStyle(birdDom);
const birdWidth = parseFloat(birdStyles.width);
const birdHeight = parseFloat(birdStyles.height);
const birdLeft = parseFloat(birdStyles.left);
const birdtop = parseFloat(birdStyles.top);
const gameDom = document.querySelector('.game');
const gameHeight = gameDom.clientHeight;

class Bird extends Rectangle {
  constructor() {
    super(birdWidth, birdHeight, birdLeft, birdtop, 0, 0, birdDom);
    this.g = 1500; //向下的加速度，单位：像素/秒²
    // 最大y坐标
    this.maxY = gameHeight - landHeight - this.height;
    // 小鸟的翅膀状态
    this.swingStatus = 1;
    // 翅膀煽动的计时器
    this.timer = null;
    this.render();
  }

  startSwing() {
    if (this.timer) {
      return;
    }
    this.timer = setInterval(() => {
      this.swingStatus++;
      if (this.swingStatus === 4) {
        this.swingStatus = 1;
      }
      this.render();
    }, 200);
  }

  stopSwing() {
    clearInterval(this.timer);
    this.timer = null;
  }

  render() {
    super.render();
    this.dom.className = `bird swing${this.swingStatus}`;
  }

  move(duration) {
    super.move(duration);
    this.ySpeed += this.g * duration;
  }

  onMove() {
    if (this.top < 0) {
      this.top = 0;
    } else if (this.top > this.maxY) {
      this.top = this.maxY;
    }
  }

  jump() {
    this.ySpeed = -450;
  }
}
