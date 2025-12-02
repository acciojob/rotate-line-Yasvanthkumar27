// global angle for rotation
var angle = 0;

// function to update rotation
function rotateLine() {
    // get the line element each time
    var line = document.getElementById("line");

    // if line is not in DOM yet, do nothing (avoids error)
    if (!line) {
        return;
    }

    // ensure the required CSS properties
    line.style.position = "absolute";
    line.style.width = "200px";
    line.style.height = "2px";
    line.style.backgroundColor = "black";
    line.style.top = "50%";
    line.style.left = "50%";
    line.style.transformOrigin = "center center";

    // update angle: +2 degrees every 20ms
    angle = angle + 2;
    if (angle >= 360) {
        angle = angle - 360;
    }

    // keep it centered and rotated
    line.style.transform = "translate(-50%, -50%) rotate(" + angle + "deg)";
}

// start rotation – runs every 20 milliseconds
setInterval(rotateLine, 20);
