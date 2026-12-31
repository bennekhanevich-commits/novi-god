// The whole picture is drawn here: street, tree, clock tower, Ded Moroz, Snegurochka, cat, fireworks.
{
const Art=NG.art={}, T=Math.PI*2, R='#d3213b', O='#ff8f1f', S='#f6fcff';
let bg, seed=7;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const poly=(g,p,c)=>{g.fillStyle=c;g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.closePath();g.fill()};
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,T);g.fill()};
const oval=(g,x,y,a,b,c,t=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,t,0,T);g.fill()};
const box=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill()};
Art.star=(g,x,y,r,c,a=0)=>{const p=[];for(let i=0;i<10;i++){const q=i%2?r*.45:r,t=a-Math.PI/2+i*Math.PI/5;p.push([x+Math.cos(t)*q,y+Math.sin(t)*q])}poly(g,p,c)};

// The still parts are painted once and kept, so phones only redraw what moves.
Art.scene=(W,H,dpr)=>{
  seed=7;bg=document.createElement('canvas');bg.width=W*dpr;bg.height=H*dpr;const g=bg.getContext('2d');g.scale(dpr,dpr);
  let s=g.createLinearGradient(0,0,0,H);s.addColorStop(0,'#06283a');s.addColorStop(.6,'#0f5b73');s.addColorStop(1,'#3a93a6');g.fillStyle=s;g.fillRect(0,0,W,H);
  for(let i=0;i<70;i++)dot(g,rnd()*W,rnd()*H*.5,rnd()*1.3+.4,'rgba(255,255,255,.7)');
  const gy=H*.8;
  for(let k=0;k<2;k++){let x=-20;while(x<W+20){const w=70+rnd()*80,h=H*(k?.2:.32)+rnd()*H*.12;
    g.fillStyle=k?'#0d4155':'#17596e';g.fillRect(x,gy-h,w,h+40);g.fillStyle=k?'#dff1f7':'#8dc3d2';g.fillRect(x-2,gy-h-4,w+4,6);
    for(let a=9;a<w-14;a+=19)for(let b=14;b<h-6;b+=22)if(rnd()<.55){g.fillStyle=rnd()<.7?'#ffc266':'#ff9d4d';g.globalAlpha=k?.95:.5;g.fillRect(x+a,gy-h+b,10,12);g.globalAlpha=1}
    x+=w+(k?26:5)}}
  g.fillStyle='#c4e3ec';g.beginPath();g.moveTo(0,gy);g.bezierCurveTo(W*.3,gy-H*.06,W*.6,gy+H*.03,W,gy-H*.03);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  g.fillStyle=S;g.beginPath();g.moveTo(0,gy+H*.07);g.bezierCurveTo(W*.35,gy,W*.7,gy+H*.09,W,gy+H*.04);g.lineTo(W,H);g.lineTo(0,H);g.fill();
};
Art.back=(g,W,H)=>g.drawImage(bg,0,0,W,H);

Art.tower=(g,x,y,h,min)=>{ // min: minutes before midnight
  const w=h*.26;g.save();g.translate(x,y);
  g.fillStyle='#a32338';g.fillRect(-w/2,-h*.72,w,h*.72);g.fillStyle='#7d1529';g.fillRect(w*.2,-h*.72,w*.3,h*.72);
  box(g,-w*.6,-h*.74,w*1.2,h*.035,2,S);
  poly(g,[[-w*.42,-h*.74],[w*.42,-h*.74],[0,-h*.99]],'#1d6f63');poly(g,[[w*.1,-h*.74],[w*.42,-h*.74],[0,-h*.99]],'#12534a');
  Art.star(g,0,-h*1.01,h*.035,O);
  box(g,-w*.18,-h*.2,w*.36,h*.2,[w*.18,w*.18,0,0],'#4d0d1a');
  const cy=-h*.54,r=w*.42;dot(g,0,cy,r*1.12,O);dot(g,0,cy,r,S);
  g.strokeStyle='#0b2d3b';g.lineCap='round';
  for(let i=0;i<12;i++){const a=i*T/12;g.lineWidth=r*.07;g.beginPath();g.moveTo(Math.sin(a)*r*.8,cy-Math.cos(a)*r*.8);g.lineTo(Math.sin(a)*r*.9,cy-Math.cos(a)*r*.9);g.stroke()}
  const hand=(a,l,t)=>{g.lineWidth=r*t;g.beginPath();g.moveTo(0,cy);g.lineTo(Math.sin(a)*r*l,cy-Math.cos(a)*r*l);g.stroke()};
  hand(-min/60*T,.72,.09);hand(-min/720*T,.48,.13);dot(g,0,cy,r*.1,R);g.restore();
};

