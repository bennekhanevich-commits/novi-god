{
const $=i=>document.getElementById(i), Art=NG.art, t=NG.t, SEC=25, calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('stage'), g=cv.getContext('2d');
let W=1,H=1,dpr=1,time=0,view='menu',opts={lang:'',players:1,timer:true,sound:true,best:0,recent:[]};
try{Object.assign(opts,JSON.parse(localStorage.getItem('noviGodQuiz')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('noviGodQuiz',JSON.stringify(opts))}catch(e){}};
if(!NG.text[opts.lang]){const n=(navigator.language||'en').slice(0,2);opts.lang=NG.text[n]?n:n==='iw'?'he':'en'}
NG.audio.on=opts.sound;

let round=[],at=0,who=0,pts=[0,0],right=[0,0],streak=[0,0],used,toys=Array(12).fill(null),miss=[],left=SEC,ice=0,open=false,done=false,order=[];
const flakes=Array.from({length:calm?0:70},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2+1,v:Math.random()*.05+.03}));
let sparks=[],cat=null,cheer=0,mins=12,chimes=0,chimeT=0,rocket=0;
NG.state=()=>({view,at,who,pts,right,open,left,toys,order});

/* ---------- picture ---------- */
const place=()=>{ // where the tree and the others stand, so the card never covers them
  const wide=W>=640&&W>=H, card=view==='menu'||view==='party'?null:$(view==='quiz'?'quiz':'end').getBoundingClientRect();
  let x0=0,x1=W,y0=0,y1=H*.9;
  if(view==='menu'){if(wide){x0=W*(H<=500?.28:.5);x1=W*(H<=500?.56:1);if(document.documentElement.dir==='rtl'){const a=x0;x0=W-x1;x1=W-a}}else{y0=$('titles').getBoundingClientRect().bottom;y1=$('panel').getBoundingClientRect().top-6}}
  else if(view==='party'){y0=H*(wide?.42:.4);y1=H*(wide?.98:.88)}
  else if(wide){if(document.documentElement.dir==='rtl')x0=0;x1=card.left}
  else y1=card.top-6;
  const w=x1-x0,h=y1-y0,th=Math.min(h*.8,w*.72,560);return{x:x0+w*.46,y:y1-h*.03,h:th,w,x0,x1,top:y0};
};
let L=null;const ease=(a,b,d)=>a+(b-a)*Math.min(1,d*6);
function draw(d){
  const P=place();if(!L||calm)L={...P};else for(const k in P)L[k]=ease(L[k],P[k],d);
  const{x,y,h,w}=L,small=w<h*1.25;
  Art.back(g,W,H);
  const over=y-H*.86;if(over<0){g.fillStyle='#f6fcff';g.beginPath();g.ellipse(x,y+h*.35,Math.max(W,h*2),h*.42,0,0,7);g.fill()}
  Art.tower(g,x+Math.min(h*.82,w*.42),y-h*.03,h*.92,mins);
  Art.tree(g,x,y,h,time,toys,view!=='quiz'||cheer>0);
  Art.moroz(g,x-Math.min(h*.6,w*.33),y+h*.03,h*.62,time,cheer>0);
  Art.snegurochka(g,x+Math.min(h*.45,w*.25),y+h*.04,h*.48,time,cheer>0);
  if(cat){cat.p+=d*.75;const a=cat.p<1?cat.p:2-cat.p;Art.cat(g,L.x0-h*.2+(x-h*.12-L.x0+h*.2)*Math.max(0,a),y+h*.05,h*.2,calm?0:time,cat.p<1?1:-1);
    if(cat.p>=1&&!cat.hit){cat.hit=true;const k=toys.map((v,i)=>v==null?-1:i).filter(i=>i>=0).pop();
      if(k!=null){const q=Art.spot(x,y,h,k);burst(q[0],q[1],14,['#ffd9a0','#d3213b','#f6fcff'],h*.5);toys[k]=null;NG.audio.play('crash')}}
    if(cat.p>=2)cat=null}
  for(const s of sparks){s.life-=d*s.f;s.vy+=s.g*d;s.x+=s.vx*d;s.y+=s.vy*d;s.vx*=1-d;g.globalAlpha=Math.max(0,s.life);g.fillStyle=s.c;g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill()}
  g.globalAlpha=1;sparks=sparks.filter(s=>s.life>0);
  g.fillStyle='rgba(255,255,255,.85)';for(const f of flakes){f.y+=f.v*d;f.x+=Math.sin(time+f.r*9)*d*.008;if(f.y>1.02){f.y=-.02;f.x=Math.random()}g.beginPath();g.arc(f.x*W,f.y*H,f.r,0,7);g.fill()}
}
function burst(x,y,n,cs,v){for(let i=0;i<n&&sparks.length<420;i++){const a=Math.random()*7,q=v*(.35+Math.random()*.65);sparks.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,r:1.5+Math.random()*2,c:cs[i%cs.length],life:1,f:.75,g:v*.45})}}
function firework(x,y){const c=[['#ffd75e','#fff'],['#ff5b73','#ffd0d8'],['#6fe0f5','#fff'],['#ff8f1f','#ffe2a8']][Math.random()*4|0];burst(x,y,calm?24:64,c,Math.min(W,H)*.42);NG.audio.play('boom')}

