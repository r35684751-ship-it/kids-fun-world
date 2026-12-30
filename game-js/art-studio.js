const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const colorInput = document.getElementById("color");
const sizeInput = document.getElementById("size");
const statusText = document.getElementById("status");

let drawing = false;
let erasing = false;
let hindi = false;
let strokes = [];
let currentStroke = [];

function resizeCanvas() {
    const old = document.createElement("canvas");
    old.width = canvas.width;
    old.height = canvas.height;
    old.getContext("2d").drawImage(canvas, 0, 0);

    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    redraw();

    if (old.width && old.height && strokes.length === 0) {
        ctx.drawImage(old, 0, 0, old.width / ratio, old.height / ratio);
    }
}

function getPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {x:event.clientX - rect.left,y:event.clientY - rect.top};
}

function startDrawing(event) {
    event.preventDefault();
    drawing = true;
    currentStroke = [];
    const point = getPoint(event);
    currentStroke.push({
        x:point.x,y:point.y,
        color:erasing ? "#ffffff" : colorInput.value,
        size:Number(sizeInput.value),
        erase:erasing
    });
    canvas.setPointerCapture(event.pointerId);
    drawStroke(currentStroke);
}

function continueDrawing(event) {
    if (!drawing) return;
    event.preventDefault();
    const point = getPoint(event);
    const previous = currentStroke[currentStroke.length - 1];
    currentStroke.push({
        x:point.x,y:point.y,
        color:erasing ? "#ffffff" : colorInput.value,
        size:Number(sizeInput.value),
        erase:erasing
    });
    ctx.beginPath();
    ctx.moveTo(previous.x,previous.y);
    ctx.lineTo(point.x,point.y);
    ctx.strokeStyle = erasing ? "#ffffff" : colorInput.value;
    ctx.lineWidth = Number(sizeInput.value);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
}

function drawStroke(stroke) {
    stroke.forEach(point => {
        ctx.beginPath();
        ctx.arc(point.x,point.y,point.size/2,0,Math.PI*2);
        ctx.fillStyle = point.color;
        ctx.fill();
    });
}

function stopDrawing() {
    if (!drawing) return;
    drawing = false;
    strokes.push([...currentStroke]);
    currentStroke = [];
}

function redraw() {
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0,0,rect.width,rect.height);
    strokes.forEach(stroke => {
        if (stroke.length === 1) {
            const p = stroke[0];
            ctx.beginPath();
            ctx.arc(p.x,p.y,p.size/2,0,Math.PI*2);
            ctx.fillStyle = p.color;
            ctx.fill();
        } else {
            for (let i=1;i<stroke.length;i++) {
                const a=stroke[i-1],b=stroke[i];
                ctx.beginPath();
                ctx.moveTo(a.x,a.y);
                ctx.lineTo(b.x,b.y);
                ctx.strokeStyle=b.color;
                ctx.lineWidth=b.size;
                ctx.lineCap="round";
                ctx.stroke();
            }
        }
    });
}

canvas.addEventListener("pointerdown",startDrawing);
canvas.addEventListener("pointermove",continueDrawing);
canvas.addEventListener("pointerup",stopDrawing);
canvas.addEventListener("pointercancel",stopDrawing);
canvas.addEventListener("lostpointercapture",stopDrawing);

sizeInput.addEventListener("input",()=>{
    document.getElementById("sizeValue").textContent=sizeInput.value;
});

document.getElementById("eraser").addEventListener("click",()=>{
    erasing=!erasing;
    document.getElementById("eraser").classList.toggle("active",erasing);
    document.getElementById("eraser").textContent=erasing?"🖍️ Brush":"🧽 Eraser";
});

document.getElementById("undo").addEventListener("click",()=>{
    strokes.pop();
    redraw();
    statusText.textContent=hindi?"↩ पिछली ड्रॉइंग हटाई गई!":"↩ Last stroke undone!";
});

document.getElementById("clear").addEventListener("click",()=>{
    strokes=[];
    redraw();
    statusText.textContent=hindi?"कैनवास साफ हो गया!":"Canvas cleared!";
});

document.getElementById("save").addEventListener("click",()=>{
    const link=document.createElement("a");
    link.download="kids-fun-world-art.png";
    link.href=canvas.toDataURL("image/png");
    link.click();
    statusText.textContent=hindi?"🎉 आपकी ड्रॉइंग सेव हो गई!":"🎉 Your drawing has been saved!";
});

document.getElementById("language").addEventListener("click",()=>{
    hindi=!hindi;
    document.getElementById("subtitle").textContent=hindi?"अपनी सुंदर ड्रॉइंग बनाएँ!":"Create your own beautiful drawing!";
    statusText.textContent=hindi?"✨ अपनी कल्पना से चित्र बनाएँ!":"✨ Start drawing and show your creativity!";
    document.getElementById("eraser").textContent=erasing?"🖍️ Brush":"🧽 Eraser";
    document.getElementById("undo").textContent=hindi?"↩ वापस":"↩ Undo";
    document.getElementById("clear").textContent=hindi?"🗑 साफ करें":"🗑 Clear";
    document.getElementById("save").textContent=hindi?"⬇ चित्र सेव करें":"⬇ Save Drawing";
});

resizeCanvas();
window.addEventListener("resize",resizeCanvas);
