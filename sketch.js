let columsize, rowsize, colum1, colum2, colum3, colum4, colum5, colum6, colum7, row1, row2, row3, row4, row5, row6, row7;
let angle1, angle2, angle3; // global variables

function setup() {
createCanvas(windowWidth,windowHeight);
angleMode(DEGREES);
rectMode(CENTER);
angle1 = 0;
angle2 = 25;
angle3 = 80;
columsize = width/8;
rowsize = height/8;
colum1 = columsize;
colum2 = columsize*2;
colum3 = columsize*3;
colum4 = columsize*4;
colum5 = columsize*5;
colum6 = columsize*6;
colum7 = columsize*7;
row1 = rowsize;
row2 = rowsize*2;
row3 = rowsize*3;
row4 = rowsize*4;
row5 = rowsize*5;
row6 = rowsize*6;
row7 = rowsize*7;

}

function draw() {
background(20,60,94,10);
stroke(250,100,50);
line(colum1,0,colum1,height);
line(colum2,0,colum2,height);
line(colum3,0,colum3,height);
line(colum4,0,colum4,height);
line(colum5,0,colum5,height);
line(colum6,0,colum6,height);
line(colum7,0,colum7,height);
line(0,row1,width,row1);
line(0,row2,width,row2);
line(0,row3,width,row3);
line(0,row4,width,row4);
line(0,row5,width,row5);
line(0,row6,width,row6);
line(0,row7,width,row7);
fill (50,12,40,50);
triangle(0,0,colum4,height,colum6,height);
fill(90,150,200,20);
rect(colum1,row5,colum6,row2,colum7,row6,colum3,row5);
push();
rect(colum7,0,colum7,row3);
row3 += 1;
pop();
push();
translate(colum4,row3+rowsize);
rectMode(CENTER);
fill(100,200,150,40);
rotate(angle2);
rect(0,0,columsize*3,rowsize*4);
pop();
angle2 += 1;

}