/* ---------- game ---------- */
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function start(){
  const all=QUESTIONS.map((_,i)=>i),fresh=shuffle(all.filter(i=>!opts.recent.includes(i)));
  round=fresh.concat(shuffle(all.filter(i=>opts.recent.includes(i)))).slice(0,12).sort((a,b)=>a-b);
  shuffle(round);opts.recent=round.slice();save();
  at=0;who=0;pts=[0,0];right=[0,0];streak=[0,0];used=[{},{}];toys=Array(12).fill(null);miss=[];mins=12;cheer=0;cat=null;sparks=[];
  show('quiz');NG.audio.play('win');NG.audio.music(true);ask();
}
function ask(){
  who=opts.players===2?at%2:0;left=SEC;ice=0;open=true;order=shuffle([0,1,2,3]);
  $('after').hidden=true;$('help').hidden=false;paint();$('quiz').scrollTop=0;$('qText').focus({preventScroll:true});
}
function paint(){ // the words of the current question; also used when the language changes
  const q=QUESTIONS[round[at]][opts.lang];
  $('qNum').textContent=t('q',at+1);$('qWho').textContent=opts.players===2?t('turn',who+1):'';$('qPts').textContent=t('pts',pts[who]);
  $('qText').textContent=q[0];
  $('answers').replaceChildren(...order.map((k,i)=>{const b=document.createElement('button'),n=document.createElement('i'),s=document.createElement('span');n.textContent=i+1;s.textContent=q[1][k];b.append(n,s);b.dataset.k=k;b.onclick=()=>answer(k);return b}));
  $('bHalf').textContent=t('half');$('bIce').textContent=t('ice');$('bHalf').disabled=!!used[who].half;$('bIce').disabled=!!used[who].ice||!opts.timer;$('bIce').hidden=!opts.timer;$('track').hidden=!opts.timer;$('fill').className='';
}
function answer(k){ // k: 0 is right, -1 means the time ran out
  if(!open)return;open=false;const q=QUESTIONS[round[at]][opts.lang],ok=k===0;let head;
  for(const b of $('answers').children){b.disabled=true;const n=+b.dataset.k;b.classList.add(n===0?'ok':n===k?'no':'dim')}
  if(ok){streak[who]++;right[who]++;pts[who]+=100+(opts.timer?Math.ceil(left)*2:0)+Math.min(streak[who]-1,5)*10;
    const free=toys.map((v,i)=>v==null?i:-1).filter(i=>i>=0)[0];toys[free]=at;const p=Art.spot(L.x,L.y,L.h,free);burst(p[0],p[1],18,['#ffd75e','#fff'],L.h*.4);cheer=1.3;NG.audio.play('ding');head=t('right')[Math.random()*3|0]}
  else{streak[who]=0;miss.push(round[at]);const has=toys.some(v=>v!=null);if(has&&!cat){cat={p:0};NG.audio.play('cat')}else NG.audio.play('bad');head=(k<0?t('late'):t('wrong'))+(has?'. '+t('cat'):'')}
  mins=11-at;$('qPts').textContent=t('pts',pts[who]);
  const b=document.createElement('b');b.textContent=head;$('aText').replaceChildren(b,(ok?'':t('ans',q[1][0])+'. ')+q[2]);
  $('bNext').textContent=at===11?t('fin'):t('next');$('help').hidden=true;$('after').hidden=false;$('bNext').focus({preventScroll:true});$('after').scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'});
}
function next(){if(open||view!=='quiz')return;at++;if(at<12)ask();else finish()}
function finish(){
  mins=0;chimes=12;chimeT=0;cheer=1e9;const two=opts.players===2,n=right[0]+right[1],top=Math.max(...pts);done=!two&&top>opts.best;if(done){opts.best=top;save()}
  NG.audio.music(false);show('party');words();$('bSee').focus({preventScroll:true});
}
const starSvg=on=>`<svg viewBox="0 0 24 24"><path fill="${on?'#ff8f1f':'#c5dde6'}" d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5 1.4-7.1-5.3-5 7.200-.9z"/></svg>`;
function endWords(){
  const n=right[0]+right[1],s=n>=11?3:n>=8?2:n>=4?1:0;$('stars').innerHTML=[1,2,3].map(i=>starSvg(i<=s)).join('');
  $('eTitle').textContent=t('end');
  $('eText').textContent=opts.players===2?(pts[0]===pts[1]?t('tie',pts[0]):t('won',pts[0]>pts[1]?1:2,Math.max(...pts),Math.min(...pts))):t('got',n)+' '+t('pts',pts[0])+(done?'\n'+t('rec'):'');
  $('bAgain').textContent=t('again');$('bMenu').textContent=t('menu');$('eTap').textContent=t('tap');
  $('eMiss').replaceChildren();if(miss.length){const h=document.createElement('h3');h.textContent=t('miss');$('eMiss').append(h);
    for(const i of miss){const q=QUESTIONS[i][opts.lang],d=document.createElement('div'),b=document.createElement('b');b.textContent=q[0];d.append(b,q[1][0]+'. '+q[2]);$('eMiss').append(d)}}
}

