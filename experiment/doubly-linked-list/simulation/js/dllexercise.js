var busy = 0;

//Height and width of the boxes in linked lists
var rectWidth = 40;
var rectHeight = 50;
var nWidth = 127;
var nHeight = 93 * 0.9;
var numbers = [];
//Length of side of head in linked list
var headSize = 50;
var decider = 0;
//Distance between the boxes
var boxDist = 148;
var index,
  color_stopper,
  shift_stopper,
  keyc,
  numa,
  num,
  value,
  numb,
  color_stopperb;
var headX = 180;
var headY = 110;
var topgap = 170;
var leftgap = 120;
var ncolor = "white";
var scolor = "green";
var dcolor = "#9898fb";
var gtype = "dll";
var linegap = 90;
var numa = -1;
var box = new Image();
var tbox = new Image();
var sbox = new Image();
var boxline = new Image();
var arrowtriangle = new Image();
var arrowline = new Image();
var dot = new Image();
var reversetriangle = new Image();
var count = 5;
var linewidth = 2;
var lineheight = 63;
var dotwidth = 17;
var dotheight = 16;
var arrowtrianglewidth = 20;
var arrowtriangleheight = 14;
var canvas = document.getElementById("linkedlist");
var ctx = canvas.getContext("2d");
var asked = 0;
var ansl = 1;
var tvalues = [];
var quesnumbers = [];
var ques_string = document.getElementById("questionid");
var MAX_NODES = 8;

function handlers() {
  document.getElementById("head-insert").onclick = function () {
    insertAtHead();
  };
  document.getElementById("tail-insert").onclick = function () {
    insertAtTail();
  };
  document.getElementById("node-insert").onclick = function () {
    insertAtNode();
  };
  document.getElementById("submit-button").onclick = function () {
    check();
  };
  document.getElementById("reset-button").onclick = function () {
    reseter();
  };
  var newProblemBtn = document.getElementById("new-problem-button");
  if (newProblemBtn) {
    newProblemBtn.onclick = function () {
      newProblem();
    };
  }
  var removeBtn = document.getElementById("remove-button");
  if (removeBtn) {
    removeBtn.onclick = function () {
      deleter();
    };
  }
}

