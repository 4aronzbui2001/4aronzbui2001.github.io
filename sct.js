let painter = document.getElementById("c1").getContext("2d")
let y = 190
let x = 10
let dy = 10
let dx = 5
let isRight = false
let isLeft = false
let upSteps = 0
let isJump = false
const g = 2
let jumpImpact = -35
setInterval(drawFrame, 20)
document.addEventListener("keydown", onkeydown)
document.addEventListener("keyup", onkeyup)

function onkeydown (event_object) {
    if (event_object.key === "d") {
        isRight = true
    } else if (event_object.key === "a") {
        isLeft = true
    } else if (event_object.key === " " || event_object.key === "w") {
        isJump = true
    }
}
function onkeyup (event_object) {
    if (event_object.key === "d") {
        isRight = false
    } else if (event_object.key === "a") {
        isLeft = false
    } else if (event_object.key === " " || event_object.key === "w") {
        isJump = false
    }
    
}
//draw a red dot
function drawPlayer () {
    painter.fillStyle = "#FF0000"
    painter.fillRect(x, y , 20, 20)
}


// Draw black background
function drawBackground () {
    painter.fillStyle = "#0e1010"
    painter.fillRect(0, 0, 400, 400)
}


// Call the functions and make it run
function drawFrame() {
    dy = dy + g
    y = y + dy

    if (isRight) {
        x = x + dx // x  += dx
    }

    if (isLeft) {
        x = x - dx // x  -= dx
    }

    if (x >= 400) {
        x = x - 400
    }   

    if (x < 0) {
        x = 400 + x
    }

    if (isLeft) {  
        x = x - dx
    }

    if (x < 0) {
        x = 0
    }

    if ( y > 380 ) {
        y = 380
        dy = 0
    }

    if (isJump) {
        dy = dy + jumpImpact
        isJump = false
    }


    drawBackground()
    drawPlayer()
}