/* ---------- screens ---------- */
function show(v){view=v;document.body.dataset.view=v;$('menu').hidden=v!=='menu';$('quiz').hidden=v!=='quiz';$('end').hidden=v!=='end';$('party').hidden=v!=='party';if(v==='menu'){mins=12;chimes=0;cheer=0;toys=[0,1,2,3,4,5,6,7,8,9,10,11];NG.audio.music(false)}}
function words(){
  NG.lang=opts.lang;document.documentElement.lang=opts.lang;document.documentElement.dir=t('dir');
  $('tTitle').textContent=t('title');$('tSub').textContent=t('sub');$('bPlay').textContent=t('play');$('b1').textContent=t('p1');$('b2').textContent=t('p2');
  $('b1').ariaPressed=opts.players===1;$('b2').ariaPressed=opts.players===2;
  $('bTimer').textContent=t('timer')+': '+t(opts.timer?'on':'off');$('bSound').textContent=t('sound')+': '+t(opts.sound?'on':'off');
  $('cBest').textContent=opts.best?t('best',opts.best):'';$('vText').textContent=t('quit');$('bYes').textContent=t('yes');$('bNo').textContent=t('no');
  $('langs').replaceChildren(...Object.keys(NG.text).map(k=>{const b=document.createElement('button');b.className='chip';b.lang=k;b.textContent=NG.text[k].name;b.ariaPressed=k===opts.lang;b.onclick=()=>{opts.lang=k;save();words()};return b}));
  $('bSee').textContent=t('see');if(view==='end')endWords();clock();
}
function clock(){const n=new Date(),z=new Date(n.getFullYear()+1,0,1),s=Math.floor((z-n)/1000),fresh=n.getMonth()===0&&n.getDate()===1,p=v=>String(v).padStart(2,'0');
  $('cLabel').textContent=fresh?t('now'):t('left');$('cTime').textContent=fresh?'':(s>=86400?Math.floor(s/86400)+':':'')+p(Math.floor(s/3600)%24)+':'+p(Math.floor(s/60)%60)+':'+p(s%60)}