Array.prototype.insert = function (index, item) {
  this.splice(index, 0, item);
};
String.prototype.isNumber = function () {
  return /^-{0,1}\d+$/.test(this);
};
function clear() {
  document.getElementById("HeadtoBeInserted").value = "";
  document.getElementById("TailtoBeInserted").value = "";
  document.getElementById("AnytoBeInserted").value = "";
  document.getElementById("index").value = "";
}
function setObservation(message) {
  var observation = document.getElementById("ins");
  if (observation) observation.innerHTML = message;
}
function counter() {
  count--;
  if (count === 0) renderer();
}
function imgdeclarer() {
  box.onload = counter;
  tbox.onload = counter;
  sbox.onload = counter;
  boxline.onload = counter;
  arrowtriangle.onload = counter;
  arrowline.onload = counter;
  dot.onload = counter;
  reversetriangle.onload = counter;

  box.src = "static/img/slldemosearch-rectangle-19-copy-13@2x.png";
  tbox.src = "static/img/slldemoinsert-rectangle-19-copy-12@2x.png";
  sbox.src = "static/img/slldemosearch-rectangle-19-copy-14@2x.png";
  boxline.src = "static/img/slldemosearch-path-5@2x.png";
  arrowtriangle.src = "static/img/slldemosearch-triangle 4@2x.png";
  arrowline.src = "static/img/slldemosearch-path-15 4@2x.png";
  dot.src = "static/img/slldemosearch-oval-7-copy@2x.png";
  reversetriangle.src = "static/img/imageedit_2_7773519787.png";
}
imgdeclarer();
function drawBox(x, y, ind, color) {
  val = numbers[ind];

  if (ind == 0) {
    ctx.fillStyle = "#2180bc";
    ctx.font = "22px OpenSans-SemiBold";
    ctx.fillText("Null", x - 70, rectHeight / 2 + y + 35);
  }

  if (color == ncolor) ctx.drawImage(box, x, y, nWidth, nHeight);
  else if (color == scolor) ctx.drawImage(sbox, x, y, nWidth, nHeight);
  else ctx.drawImage(tbox, x, y, nWidth, nHeight);

  ctx.globalAlpha = 0.5;
  ctx.drawImage(
    boxline,
    x + linegap * 0.95,
    y + (nHeight - lineheight) / 2,
    linewidth,
    lineheight,
  );
  ctx.drawImage(
    boxline,
    x + linegap * 0.4,
    y + (nHeight - lineheight) / 2,
    linewidth,
    lineheight,
  );
  ctx.globalAlpha = 1;

  if (ind == numbers.length - 1) {
    ctx.drawImage(
      arrowtriangle,
      x + (linegap + 15 + 43 + 45) * 0.9,
      y + (nHeight - dotheight) / 2 - 10,
      20,
      14,
    );
    ctx.drawImage(
      arrowline,
      x + linegap + 15,
      y + (nHeight - dotheight) / 2 - 5,
      100 * 0.7,
      5,
    );
  } else {
    ctx.drawImage(
      arrowtriangle,
      x + (linegap + 15 + 43) * 0.9,
      y + (nHeight - dotheight) / 2 - 10,
      20,
      14,
    );
    ctx.drawImage(
      arrowline,
      x + linegap + 15,
      y + (nHeight - dotheight) / 2 - 5,
      55 * 0.6,
      5,
    );
  }

  ctx.drawImage(
    dot,
    x + (linegap + 15) * 0.9,
    y + (nHeight - dotheight) / 2 - 10,
    dotwidth,
    dotheight,
  );
  ctx.drawImage(
    dot,
    x + 12,
    y + (nHeight - dotheight) / 2 + 10,
    dotwidth,
    dotheight,
  );

  ctx.drawImage(
    arrowline,
    x + 13 - 55 * 0.6,
    y + (nHeight - dotheight) / 2 + 15,
    55 * 0.6,
    5,
  );

  ctx.drawImage(
    reversetriangle,
    x - 55 * 0.6 + 5,
    y + (nHeight - dotheight) / 2 + 12,
    20,
    14,
  );

  ctx.beginPath();
  if (color == ncolor) ctx.fillStyle = "#2180bc";
  else if (color == scolor) ctx.fillStyle = "#fff";
  else ctx.fillStyle = "#fff";

  ctx.font = "25px OpenSans-Regular";
  var ll = ctx.measureText(val).width;
  ctx.fillText(
    numbers[ind],
    x + (linegap * 0.55 - ll) / 2 + linegap * 0.4,
    rectHeight + y,
  );
  ctx.fill();
  ctx.closePath();
  ctx.stroke();
}
function drawArrow(startX, startY, endX, endY) {
  ctx.beginPath();
  var headlen = 20; // length of head in pixels
  var angle = Math.atan2(endY - startY, endX - startX);

  ctx.strokeStyle = "#d2d2d2";
  ctx.moveTo(startX, startY);
  ctx.lineTo(endX, endY);
  ctx.stroke();
  ctx.closePath();

  ctx.beginPath();
  ctx.moveTo(
    endX - headlen * Math.cos(angle - Math.PI / 6),
    endY - headlen * Math.sin(angle - Math.PI / 6),
  );
  ctx.lineTo(endX, endY);
  ctx.lineTo(
    endX - headlen * Math.cos(angle + Math.PI / 6),
    endY - headlen * Math.sin(angle + Math.PI / 6),
  );
  ctx.fillStyle = "#979091";
  ctx.fill();
  ctx.stroke();
  ctx.closePath();
}
function draw_head() {
  ctx.beginPath();
  ctx.font = "22px OpenSans-SemiBold";
  ctx.fillStyle = "#2f99d1";
  ctx.fillText("Head", headX - 20, headY - 30);
  ctx.closePath();
  ctx.stroke();

  ctx.beginPath();
  var radius = 7;
  ctx.arc(headX, headY, radius, 0, 2 * Math.PI, false);
  ctx.fillStyle = "#d7d7d7";
  ctx.strokeStyle = "#d7d7d7";
  ctx.fill();
  ctx.stroke();
  ctx.closePath();
}
function renderer() {
  ctx.clearRect(0, 0, 1360, 320);
  draw_head();
  drawArrow(headX, headY, headX, topgap);

  for (var i = 0; i < numbers.length - 1; i++) {
    drawBox(leftgap + i * boxDist, topgap, i, ncolor);
  }

  if (numbers.length > 0)
    drawBox(
      leftgap + (numbers.length - 1) * boxDist,
      topgap,
      numbers.length - 1,
      ncolor,
    );
  ctx.beginPath();
  ctx.font = "22px OpenSans-SemiBold";
  ctx.fillStyle = "#2f99d1";
  ctx.fillText(
    "Null",
    leftgap + numbers.length * boxDist + 55,
    topgap + rectHeight / 2 + 20,
  );
  ctx.fill();
  ctx.closePath();
}
function srenderer() {
  ctx.clearRect(0, 0, 1360, 320);
  draw_head();
  drawArrow(headX, headY, headX, topgap);
  drawBox(leftgap, topgap, 0, dcolor);
  for (var i = 1; i < numbers.length; i++) {
    drawBox(leftgap + i * boxDist, topgap, i, ncolor);
  }
  ctx.beginPath();
  ctx.font = "22px OpenSans-SemiBold";
  ctx.fillStyle = "#2f99d1";
  ctx.fillText(
    "Null",
    leftgap + numbers.length * boxDist + 55,
    topgap + rectHeight / 2 + 10,
  );
  ctx.fill();
  ctx.closePath();
}
function array_maker() {
  if (decider == 1) {
    numbers.push(value);
    setObservation("Node with value " + value + " inserted at tail.");
  }
  if (decider == 2) {
    numbers.insert(index, value);
    setObservation(
      "Node with value " + value + " inserted after node " + index + ".",
    );
  }
  if (decider == 3) numbers.splice(index - 1, 1);
  if (decider == 4) {
    numbers.unshift(value);
    setObservation("Node with value " + value + " inserted at head.");
  }
}
function nodeshift() {
  if (keyc == boxDist) {
    busy = 0;
    clearInterval(shift_stopper);
    array_maker();
    renderer();
    return;
  }

  if (keyc == -boxDist) {
    busy = 0;
    clearInterval(shift_stopper);
    array_maker();
    renderer();
    return;
  }

  ctx.clearRect(0, 0, 1360, 320);
  draw_head();
  if (decider == 4) drawArrow(headX, headY, headX + keyc, topgap);
  else drawArrow(headX, headY, headX, topgap);

  for (var i = 0; i < index - 1; i++) {
    drawBox(leftgap + i * boxDist, topgap, i, ncolor);
  }

  if (decider == 2) {
    i = index - 1;
    drawBox(leftgap + i * boxDist, topgap, i, ncolor);
  }

  for (var i = index; i < numbers.length; i++) {
    drawBox(leftgap + i * boxDist + keyc, topgap, i, ncolor);
  }
  ctx.beginPath();
  ctx.font = "22px OpenSans-SemiBold";
  ctx.fillStyle = "#2f99d1";
  ctx.fillText(
    "Null",
    leftgap + numbers.length * boxDist + 55 + keyc,
    topgap + rectHeight / 2 + 20,
  );
  ctx.fill();
  ctx.closePath();
  if (decider == 3) keyc = keyc - 1;
  else keyc = keyc + 1;
}
function colorer(last) {
  if (numa == last) {
    if (decider == 1) {
      array_maker();
      busy = 0;
      clearInterval(color_stopper);
      renderer();
    }

    if (decider == 2) {
      // busy stays set until nodeshift() finishes (it resets busy),
      // so a click during the shift cannot start a second animation.
      clearInterval(color_stopper);
      shift_stopper = setInterval(nodeshift, 1);
    }
    return;
  }

  ctx.clearRect(0, 0, 1360, 320);
  renderer();
  for (var i = 0; i < numbers.length; i++) {
    if (i != numa) drawBox(leftgap + i * boxDist, topgap, i, ncolor);
    else drawBox(leftgap + i * boxDist, topgap, i, dcolor);
  }
  ctx.beginPath();
  ctx.font = "22px OpenSans-SemiBold";
  ctx.fillStyle = "#2f99d1";
  ctx.fillText(
    "Null",
    leftgap + numbers.length * boxDist + 55 + keyc,
    topgap + rectHeight / 2 + 20,
  );
  ctx.fill();
  ctx.closePath();
  numa = numa + 1;
}

