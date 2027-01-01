/* الجزيئات */
const c=$('#fx'),x=c.getContext('2d');let P=[];
const size=()=>{c.width=innerWidth;c.height=innerHeight};size();onresize=size;
const make=(px,py,g,vx,vy,life)=>({x:px,y:py,g,vx,vy,life,s:8+Math.random()*14});
for(let i=0;i<30;i++)P.push(make(Math.random()*innerWidth,Math.random()*innerHeight,['♥','✦','❀','·'][i%4],Math.random()-.5,(i%4==2?1:-1)*(.2+Math.random()*.6),Infinity));
function burst(px,py,g=['♥']){for(let i=0;i<28;i++)P.push(make(px,py,g[i%g.length],Math.random()*6-3,Math.random()*6-4,70))}
const heart=new Path2D('M0 .35C-.9-.25-.45-1 0-.5C.45-1 .9-.25 0 .35Z'),petal=new Path2D('M0-.7C.7-.4.5.5 0 .6C-.5.5-.7-.4 0-.7Z');
let T=0;(function draw(){T++;x.clearRect(0,0,c.width,c.height);P=P.filter(p=>--p.life>0);for(const p of P){p.x=(p.x+p.vx+Math.sin((T+p.s*20)/60)*.4+c.width)%c.width;p.y=(p.y+p.vy+c.height)%c.height;const a=Math.min(1,p.life/70);
x.save();x.translate(p.x,p.y);x.shadowBlur=14;x.shadowColor='#ff5c9a';
if(p.g=='♥'||p.g=='❀'){const h=p.g=='♥';x.globalAlpha=a*.6;x.rotate(h?Math.sin(T/40+p.s)*.3:T/70+p.s);x.scale(p.s,p.s*(h?1:.6+Math.sin(T/30+p.s)*.35));x.fillStyle=h?'#ff6fa5':'#c9305f';x.fill(h?heart:petal)}
else{x.globalAlpha=a*(.35+.5*Math.abs(Math.sin(T/35+p.s)));x.fillStyle='#ffe6ef';x.font=p.s*.8+'px serif';x.fillText(p.g,0,0)}x.restore()}
if(T%420<45){const k=T%420;x.save();const X=c.width-k*9,Y=60+k*4,g=x.createLinearGradient(X,Y,X+90,Y-40);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');x.strokeStyle=g;x.lineWidth=2;x.beginPath();x.moveTo(X,Y);x.lineTo(X+90,Y-40);x.stroke();x.restore()}
requestAnimationFrame(draw)})();
addEventListener('pointermove',e=>{$('#bg').style.translate=`${(e.clientX/innerWidth-.5)*14}px ${(e.clientY/innerHeight-.5)*14}px`});
