let manyRectangles = []
let numrect = 100

function setup() {
    createCanvas(600, 600);
}

function draw() {
    drawRectangles();
}

function generateRectangles() {
    manyRectangles = []
    for (let i = 0; i < numrect; i++) {
        let rectangle = {
            x: random(550),
            y: random(550),
            width: random(5, 10),
            height: random(5, 10),
        }
        manyRectangles.push(rectangle);
    }
}

function drawRectangles() {
    background(255);
    for (let i in manyRectangles) {
        rect(manyRectangles[i].x, manyRectangles[i].y, manyRectangles[i].width, manyRectangles[i].height);
    }
    
}

function keyPressed() {
    
    if (keyCode == 70) {
        generateRectangles();
        drawRectangles();
        

    }
    
}