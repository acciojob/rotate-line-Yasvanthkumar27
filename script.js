//your JS code here. If required.
// global angle for rotation
var angle = 0;

// select the line
var line = document.getElementById("line");

// function to update rotation
function rotateLine() {
    angle = angle + 2; // increase by 2 degrees
    // keep it in [0, 360) – not necessary but nice
    if (angle >= 360) {
        angle = angle - 360;
    }

    // keep line centered and rotated
    line.style.transform = "translate(-50%, -50%) rotate(" + angle + "deg)";
}

// rotate every 20 milliseconds
setInterval(rotateLine, 20);