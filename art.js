import * as T from 'three';
export function art({art,color}){const c=document.createElement('canvas');c.width=512;c.height=600;const g=c.getContext('2d');
const bg=g.createLinearGradient(0,0,512,600);bg.addColorStop(0,'#07070b');bg.addColorStop(1,color+'66');g.fillStyle=bg;g.fillRect(0,0,512,600);
g.strokeStyle=g.fillStyle=color;
if(art==='steps')for(let i=0;i<8;i++)for(let k=0;k<9;k++){g.globalAlpha=(k+1)/10;g.beginPath();g.ellipse((i%2?310:190)+k*5,560-i*70-k*3,26,44,.2,0,7);g.fill()}
if(art==='rings')for(let r=12;r<330;r+=15){g.lineWidth=r%45?2:8;g.globalAlpha=1-r/360;g.beginPath();g.arc(256,300,r,r/40,r/40+5.2);g.stroke()}
if(art==='ticket')for(let i=0;i<14;i++){g.save();g.translate(256,300);g.rotate(-.4);g.globalAlpha=.25+(i%4)/6;g.fillStyle=i%3?color:'#ffc247';g.fillRect(-420+i*62,-420,34,840);g.restore()}
if(art==='waves')for(let y=-20;y<640;y+=26){g.lineWidth=7;g.beginPath();for(let x=0;x<=512;x+=8)g.lineTo(x,y+Math.sin(x/55+y/90)*28+Math.sin(x/23+y/40)*9);g.stroke()}
if(art==='moire')for(const ox of[196,316])for(let r=8;r<520;r+=16){g.lineWidth=7;g.globalAlpha=.7;g.beginPath();g.arc(ox,300,r,0,7);g.stroke()}
for(let i=0;i<5000;i++){g.globalAlpha=.09;g.fillStyle=i%2?'#fff':'#000';g.fillRect(Math.random()*512,Math.random()*600,2,2)}
const t=new T.CanvasTexture(c);t.anisotropy=8;return t}
