//to test if input is busy or not
var busy = 0;
var MAX_NODES = 8;
//Height and width of the boxes in linked lists
var rectWidth = 40;
var rectHeight = 50;
var nWidth = 127;
var nHeight = 93 * 0.9;
//Initial numbers array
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
var headY = 60;
var topgap = 130;
var leftgap = 120;
var dotradius = 4;
var ncolor = "white";
var scolor = "green";
var dcolor = "#9898fb";
var gtype = "cll";
var linegap = 90;
var box = new Image(); //Node Image
var tbox = new Image(); //Blue Node Image
var sbox = new Image(); //Green Node Image
var boxline = new Image(); //Box Line
var arrowtriangle = new Image();
var arrowline = new Image();
var dot = new Image();
var reversetriangle = new Image();
var count = 6;
var linewidth = 2;
var lineheight = 63;
var dotwidth = 17;
var dotheight = 16;
var arrowtrianglewidth = 20;
var arrowtriangleheight = 14;

var headDot;
var headLine;

var searchover = 0;

//Declare Canvas according to given size
var canvas = document.getElementById("linkedlist");
var ctx = canvas.getContext("2d");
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
  document.getElementById("search-button").onclick = function () {
    search_num();
  };
  document.getElementById("remove-button").onclick = function () {
    deleter();
  };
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
  document.getElementById("toBeSearched").value = "";
  document.getElementById("rightnode").value = "";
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

  if (color == ncolor) ctx.drawImage(box, x, y, nWidth, nHeight);
  else if (color == scolor) ctx.drawImage(sbox, x, y, nWidth, nHeight);
  else ctx.drawImage(tbox, x, y, nWidth, nHeight);

  ctx.globalAlpha = 0.5;
  ctx.drawImage(
    boxline,
    x + linegap * 0.9,
    y + (nHeight - lineheight) / 2,
    linewidth,
    lineheight,
  );
  ctx.globalAlpha = 1;

  if (ind == numbers.length - 1) {
    ctx.beginPath();
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#979091";
    ctx.moveTo(x + (linegap + 15) * 0.9 + 1, y + (nHeight - dotheight) / 2);
    ctx.lineTo(x + (linegap + 15) * 0.9 + 50, rectHeight / 2 + y + 10);
    ctx.lineTo(x + (linegap + 15) * 0.9 + 50, rectHeight / 2 + y + 65);
    ctx.lineTo(65, rectHeight / 2 + y + 65);
    ctx.lineTo(65, rectHeight / 2 + y + 10);
    ctx.stroke();

    ctx.closePath();
    drawArrow(65, rectHeight / 2 + y + 10, 120, rectHeight / 2 + y + 10);
  } else {
    ctx.drawImage(
      arrowtriangle,
      x + (linegap + 15 + 43) * 0.9,
      y + (nHeight - dotheight) / 2 - 5,
      20,
      14,
    );
    ctx.drawImage(
      arrowline,
      x + linegap + 15,
      y + (nHeight - dotheight) / 2,
      55 * 0.6,
      5,
    );
  }

  ctx.drawImage(
    dot,
    x + (linegap + 15) * 0.9,
    y + (nHeight - dotheight) / 2 - 5,
    dotwidth,
    dotheight,
  );

  ctx.beginPath();
  if (color == ncolor) ctx.fillStyle = "#2180bc";
  else if (color == scolor) ctx.fillStyle = "#fff";
  else ctx.fillStyle = "#fff";

  ctx.font = "25px OpenSans-Regular";
  var ll = ctx.measureText(val).width;
  ctx.fillText(numbers[ind], x + (linegap - ll) / 2, rectHeight + y);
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
}
function array_maker() {
  if (
    (decider == 1 || decider == 2 || decider == 4) &&
    numbers.length >= MAX_NODES
  ) {
    setObservation("Only 8 nodes are allowed");
    return;
  }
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
  numa = numa + 1;
}
function searcher(val) {
  searchover = 0;

  if (numb == numbers.length) {
    searchover = 1;
    clearInterval(color_stopperb);
    busy = 0;
    renderer();
    document.getElementById("ins").innerHTML = "Value not found!";
    return;
  }

  ctx.clearRect(0, 0, 1360, 320);
  draw_head();
  drawArrow(headX, headY, headX, topgap);

  for (var i = 0; i < numbers.length - 1; i++) {
    if (i != numb) drawBox(leftgap + i * boxDist, topgap, i, ncolor);
    else {
      if (numbers[i] == val) {
        searchover = 1;
        drawBox(leftgap + i * boxDist, topgap, i, scolor);
        document.getElementById("ins").innerHTML =
          "Value found at position " + (i + 1) + ".";
        clearInterval(color_stopperb);
        if (decider == 5) busy = 0;
      } else drawBox(leftgap + i * boxDist, topgap, i, dcolor);
    }
  }

  if (numb != numbers.length - 1)
    drawBox(
      leftgap + (numbers.length - 1) * boxDist,
      topgap,
      numbers.length - 1,
      ncolor,
    );
  else {
    if (numbers[numb] == val) {
      searchover = 1;
      drawBox(leftgap + (numbers.length - 1) * boxDist, topgap, i, scolor);
      clearInterval(color_stopperb);
      document.getElementById("ins").innerHTML =
        "Value found at position " + (numb + 1) + ".";
      if (decider == 5) busy = 0;
    } else drawBox(leftgap + (numbers.length - 1) * boxDist, topgap, i, dcolor);
  }

  if (searchover == 1 && decider == 3) {
    if (index != 0) {
      setTimeout(function () {
        shift_stopper = setInterval(nodeshift, 1);
      }, 1000);
    }
  }
  numb = numb + 1;
}
function insertAtHead() {
  if (busy == 1) {
    clear();
    return;
  } else busy = 1;
  num = 0;
  var inputValue = document.getElementById("HeadtoBeInserted").value;
  value = parseInt(inputValue, 10);
  if (inputValue === "" || isNaN(value)) {
    document.getElementById("ins").innerHTML =
      "Please enter a valid number to insert at head.";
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
    return;
  }
  clear();
  document.getElementById("ins").innerHTML =
    "Next of new node is pointed to the head node. Head pointer is now pointed to the new node.";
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
      "Invalid input! Please enter a valid number to insert at tail.";
    busy = 0;
    clear();
    return;
  }
  index = numbers.length;

  if (numbers.length >= MAX_NODES) {
    document.getElementById("ins").innerHTML = "Only 8 nodes are allowed";
    clear();
    busy = 0;
    return;
  }
  clear();
  document.getElementById("ins").innerHTML =
    "Next of last node is pointed to the new node. Next of new node is pointed to the head node.";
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
  if (idxInput === "" || valInput === "") {
    document.getElementById("ins").innerHTML =
      "Please enter both index and value.";
    busy = 0;
    clear();
    return;
  }
  var idx = parseInt(idxInput, 10);
  var val = parseInt(valInput, 10);
  if (isNaN(idx) || isNaN(val) || idx < 0 || idx > numbers.length) {
    document.getElementById("ins").innerHTML =
      "Invalid index or value for insert at node.";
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
  document.getElementById("ins").innerHTML =
    "Next of new node is pointed to the next of nth node. Next of nth node is pointed to the new node. Where n = " +
    index;
  color_stopper = setInterval(colorer, 500, index);
}
function deleter() {
  if (busy == 1) {
    clear();
    return;
  } else busy = 1;
  var val = document.getElementById("rightnode").value;
  var idx = numbers.indexOf(parseInt(val, 10));
  if (val === "" || isNaN(parseInt(val, 10))) {
    clear();
    document.getElementById("ins").innerHTML =
      "Invalid input! Please enter a valid number to remove.";
    busy = 0;
    return;
  }
  if (idx === -1) {
    clear();
    document.getElementById("ins").innerHTML = "Value not found!";
    busy = 0;
    return;
  }
  numbers.splice(idx, 1);
  document.getElementById("rightnode").value = "";
  document.getElementById("ins").innerHTML =
    "Node with value " + val + " removed.";
  renderer();
  busy = 0;
}

function search_num() {
  if (busy == 1) {
    clear();
    return;
  } else busy = 1;
  var val = document.getElementById("toBeSearched").value;
  clear();
  if (val === "" || isNaN(parseInt(val, 10))) {
    document.getElementById("ins").innerHTML =
      "Invalid Entry! Please enter a valid number to search.";
    busy = 0;
    return;
  }
  // Animate the search node by node (as in the DLL practice page).
  decider = 5;
  numb = 0;
  value = val;
  color_stopperb = setInterval(searcher, 500, value);
}