function insertAtHead() {
  if (busy == 1) {
    clear();
    return;
  } else busy = 1;
  var inputValue = document.getElementById("HeadtoBeInserted").value;
  value = parseInt(inputValue, 10);
  if (inputValue === "" || isNaN(value)) {
    document.getElementById("ins").innerHTML =
      "Invalid Entry! Please enter a valid number to insert at head.";
    busy = 0;
    clear();
    return;
  }
  index = 0;
  keyc = 0;
  decider = 4;
  if (numbers.length >= MAX_NODES) {
    document.getElementById("ins").innerHTML = "Only 8 nodes are allowed";
    busy = 0;
    clear();
    return;
  }
  clear();
  shift_stopper = setInterval(nodeshift, 1);
}

function insertAtTail() {
  if (busy == 1) {
    clear();
    return;
  } else busy = 1;
  numa = 0;
  keyc = 0;
  decider = 1;
  var inputValue = document.getElementById("TailtoBeInserted").value;
  value = parseInt(inputValue, 10);
  if (inputValue === "" || isNaN(value)) {
    document.getElementById("ins").innerHTML =
      "Invalid Entry! Please enter a valid number to insert at tail.";
    busy = 0;
    clear();
    return;
  }
  if (numbers.length >= MAX_NODES) {
    document.getElementById("ins").innerHTML = "Only 8 nodes are allowed";
    busy = 0;
    clear();
    return;
  }
  index = numbers.length;
  clear();
  color_stopper = setInterval(colorer, 500, index);
}