const spots=[[-.05,.76],[.09,.64],[-.12,.56],[.03,.5],[.17,.42],[-.2,.36],[-.04,.33],[.13,.27],[.27,.2],[-.29,.19],[-.12,.17],[.05,.15]];
Art.spot=(x,y,h,i)=>[x+spots[i][0]*h,y-spots[i][1]*h];
Art.toy=(g,x,y,r,k)=>{
  g.strokeStyle='#ffd9a0';g.lineWidth=r*.16;g.beginPath();g.arc(x,y-r*1.15,r*.25,0,T);g.stroke();
  k%=5;
  if(k===2){oval(g,x,y,r,r*.9,O);oval(g,x-r*.3,y-r*.3,r*.25,r*.16,'#ffc27a',-.6);oval(g,x+r*.35,y-r*.85,r*.42,r*.18,'#3fa35b',-.4);return}
  if(k===4){Art.star(g,x,y,r*1.2,'#ffe2a8');return}
  dot(g,x,y,r,[R,'#ffc04d',0,'#4cc3e0'][k]);
  g.save();g.beginPath();g.arc(x,y,r,0,T);g.clip();
  if(k===0){g.fillStyle=S;g.fillRect(x-r,y-r*.22,r*2,r*.44)}
  oval(g,x+r*.5,y+r*.5,r,r,'rgba(0,20,40,.18)');g.restore();oval(g,x-r*.35,y-r*.4,r*.26,r*.16,'rgba(255,255,255,.85)',-.7);
};
Art.tree=(g,x,y,h,t,toys,lit)=>{ // toys: list of 12, a number is a decoration, null is empty
  oval(g,x,y,h*.38,h*.045,'rgba(10,60,80,.25)');box(g,x-h*.045,y-h*.14,h*.09,h*.14,2,'#6b3a22');
  for(let i=0;i<4;i++){const b=y-h*(.08+i*.2),w=h*(.4-i*.082),p=h*.36;
    const tier=(d,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,b-p);g.quadraticCurveTo(x+w*.35,b-p*.35,x+w,b);
      for(let k=0;k<4;k++){const a=x+w-k*w/2;g.quadraticCurveTo(a-w/4,b+h*.045,a-w/2,b)}g.quadraticCurveTo(x-w*.35,b-p*.35,x,b-p);g.fill()};
    tier(0,i%2?'#1c7a57':'#176a4c');
    g.save();g.beginPath();g.moveTo(x,b-p);g.quadraticCurveTo(x+w*.35,b-p*.35,x+w,b);g.lineTo(x+w*.1,b+h*.03);g.closePath();g.fillStyle='rgba(3,40,40,.28)';g.fill();g.restore();
    g.strokeStyle=S;g.lineWidth=h*.014;g.lineCap='round';g.beginPath();g.moveTo(x-w*.93,b-h*.012);g.quadraticCurveTo(x-w*.33,b-p*.36,x-w*.08,b-p*.8);g.stroke();
  }
  for(let i=0;i<26;i++){const q=i/26,a=i*2.4,w=h*.33*(1-q),lx=x+Math.sin(a)*w,ly=y-h*(.1+q*.76),on=lit&&Math.sin(t*3+i*1.7)>-.2;
    if(on)dot(g,lx,ly,h*.016,'rgba(255,220,130,.3)');dot(g,lx,ly,h*.007,on?'#fff0b8':'#7fae8e')}
  toys.forEach((k,i)=>{if(k!=null){const p=Art.spot(x,y,h,i);Art.toy(g,p[0],p[1],h*.034,k)}});
  Art.star(g,x,y-h*1.05,h*(lit?.07:.055),lit?'#ffd75e':R,Math.sin(t)*.08);
};

