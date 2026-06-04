function hitungKartesian() {

let A = document.getElementById("setA").value
.split(",").map(x => x.trim()).filter(x => x !== "");

let B = document.getElementById("setB").value
.split(",").map(x => x.trim()).filter(x => x !== "");

if(A.length === 0 || B.length === 0){
alert("Isi himpunan!");
return;
}

let hasil = [];

for(let i=0;i<A.length;i++){
for(let j=0;j<B.length;j++){
hasil.push(`(${A[i]},${B[j]})`);
}
}

document.getElementById("jumlah").innerHTML =
`Jumlah anggota = ${hasil.length}`;

document.getElementById("hasil").innerHTML =
`{ ${hasil.join(", ")} }`;

drawCartesian(A,B);
}

// DIAGRAM
function drawCartesian(A,B){

const canvas=document.getElementById("cartesianCanvas");
const ctx=canvas.getContext("2d");

ctx.clearRect(0,0,400,400);

const isNum = arr => arr.every(v=>!isNaN(v));

if(!isNum(A)||!isNum(B)){
ctx.fillStyle="white";
ctx.fillText("Diagram hanya angka",100,200);
return;
}

A=A.map(Number);
B=B.map(Number);

let pad=40,scale=30;

// grid
ctx.strokeStyle="rgba(255,255,255,0.2)";
for(let i=0;i<10;i++){
ctx.beginPath();
ctx.moveTo(pad+i*scale,pad);
ctx.lineTo(pad+i*scale,350);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(pad,pad+i*scale);
ctx.lineTo(350,pad+i*scale);
ctx.stroke();
}

// titik
ctx.fillStyle="#ff4fd8";

for(let i=0;i<A.length;i++){
for(let j=0;j<B.length;j++){
let x=pad+A[i]*scale;
let y=350-B[j]*scale;

ctx.beginPath();
ctx.arc(x,y,5,0,Math.PI*2);
ctx.fill();
}
}
}