function insertAtNode() {
  if (busy == 1) {
    clear();
    return;
  } else busy = 1;
  numa = 0;
  keyc = 0;
  decider = 2;
  var idxInput = document.getElementById("index").value;
  var valInput = document.getElementById("AnytoBeInserted").value;
  var idx = parseInt(idxInput, 10);
  var val = parseInt(valInput, 10);
  if (
    idxInput === "" ||
    valInput === "" ||
    isNaN(idx) ||
    isNaN(val) ||
    idx < 0 ||
    idx > numbers.length
  ) {
    document.getElementById("ins").innerHTML = "Invalid index or value.";
    busy = 0;
    clear();
    return;
  }
  index = idx;
  value = val;
  if (numbers.length >= MAX_NODES) {
    document.getElementById("ins").innerHTML = "Only 8 nodes are allowed";
    clear();
    busy = 0;
    return;
  }
  index = Number(index);
  if (index > numbers.length - 1 || index < 1) {
    if (numbers.length == 0)
      document.getElementById("ins").innerHTML = "Linked List is empty!";
    else
      document.getElementById("ins").innerHTML =
        "Node position should lie between 1 and " +
        String(parseInt(numbers.length) - 1) +
        ". Use Insert At Tail to add a node after the last node.";
    clear();
    busy = 0;
    return;
  }
  clear();
  color_stopper = setInterval(colorer, 500, index);
}