Art.moroz=(g,x,y,h,t,cheer)=>{
  g.save();g.translate(x,y);g.scale(h/100,h/100);const a=cheer?Math.sin(t*9)*3:Math.sin(t*1.6);
  oval(g,0,0,30,4,'rgba(10,60,80,.25)');
  g.strokeStyle='#bfe8f5';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(31,0);g.lineTo(31,-88);g.stroke();Art.star(g,31,-91,6,S,t*.4);
  poly(g,[[-13,-64],[13,-64],[25,-3],[-25,-3]],R);poly(g,[[4,-64],[13,-64],[25,-3],[8,-3]],'#a81630');
  box(g,-26,-8,52,8,4,S);g.fillStyle=S;g.fillRect(-3,-62,6,56);box(g,-18,-38,36,5,1,O);
  g.strokeStyle=R;g.lineWidth=11;g.beginPath();g.moveTo(12,-56);g.lineTo(27,-44);g.stroke();dot(g,30,-43,5.5,'#0f5b73');
  g.beginPath();g.moveTo(-12,-56);g.lineTo(-25,cheer?-72+a:-38+a);g.stroke();dot(g,-27,cheer?-77+a:-33+a,5.5,'#0f5b73');
  dot(g,0,-72,11,'#ffd3b5');dot(g,-6,-69,2.6,'#ff9d86');dot(g,6,-69,2.6,'#ff9d86');
  g.fillStyle=S;g.beginPath();g.moveTo(-12,-72);g.quadraticCurveTo(-15,-48,0,-36);g.quadraticCurveTo(15,-48,12,-72);g.quadraticCurveTo(6,-63,0,-66);g.quadraticCurveTo(-6,-63,-12,-72);g.fill();
  dot(g,-4,-74,1.5,'#0b2d3b');dot(g,4,-74,1.5,'#0b2d3b');dot(g,0,-70,2.4,'#ff8b74');
  g.fillStyle=R;g.beginPath();g.moveTo(-12,-80);g.quadraticCurveTo(0,-104,12,-80);g.fill();box(g,-14,-83,28,7,3.5,S);g.restore();
};
Art.snegurochka=(g,x,y,h,t,cheer)=>{
  g.save();g.translate(x,y);g.scale(h/100,h/100);const a=cheer?Math.sin(t*9+1)*3:Math.sin(t*1.6+1);
  oval(g,0,0,24,3.5,'rgba(10,60,80,.25)');
  poly(g,[[-9,-58],[9,-58],[21,-3],[-21,-3]],'#62c6e4');poly(g,[[3,-58],[9,-58],[21,-3],[7,-3]],'#3fa5c6');
  box(g,-22,-7,44,7,3.5,S);g.fillStyle=S;g.fillRect(-2.5,-57,5,52);
  g.strokeStyle='#62c6e4';g.lineWidth=8;g.lineCap='round';
  for(const d of[-1,1]){g.beginPath();g.moveTo(9*d,-52);g.lineTo(20*d,cheer?-68+a*d:-36+a*d);g.stroke();dot(g,21*d,cheer?-72+a*d:-32+a*d,4.4,S)}
  g.strokeStyle='#f2c25b';g.lineWidth=5;g.beginPath();g.moveTo(-8,-66);g.quadraticCurveTo(-15,-52,-10,-34);g.stroke();dot(g,-10,-32,3,R);
  dot(g,0,-68,10,'#ffdcc4');g.fillStyle='#f2c25b';g.beginPath();g.arc(0,-69,10.3,Math.PI,0);g.quadraticCurveTo(0,-74,-10,-69);g.fill();
  dot(g,-3.6,-67,1.4,'#0b2d3b');dot(g,3.6,-67,1.4,'#0b2d3b');dot(g,-6,-64,2,'#ffa896');dot(g,6,-64,2,'#ffa896');
  g.strokeStyle=R;g.lineWidth=1.3;g.beginPath();g.arc(0,-65,3,.3,2.8);g.stroke();
  g.fillStyle='#62c6e4';g.beginPath();g.moveTo(-10.5,-74);g.quadraticCurveTo(0,-94,10.5,-74);g.fill();box(g,-12,-77,24,6,3,S);dot(g,0,-86,3.4,S);g.restore();
};
Art.cat=(g,x,y,h,t,dir)=>{
  g.save();g.translate(x,y);g.scale(h/60*dir,h/60);const s=Math.sin(t*16)*5,c='#e07a2c';
  g.strokeStyle=c;g.lineCap='round';g.lineWidth=6;g.beginPath();g.moveTo(-20,-22);g.quadraticCurveTo(-38,-26,-36,-46);g.stroke();
  g.lineWidth=6;for(const[l,q]of[[-14,s],[-8,-s],[10,-s],[16,s]]){g.beginPath();g.moveTo(l,-15);g.lineTo(l+q,-2);g.stroke()}
  oval(g,0,-20,22,11,c);for(const q of[-8,0,8]){g.strokeStyle='#b85a17';g.lineWidth=2.5;g.beginPath();g.moveTo(q,-30);g.lineTo(q-2,-22);g.stroke()}
  dot(g,22,-31,11,c);poly(g,[[13,-37],[15,-50],[23,-41]],c);poly(g,[[22,-41],[30,-50],[32,-36]],c);
  dot(g,20,-32,1.8,'#0b2d3b');dot(g,28,-32,1.8,'#0b2d3b');oval(g,25,-27,4,3,S);dot(g,25,-28.5,1.4,R);g.restore();
};
}
