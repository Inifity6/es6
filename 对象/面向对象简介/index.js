function openFrige() {}

openFrige();

function elephantIn() {}
elephantIn();

function closeFrige() {}
closeFrige();

// 面向过程：思考的切入点是功能的步骤

function Frige() {}
Frige.prototype.openDoor = function () {};
Frige.prototype.closeDoor = function () {};
Frige.prototype.join = function (something) {
  this.openDoor();
  // 装东西
  this.closeDoor();
};

function Elephant() {}
// 面向对象：思考的切入点是对象的划分

const frige = new Frige();
frige.join(new Elephant());