function randomIntFromInterval(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function q2() {
  tvalues.length = 0;
  for (var i = 0; i < numbers.length; i++) {
    tvalues[i] = numbers[i];
  }

  // Never allow the question array to exceed 8 elements.
  var maxExtras = Math.min(3, MAX_NODES - tvalues.length);
  if (maxExtras <= 0) {
    for (var i = 0; i < tvalues.length - 1; i++) {
      ques_string.innerHTML = ques_string.innerHTML + " " + tvalues[i] + ",";
    }
    ques_string.innerHTML =
      ques_string.innerHTML + " " + tvalues[tvalues.length - 1];
    return;
  }
  var extras = randomIntFromInterval(1, maxExtras);

  for (var i = 0; i < extras; i++) {
    var temp = randomIntFromInterval(1, 100);
    var rindex = randomIntFromInterval(0, tvalues.length);
    tvalues.insert(rindex, temp);
  }

  for (var i = 0; i < tvalues.length - 1; i++) {
    ques_string.innerHTML = ques_string.innerHTML + " " + tvalues[i] + ",";
  }

  ques_string.innerHTML =
    ques_string.innerHTML + " " + tvalues[tvalues.length - 1];
}

function check() {
  ansl = 0;
  if (numbers.length != tvalues.length) ansl = 1;
  else {
    for (i = 0; i < numbers.length; i++) {
      if (tvalues[i] != numbers[i]) {
        ansl = 1;
        break;
      }
    }
  }
  if (ansl == 1) {
    document.getElementById("ins").innerHTML =
      "Wrong. Your list does not match the list in the question yet. Compare them and try again.";
  } else {
    document.getElementById("ins").innerHTML =
      "Correct! Your list matches the list in the question.";
  }
  clear();
}
function deleter() {
  if (busy == 1) {
    clear();
    return;
  } else busy = 1;
  var valueToRemove = document.getElementById("rightnode").value;
  var numericValue = Number(valueToRemove);
  var idx = numbers.findIndex(function (value) {
    return Number(value) === numericValue;
  });
  if (valueToRemove === "" || isNaN(numericValue)) {
    document.getElementById("rightnode").value = "";
    document.getElementById("ins").innerHTML =
      "Invalid entry. Please enter a valid number to remove.";
    busy = 0;
    return;
  }
  if (idx === -1) {
    document.getElementById("rightnode").value = "";
    document.getElementById("ins").innerHTML = "Value not found in the list.";
    busy = 0;
    return;
  }
  numbers.splice(idx, 1);
  document.getElementById("rightnode").value = "";
  document.getElementById("ins").innerHTML =
    "Node with value " + valueToRemove + " removed.";
  srenderer();
  busy = 0;
}

function llgenerator() {
  var count = Math.min(randomIntFromInterval(3, 6), MAX_NODES);

  for (let i = 0; i < count; i++) {
    var temp = randomIntFromInterval(1, 100);
    numbers.push(temp);
    quesnumbers.push(temp);
  }
}
var initialNumbers = [];
var initialQuestion = "";

function resetProblemState() {
  numbers.length = 0;
  for (var i = 0; i < initialNumbers.length; i++) {
    numbers.push(initialNumbers[i]);
  }
  if (typeof ques_string !== "undefined") {
    ques_string.innerHTML = "<b>Question:</b>Convert to" + initialQuestion;
  }
  clear();
  setObservation("Problem reset. You can continue from the starting state.");
  srenderer();
}

function newProblem() {
  numbers.length = 0;
  quesnumbers.length = 0;
  tvalues.length = 0;
  ques_string.innerHTML = "<b>Question:</b>Convert to";
  llgenerator();
  initialNumbers = numbers.slice();
  initialQuestion = "";
  q2();
  initialNumbers = numbers.slice();
  initialQuestion = ques_string.innerHTML.replace(
    "<b>Question:</b>Convert to",
    "",
  );
  setObservation("New problem generated.");
  srenderer();
}

function reseter() {
  resetProblemState();
}
initialNumbers = [];
llgenerator();
initialNumbers = numbers.slice();
q2();
initialQuestion = ques_string.innerHTML.replace(
  "<b>Question:</b>Convert to",
  "",
);
imgdeclarer();
srenderer();