setInterval(clock,1000);

$('bPlay').onclick=start;$('bAgain').onclick=start;$('bNext').onclick=next;$('bSee').onclick=()=>{show('end');words();$('end').scrollTop=0};$('bMenu').onclick=()=>{show('menu');words()};
$('b1').onclick=()=>{opts.players=1;save();words()};$('b2').onclick=()=>{opts.players=2;save();words()};
$('bTimer').onclick=()=>{opts.timer=!opts.timer;save();words()};
$('bSound').onclick=()=>{opts.sound=NG.audio.on=!opts.sound;save();words();NG.audio.play('ding')};
$('bHalf').onclick=()=>{if(!open||used[who].half)return;used[who].half=1;$('bHalf').disabled=true;shuffle([1,2,3]).slice(0,2).forEach(k=>{const b=$('answers').querySelector(`[data-k="${k}"]`);b.classList.add('gone');b.disabled=true});NG.audio.play('whoosh')};
$('bIce').onclick=()=>{if(!open||used[who].ice)return;used[who].ice=1;$('bIce').disabled=true;ice=1;$('fill').className='ice';NG.audio.play('whoosh')};
$('bQuit').onclick=()=>{$('veil').hidden=false;$('bNo').focus()};$('bNo').onclick=()=>$('veil').hidden=true;$('bYes').onclick=()=>{$('veil').hidden=true;open=false;show('menu');words()};
cv.addEventListener('pointerdown',e=>{if(view!=='quiz')firework(e.clientX,e.clientY)});
addEventListener('keydown',e=>{if(!$('veil').hidden){if(e.key==='Escape')$('veil').hidden=true;return}
  if(view!=='quiz'||e.repeat)return;if(e.key==='Escape')return $('bQuit').click();
  const n=+e.key;if(n>=1&&n<=4){const b=$('answers').children[n-1];if(!b.disabled)b.click()}});

function resize(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);Art.scene(W,H,dpr);L=null}
addEventListener('resize',resize);
let last=performance.now();
function loop(now){const d=Math.min((now-last)/1000,.05);last=now;time+=d;if(cheer<1e8)cheer=Math.max(0,cheer-d);
  if(view==='quiz'&&open&&opts.timer&&$('veil').hidden&&!document.hidden){if(!ice)left-=d;$('fill').style.width=Math.max(0,left/SEC*100)+'%';if(left<=0)answer(-1)}
  if(view==='end'||view==='party'){if(chimes>0&&(chimeT-=d)<=0){chimeT=1.15;chimes--;NG.audio.play('chime');const p=L;firework(p.x0+Math.random()*(p.x1-p.x0),p.y*(.12+Math.random()*.4))}
    else if(!chimes&&(rocket-=d)<=0&&!calm){rocket=2.5+Math.random()*2;burst(L.x0+Math.random()*(L.x1-L.x0),L.y*(.12+Math.random()*.4),50,['#ffd75e','#ff5b73','#fff'],Math.min(W,H)*.36)}}
  draw(d);requestAnimationFrame(loop)}
show('menu');words();resize();requestAnimationFrame(loop);
}
