/* BIRRIFAY - motore delle scene animate. Ogni scena: SC.nome(passo) -> funzione disegno(c,t,dt,v) */
(()=>{
const W=360,H=290,TAU=Math.PI*2;
const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),L=(a,b,k)=>a+(b-a)*k,C=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const pick=a=>a[Math.floor(Math.random()*a.length)],arr=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const ease=k=>{k=C(k);return k*k*(3-2*k)},bell=(x,m,s)=>Math.exp(-((x-m)**2)/(2*s*s));
const P={ink:'#f6ece0',mut:'#9ab0b6',amb:'#f2a93b',amb2:'#ffcf7a',dex:'#a8671f',alfa:'#ff7a5c',beta:'#4fc9b4',prot:'#b58cff',yeast:'#f7e2b0',eth:'#ff9ec4',co2:'#dfeaf2',hop:'#8fd06a',dia:'#ffe45c',o2:'#6db7ff',tan:'#b5573d',dark:'#1d130b'};
const AA=['#ff8fa3','#b58cff','#6db7ff','#8fd694','#ffcf7a','#ff9d5c'];
const mix=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=h(a),y=h(b);return'#'+x.map((v,i)=>Math.round(L(v,y[i],C(k))).toString(16).padStart(2,'0')).join('')};
const ramp=(st,x)=>{for(let i=1;i<st.length;i++)if(x<=st[i][0]){const a=st[i-1],b=st[i];return mix(a[1],b[1],(x-a[0])/(b[0]-a[0]))}return st[st.length-1][1]};

/* ---- mattoncini di disegno ---- */
function circ(c,x,y,r,f,s,lw=2){c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}}
function poly(c,x,y,r,n,rot,f,s,lw=2){c.beginPath();for(let i=0;i<n;i++){const a=rot+i*TAU/n;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.closePath();c.lineJoin='round';if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}}
const hex=(c,x,y,r,f=P.amb2)=>poly(c,x,y,r,6,Math.PI/6,f,'rgba(60,30,0,.55)',1.5);
function rr(c,x,y,w,h,r,f,s,lw=2){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}}
function line(c,x1,y1,x2,y2,s,lw=2){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=s;c.lineWidth=lw;c.lineCap='round';c.stroke()}
function txt(c,s,x,y,col=P.ink,size=13,al='center',w=700){c.font=`${w} ${size}px Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)}
function tag(c,s,x,y,col=P.ink){c.font='700 12.5px Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';const w=c.measureText(s).width+16;x=C(x,w/2+5,W-w/2-5);y=C(y,14,H-14);rr(c,x-w/2,y-11,w,22,11,'rgba(11,26,31,.88)',col,1.3);txt(c,s,x,y+.5,col,12.5)}
function arrow(c,x1,y1,x2,y2,s,lw=2.5){line(c,x1,y1,x2,y2,s,lw);const a=Math.atan2(y2-y1,x2-x1);line(c,x2,y2,x2-Math.cos(a-.5)*8,y2-Math.sin(a-.5)*8,s,lw);line(c,x2,y2,x2-Math.cos(a+.5)*8,y2-Math.sin(a+.5)*8,s,lw)}
function eyes(c,x,y,g,r,mood,t=0){
 for(const s of[-1,1]){const ex=x+s*g;
  if(mood==='sleep'){c.beginPath();c.arc(ex,y,r,0,Math.PI);c.strokeStyle=P.dark;c.lineWidth=1.8;c.stroke()}
  else if(mood==='dead'){line(c,ex-r*.7,y-r*.7,ex+r*.7,y+r*.7,P.dark,1.8);line(c,ex+r*.7,y-r*.7,ex-r*.7,y+r*.7,P.dark,1.8)}
  else{const bl=(t*.31+x*.001)%1>.97;if(bl)line(c,ex-r,y,ex+r,y,P.dark,1.8);else{circ(c,ex,y,r,'#fff');circ(c,ex+r*.25,y+r*.1,r*.55,P.dark)}}}}
/* enzima: una bocca che taglia */
function enzyme(c,x,y,r,col,ang,open,mood='ok'){
 c.save();c.translate(x,y);
 if(mood==='dead'){c.beginPath();for(let i=0;i<=40;i++){const u=i/40;c.lineTo((u-.5)*r*2.6,Math.sin(u*14)*r*.42)}c.strokeStyle=mix(col,'#6b5a4a',.45);c.lineWidth=r*.42;c.lineCap='round';c.lineJoin='round';c.stroke();eyes(c,0,-r*.05,r*.3,r*.2,'dead');c.restore();return}
 c.rotate(ang);if(Math.cos(ang)<0)c.scale(1,-1);
 const o=mood==='sleep'?.06:.08+open*.6;c.beginPath();c.moveTo(-r*.15,0);c.arc(0,0,r,o,TAU-o);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='rgba(20,10,0,.45)';c.lineWidth=2;c.lineJoin='round';c.stroke();
 for(const a of[2.2,3.1,4])circ(c,Math.cos(a)*r*.62,Math.sin(a)*r*.62,r*.13,'rgba(255,255,255,.25)');
 if(mood==='sleep'){c.beginPath();c.arc(r*.1,-r*.45,r*.2,0,Math.PI);c.strokeStyle=P.dark;c.lineWidth=2;c.stroke()}else{circ(c,r*.12,-r*.5,r*.24,'#fff');circ(c,r*.2,-r*.48,r*.13,P.dark)}
 c.restore()}
/* lievito */
function yeast(c,x,y,r,t,mood='ok',o={}){
 const w=1+Math.sin(t*3+x*.05)*.03;c.save();c.translate(x,y);c.rotate(Math.sin(t*1.3+x)*.08);
 if(o.bud){circ(c,r*.95,-r*.7,r*.62*o.bud,P.yeast,'#b98f45')}
 c.beginPath();c.ellipse(0,0,r*w,r*.88/w,0,0,TAU);const g=c.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r*1.1);g.addColorStop(0,'#fff6dc');g.addColorStop(1,o.col||'#e9c67c');c.fillStyle=g;c.fill();c.strokeStyle='#b98f45';c.lineWidth=2;c.stroke();
 eyes(c,0,-r*.18,r*.3,r*.17,mood,t);
 if(mood!=='dead'){for(const s of[-1,1])circ(c,s*r*.58,r*.12,r*.12,'rgba(255,130,120,.45)')}
 const m=o.mouth||0;if(m>.05){c.beginPath();c.ellipse(0,r*.3,r*.2,r*.24*m,0,0,TAU);c.fillStyle='#7a2f22';c.fill()}
 else{c.beginPath();if(mood==='sad'||mood==='dead')c.arc(0,r*.48,r*.18,Math.PI*1.15,Math.PI*1.85);else c.arc(0,r*.2,r*.2,.15*Math.PI,.85*Math.PI);c.strokeStyle=P.dark;c.lineWidth=1.8;c.lineCap='round';c.stroke()}
 c.restore()}
function co2(c,x,y,s=1){circ(c,x-8*s,y,5*s,'#ff8d7a');circ(c,x+8*s,y,5*s,'#ff8d7a');circ(c,x,y,5.5*s,'#4a4542','#dfeaf2',1.2)}
function eth(c,x,y,s=1){line(c,x-6*s,y+2*s,x+4*s,y-2*s,P.eth,3*s);line(c,x+4*s,y-2*s,x+11*s,y+3*s,P.eth,2.4*s);circ(c,x-6*s,y+2*s,5*s,P.eth);circ(c,x+4*s,y-2*s,5*s,P.eth);circ(c,x+11*s,y+3*s,3.4*s,'#fff')}
function o2(c,x,y,s=1){circ(c,x-4*s,y,5*s,P.o2,'#234',1);circ(c,x+4*s,y,5*s,P.o2,'#234',1)}
function malt2(c,x,y,r=6){line(c,x-r,y,x+r,y,P.amb,3);hex(c,x-r*1.05,y,r);hex(c,x+r*1.05,y,r)}
function malt3(c,x,y,r=6){line(c,x-r*2,y,x+r*2,y,P.amb,3);for(const k of[-1,0,1])hex(c,x+k*r*2.1,y,r)}
function star(c,x,y,r,f){c.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10-Math.PI/2,q=i%2?r*.5:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=f;c.fill()}
function flower(c,x,y,r,f){for(let i=0;i<5;i++){const a=i*TAU/5;circ(c,x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,r*.5,f)}circ(c,x,y,r*.38,'#fff2c0')}
function cone(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);line(c,0,-24,3,-33,'#5d8a3c',3);for(let j=0;j<5;j++){const w=[11,15,14,10,5][j],yy=-18+j*9;for(const k of[-1,1]){c.beginPath();c.ellipse(k*w*.45,yy,w*.6,9,k*.45,0,TAU);c.fillStyle=j%2?'#7fc05a':'#93d36c';c.fill();c.strokeStyle='#47742c';c.lineWidth=1;c.stroke()}}c.restore()}
function grain(c,x,y,s=1,rot=0,col='#d9a24e'){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();c.ellipse(0,0,14,6.5,0,0,TAU);c.fillStyle=col;c.fill();c.strokeStyle='rgba(60,30,0,.6)';c.lineWidth=1.5;c.stroke();line(c,-9,0,9,0,'rgba(60,30,0,.4)',1.3);c.restore()}
function liquid(c,a='#3b230d',b='#241509'){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)}
function steam(c,t,x,y,n=4,sp=26){for(let i=0;i<n;i++){const k=(t*.35+i/n)%1;c.globalAlpha=.28*(1-k);circ(c,x+(i-(n-1)/2)*sp+Math.sin(t*2+i*2)*6,y-k*46,7+k*9,'#fff');c.globalAlpha=1}}
function thermo(c,x,y,h,k,col){rr(c,x-6,y,12,h,6,'rgba(0,0,0,.45)','rgba(255,255,255,.5)',1.5);const f=(h-6)*C(k);rr(c,x-3,y+h-3-f,6,f,3,col);circ(c,x,y+h+3,9,col,'rgba(255,255,255,.5)',1.5)}
function bar(c,x,y,w,k,col,lab){txt(c,lab,x,y-10,P.ink,12,'left');rr(c,x,y,w,10,5,'rgba(0,0,0,.5)');if(k>.02)rr(c,x,y,Math.max(10,w*C(k)),10,5,col)}
const drift=(p,dt,x0=14,x1=W-14,y0=14,y1=H-14)=>{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<x0){p.x=x0;p.vx=Math.abs(p.vx)}if(p.x>x1){p.x=x1;p.vx=-Math.abs(p.vx)}if(p.y<y0){p.y=y0;p.vy=Math.abs(p.vy)}if(p.y>y1){p.y=y1;p.vy=-Math.abs(p.vy)}};
const mv=(o,x,y,sp,dt)=>{const dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy)||1,k=Math.min(1,sp*dt/d);o.x+=dx*k;o.y+=dy*k;o.a=Math.atan2(dy,dx);return d};
const part=(o={})=>({x:R(20,W-20),y:R(20,H-20),vx:R(-14,14),vy:R(-14,14),...o});

/* ---- catene (amido o proteine) ---- */
class Fr{constructor(x,y,a,items,kind){Object.assign(this,{x,y,a,items,kind,ph:R(0,6),vx:R(-7,7),vy:R(-7,7),va:R(-.12,.12)})}
 get n(){return this.items.length}
 pos(i){const d=this.kind==='s'?12:11,s=(i-(this.n-1)/2)*d,w=this.n>3?Math.sin(s*.055+this.ph)*13:0,ca=Math.cos(this.a),sa=Math.sin(this.a);return{x:this.x+ca*s-sa*w,y:this.y+sa*s+ca*w}}
 up(dt){this.a+=this.va*dt;const h=Math.min(this.n*4.5,70);drift(this,dt,16+h*Math.abs(Math.cos(this.a)),W-16-h*Math.abs(Math.cos(this.a)),22+h*Math.abs(Math.sin(this.a)),H-48-h*Math.abs(Math.sin(this.a)));this.vx*=1-.6*dt;this.vy*=1-.6*dt;if(Math.hypot(this.vx,this.vy)<5){this.vx+=R(-5,5);this.vy+=R(-5,5)}}
 draw(c){const p=arr(this.n,i=>this.pos(i)),s=this.kind==='s',small=s&&this.n<=2;c.beginPath();p.forEach(q=>c.lineTo(q.x,q.y));c.strokeStyle=s?(small?P.amb:'#7a4a18'):'#cdb9ea';c.lineWidth=s?4:5;c.lineJoin='round';c.stroke();
  p.forEach((q,i)=>s?hex(c,q.x,q.y,small?7.2:6.4,small?P.amb2:'#c98430'):circ(c,q.x,q.y,5.4,this.items[i],'rgba(20,10,0,.4)',1.2))}}
function chainSim(kind,make,agents,opt={}){
 let fr,ag,idle=0;const init=()=>{fr=make();idle=0};init();ag=agents.map(t=>({t,x:R(40,320),y:R(40,250),a:0,bite:0,w:R(0,.8)}));
 const rule={alfa:f=>f.n>=6?RI(3,f.n-3):0,beta:f=>f.n>=4?(Math.random()<.5?2:f.n-2):0,endo:f=>f.n>=7?RI(3,f.n-3):0,eso:f=>f.n>=2?(Math.random()<.5?1:f.n-1):0};
 const col={alfa:P.alfa,beta:P.beta,endo:P.prot,eso:'#ff8fd0'};
 const cut=(f,k)=>{const i=fr.indexOf(f);if(i<0||k<1||k>=f.n)return;const mk=(a,b)=>{const m=[...Array(b-a)].map((_,j)=>f.pos(a+j)),x=m.reduce((s,p)=>s+p.x,0)/m.length,y=m.reduce((s,p)=>s+p.y,0)/m.length,g=new Fr(x,y,f.a,f.items.slice(a,b),kind);const s=a?1:-1,z=26;g.vx=Math.cos(f.a)*s*z+R(-9,9);g.vy=Math.sin(f.a)*s*z+R(-9,9);g.ph=f.ph;return g};fr.splice(i,1,mk(0,k),mk(k,f.n))};
 const S={get fr(){return fr},init,run(c,t,dt,act={},mood={}){
  fr.forEach(f=>{f.up(dt);f.draw(c)});let work=0;
  ag.forEach(e=>{const A=act[e.t]??1,m=mood[e.t]||'ok';
   if(m!=='ok'){e.y=Math.min(H-24,e.y+(m==='dead'?16:4)*dt);enzyme(c,e.x,e.y+Math.sin(t*2+e.x)*2,17,col[e.t],0,0,m);if(m==='sleep')txt(c,'z',e.x+16,e.y-18-Math.sin(t*2)*3,P.mut,13);return}
   if(!e.f||!fr.includes(e.f)){e.w-=dt*A;e.f=null;if(e.w<=0){const ok=fr.filter(f=>rule[e.t](f));if(ok.length){e.f=pick(ok);e.k=rule[e.t](e.f);e.bite=0;work++}else e.w=.3}}else work++;
   let op=.3+.3*Math.sin(t*4+e.x);
   if(e.f){const p=e.f.pos(e.k),q=e.f.pos(e.k-1),x=(p.x+q.x)/2,y=(p.y+q.y)/2,d=mv(e,x,y,70*A+4,dt);if(d<13){e.bite+=dt*(A+.05);op=Math.abs(Math.cos(e.bite*11));if(e.bite>.42){cut(e.f,e.k);e.f=null;e.w=R(.15,.7)}}}
   else{e.x+=Math.sin(t+e.y)*8*dt;e.y+=Math.cos(t*.8+e.x*.02)*8*dt}
   e.x=C(e.x,18,W-18);e.y=C(e.y,18,H-46);enzyme(c,e.x,e.y,17,col[e.t],e.a,op)});
  if(!work&&!opt.once){idle+=dt;if(idle>3.5)init()}else idle=0}};
 return S}
const starch=(n=3,l=15)=>()=>arr(n,i=>new Fr(W/2+R(-30,30),55+i*(200/Math.max(1,n-1)||0),R(-.25,.25),Array(l).fill(1),'s'));
const protein=(n=3,l=16)=>()=>arr(n,i=>new Fr(W/2+R(-30,30),55+i*(190/Math.max(1,n-1)||0),R(-.25,.25),arr(l,()=>pick(AA)),'p'));

/* ---- lieviti che mangiano ---- */
function eaters(n,o={}){
 const ys=arr(n,i=>({x:50+i*(260/Math.max(1,n-1)||0),y:R(110,220),r:o.r||22,m:0,a:0,w:R(0,1),bud:0})),food=[],out=[];
 const add=()=>food.push(part({k:(o.foods||[1,2])[RI(0,(o.foods||[1,2]).length-1)],y:R(30,250),vx:R(-12,12),vy:R(-10,10)}));
 for(let i=0;i<(o.food||9);i++)add();let ate=0,spawn=0;
 return{ys,out,get ate(){return ate},run(c,t,dt,sp=1,x={}){
  spawn+=dt*sp;if(food.length<(o.food||9)&&spawn>.8){spawn=0;add()}
  food.forEach(f=>{drift(f,dt);if(f.k===1)hex(c,f.x,f.y,7);else if(f.k===2)malt2(c,f.x,f.y);else if(f.k===3)malt3(c,f.x,f.y)});
  for(let i=out.length-1;i>=0;i--){const p=out[i];p.l+=dt;if(p.t==='c'){p.y-=48*dt;p.x+=Math.sin(t*4+p.s)*10*dt;circ(c,p.x,p.y,15,'rgba(223,234,242,.13)','rgba(223,234,242,.45)',1.2);co2(c,p.x,p.y,.8);if(p.y<-15)out.splice(i,1)}else{drift(p,dt);c.globalAlpha=C((p.life-p.l)/1);if(p.t==='e')eth(c,p.x,p.y,.9);else if(p.t==='s')star(c,p.x,p.y,8,'#ffd84d');else if(p.t==='f')poly(c,p.x,p.y,7,3,-Math.PI/2,'#e0563f');c.globalAlpha=1;if(p.l>p.life)out.splice(i,1)}}
  ys.forEach((y,i)=>{y.w-=dt*sp;y.m=Math.max(0,y.m-dt*2);
   if(!y.f||!food.includes(y.f)){y.f=null;if(y.w<=0&&food.length){const fr=food.filter(f=>!ys.some(q=>q!==y&&q.f===f));if(fr.length)y.f=fr.reduce((a,b)=>Math.hypot(a.x-y.x,a.y-y.y)<Math.hypot(b.x-y.x,b.y-y.y)?a:b)}}
   if(y.f){const d=mv(y,y.f.x,y.f.y,42*sp+3,dt);if(d<34)y.m=1;if(d<9){const k=y.f.k;food.splice(food.indexOf(y.f),1);y.f=null;y.w=R(.5,1.3);ate+=k;for(let j=0;j<k;j++){for(const s of[-1,1]){out.push({t:'c',x:y.x+s*14+j*6,y:y.y-14-j*13,s:R(0,6),l:0});out.push({t:'e',x:y.x+s*18,y:y.y+18,vx:s*R(8,22),vy:R(4,18),l:0,life:5})}}
     if(x.ester&&Math.random()<x.ester)out.push({t:'s',x:y.x,y:y.y,vx:R(-25,25),vy:R(-25,10),l:0,life:6});if(x.fusel&&Math.random()<x.fusel)out.push({t:'f',x:y.x,y:y.y,vx:R(-25,25),vy:R(-25,10),l:0,life:6})}}
   y.x=C(y.x,26,W-26);y.y=C(y.y,40,H-26);yeast(c,y.x,y.y,y.r,t+i,x.mood||'ok',{mouth:y.m,bud:x.bud?ease((t*.12+i*.3)%1):0})})}}}

const SC={};
/* 1 MALTAZIONE */
SC.malto=step=>{const gx=185,gy=140,rx=128,ry=72,gran=arr(46,()=>{const a=R(0,TAU),q=Math.sqrt(R(0,1))*.78;return{x:gx+18+Math.cos(a)*q*rx*.86,y:gy+Math.sin(a)*q*ry*.86,r:R(5,9)}});
 const al=arr(26,i=>{const a=-2.25+i*4.5/25;return{x:gx+Math.cos(a)*rx*.9,y:gy+Math.sin(a)*ry*.86,a}});
 const ms=arr(12,i=>({k:i/12,to:pick(al)})),en=[],dr=arr(22,()=>({a:R(0,TAU),k:R(0,1)})),mel=arr(11,()=>({x:gx+R(-70,90),y:gy+R(-40,40),p:R(0,1)}));let T0=null,ew=0;
 return(c,t,dt,v)=>{if(T0===null)T0=t;const q=t-T0,g=c.createLinearGradient(0,0,0,H);const kiln=step===4;g.addColorStop(0,step===1?'#17324a':kiln?mix('#2a1509','#5a1c08',C((v-80)/140)):'#173038');g.addColorStop(1,step===1?'#0f2233':kiln?mix('#3a1a08','#a03010',C((v-80)/140)):'#0e2026');c.fillStyle=g;c.fillRect(0,0,W,H);
  const sw=step===1?1+.06*ease(q/8):step>1&&step<4?1.06:1;
  if(step>=2&&step<4){const gr=step===2?ease(q/9):1;c.lineCap='round';for(let i=0;i<4;i++){c.beginPath();const y0=gy-12+i*9;c.moveTo(gx-rx*sw+4,y0);c.quadraticCurveTo(gx-rx-22*gr,y0+6+i*3,gx-rx-34*gr+i*4,y0+30*gr+i*6+Math.sin(t+i)*2);c.strokeStyle='#efe3bd';c.lineWidth=5-i*.6;c.stroke()}}
  if(kiln&&v>95)for(let i=0;i<6;i++){const k=(t*.5+i/6)%1;c.globalAlpha=(1-k)*.5;circ(c,60+i*48,H-k*70,10*(1-k)+3,i%2?'#ff8a2b':'#ffb84d');c.globalAlpha=1}
  c.save();c.translate(gx,gy);c.scale(sw,sw);c.translate(-gx,-gy);
  const husk=kiln?ramp([[80,'#dba651'],[105,'#bd7a33'],[150,'#7d4218'],[200,'#3a1c0d'],[230,'#1c0e08']],v):'#d9a24e',endo=kiln?ramp([[80,'#fff3d6'],[105,'#f2cf94'],[150,'#b87438'],[200,'#5a2f17'],[230,'#2c160c']],v):'#fff0cf';
  c.beginPath();c.ellipse(gx,gy,rx,ry,0,0,TAU);c.fillStyle=husk;c.fill();c.strokeStyle='rgba(50,25,0,.7)';c.lineWidth=3;c.stroke();
  c.beginPath();c.ellipse(gx+2,gy,rx-9,ry-9,0,0,TAU);c.fillStyle=endo;c.fill();
  const wall=step===3?1-ease(q/9):step===4?0:1;c.save();c.beginPath();c.ellipse(gx+2,gy,rx-11,ry-11,0,0,TAU);c.clip();
  if(wall>.02){c.globalAlpha=wall;c.strokeStyle='#a98a55';c.lineWidth=3;for(let i=-1;i<9;i++)for(let j=0;j<5;j++)poly(c,gx-86+i*30+(j%2)*15,gy-56+j*27,17,6,Math.PI/6,null,'#b39561',2.6);c.globalAlpha=1}
  gran.forEach(p=>{circ(c,p.x,p.y,p.r,kiln?mix(endo,'#ffffff',.18):'#fffdf4','rgba(170,130,70,.55)',1.2)});c.restore();
  c.beginPath();c.ellipse(gx-rx+30,gy,20,34,0,0,TAU);c.fillStyle=kiln?mix('#cfd68a','#4a2a12',C((v-80)/90)):'#cfe08c';c.fill();c.strokeStyle='#7d9044';c.lineWidth=2;c.stroke();
  if(!kiln)eyes(c,gx-rx+30,gy-6,7,4,step===0?'sleep':'ok',t);
  if(step<4)al.forEach(p=>circ(c,p.x,p.y,4.6,step>=2?'#8f7bd8':'#c9b9ef','#5d4d9a',1));
  c.restore();
  if(step===0){tag(c,'Germe',62,232,'#cfe08c');line(c,68,220,88,166,'#cfe08c',1.5);tag(c,'Amido (la dispensa)',214,136,P.amb2);tag(c,'Buccia',300,30,'#e9b765');line(c,292,41,268,84,'#e9b765',1.5);tag(c,'Aleurone: fabbrica di enzimi',228,254,'#c9b9ef');line(c,240,243,232,202,'#c9b9ef',1.5)}
  if(step===1){dr.forEach(d=>{d.k+=dt*.3;if(d.k>1){d.k=0;d.a=R(0,TAU)}const m=L(1.45,.55,d.k),x=gx+Math.cos(d.a)*rx*m,y=gy+Math.sin(d.a)*ry*m*1.1;c.globalAlpha=C(d.k*4)*C((1-d.k)*4);circ(c,x,y,5,P.o2);circ(c,x-1.5,y-1.5,1.5,'#fff');c.globalAlpha=1});tag(c,'Acqua nel chicco: '+Math.round(L(12,45,ease(q/8)))+'%',W/2,266,P.o2)}
  if(step===2){ms.forEach(m=>{m.k+=dt*.28;if(m.k>1){m.k=0;en.push({x:m.to.x,y:m.to.y,vx:-Math.cos(m.to.a)*14+R(-6,6),vy:-Math.sin(m.to.a)*14+R(-6,6),l:0,c:pick([P.alfa,P.beta,P.prot]),a:R(0,6)});m.to=pick(al)}const k=ease(m.k),x=L(gx-rx+34,m.to.x,k),y=L(gy,m.to.y,k)+Math.sin(k*3.1)*(m.to.y<gy?-14:14);star(c,x,y,7,'#a4e34f')});
   for(let i=en.length-1;i>=0;i--){const e=en[i];e.l+=dt;drift(e,dt,95,290,90,190);c.globalAlpha=C(e.l*3)*C((9-e.l));enzyme(c,e.x,e.y,9,e.c,Math.atan2(e.vy,e.vx),.4+.4*Math.sin(t*6+i));c.globalAlpha=1;if(e.l>9)en.splice(i,1)}tag(c,'Gibberellina: "sveglia!"',118,24,'#a4e34f');tag(c,'Nascono gli enzimi',246,262,P.ink)}
  if(step===3){ew+=dt;if(!en.length)for(let i=0;i<7;i++)en.push({x:R(110,280),y:R(95,185),vx:R(-22,22),vy:R(-16,16),c:P.prot});en.forEach((e,i)=>{drift(e,dt,95,290,90,190);enzyme(c,e.x,e.y,12,e.c,Math.atan2(e.vy,e.vx),.5+.5*Math.sin(t*9+i))});tag(c,q<8?'Le pareti si sciolgono…':'Amido libero, chicco friabile',W/2,262,P.prot)}
  if(kiln){mel.forEach((m,i)=>{const s=C((v-85)/90)*.5+.06;m.p+=dt*s;const k=m.p%1.6;if(k<1){const d=(1-ease(k))*22;c.globalAlpha=C((1-k)*5);hex(c,m.x-d,m.y,5);circ(c,m.x+d,m.y,4.6,AA[i%6],'#0004',1);c.globalAlpha=1}if(k>.92){const z=C((k-.92)/.3);c.globalAlpha=C((1.6-k)*3);poly(c,m.x,m.y,5+6*z,7,i,'#5a2a10','#ffb066',1.5);c.globalAlpha=1}});tag(c,'Zucchero + amminoacido = colore e tostato',W/2,266,'#ffb066');steam(c,t,W/2,62,5,42)}}};
/* 2 MACINATURA */
SC.mulino=step=>{const g=[],p=[];let w=0;return(c,t,dt,v)=>{c.fillStyle='#12262c';c.fillRect(0,0,W,H);const gap=step?v:1.2,cx=180,cy=128,rr0=52,off=rr0+gap*4;
 w+=dt;if(w>.5){w=0;g.push({x:cx+R(-9,9),y:-10,r:R(0,6)})}
 c.beginPath();c.moveTo(110,0);c.lineTo(168,66);c.moveTo(250,0);c.lineTo(192,66);c.strokeStyle='#5f7d86';c.lineWidth=5;c.stroke();
 for(let i=g.length-1;i>=0;i--){const q=g[i];q.y+=(q.y<72?95:58)*dt;q.x=L(q.x,cx,dt*2);q.r=L(q.r,Math.PI/2,dt*3);grain(c,q.x,q.y,.95,q.r);if(q.y>cy){g.splice(i,1);
   const fine=C((1-gap)/.6),coarse=C((gap-1.4)/.6);if(coarse>.5&&Math.random()<coarse*.8)p.push({t:'g',x:cx,y:cy+8,vx:R(-20,20),vy:60,r:R(0,6)});else{const hn=fine>.3?7:2;for(let j=0;j<hn;j++)p.push({t:'h',x:cx,y:cy+8,vx:R(-48,48),vy:R(40,90),r:R(0,6),s:fine>.3?.35:.9});for(let j=0;j<6+fine*12;j++)p.push({t:'e',x:cx,y:cy+8,vx:R(-55,55),vy:R(40,100),s:fine>.3?R(1,2.2):R(2.4,4.6)})}}}
 for(const s of[-1,1]){const x=cx+s*off;circ(c,x,cy,rr0,'#8d8a86','#4d4a47',4);for(let i=0;i<14;i++){const a=-s*t*2.2+i*TAU/14;line(c,x+Math.cos(a)*(rr0-9),cy+Math.sin(a)*(rr0-9),x+Math.cos(a)*(rr0-2),cy+Math.sin(a)*(rr0-2),'#55524f',3)}circ(c,x,cy,9,'#4d4a47')}
 rr(c,40,236,280,60,10,'#0b1a1f','#5f7d86',3);
 p.forEach(q=>{if(q.y<258+((q.x*7)%14)){q.vy+=170*dt;q.x=C(q.x+q.vx*dt,52,308);q.y+=q.vy*dt;q.r+=dt*4}else q.vy=0;if(q.t==='g')grain(c,q.x,q.y,.9,q.r);else if(q.t==='h'){c.save();c.translate(q.x,q.y);c.rotate(q.r);c.beginPath();c.ellipse(0,0,13*q.s,5*q.s,0,0,Math.PI);c.fillStyle='#d9a24e';c.fill();c.strokeStyle='#7a5320';c.lineWidth=1.2;c.stroke();c.restore()}else circ(c,q.x,q.y,q.s,'#fff3d6')});if(p.length>260)p.splice(0,p.length-260);
 if(!step){tag(c,'Buccia quasi intera = filtro',96,214,'#e9b765');tag(c,'Amido esposto',290,214,P.amb2)}}};
/* 3 ACQUA */
SC.acqua=step=>{const K={Ca:['Ca²⁺','#8fd694'],SO:['SO₄²⁻','#ffe45c'],Cl:['Cl⁻','#6db7ff'],HC:['HCO₃⁻','#ff9d8a'],Mg:['Mg²⁺','#c9b9ef']},io=arr(15,i=>part({k:['Ca','SO','Cl','HC','Mg'][i%5],y:R(30,250)}));const sim=chainSim('s',starch(3,13),['alfa','beta','beta']);
 return(c,t,dt,v)=>{if(step===1){liquid(c);const A=bell(v,5.4,.42);sim.run(c,t,dt*(.12+A),{alfa:.15+A,beta:.15+A},A<.12?{alfa:'sleep',beta:'sleep'}:{});tag(c,A>.75?'Si sta da dio':A>.3?'Mah, insomma':'Sciopero',W/2,268,A>.75?'#8fd694':A>.3?P.amb2:P.alfa);return}
 liquid(c,'#16405f','#0c2436');for(let i=0;i<18;i++){const x=(i*47+Math.sin(t*.5+i)*20)%W,y=(i*83+t*6)%H;circ(c,x,y,2,'rgba(255,255,255,.18)')}
 if(step===0)io.forEach(p=>{drift(p,dt);circ(c,p.x,p.y,19,K[p.k][1],'rgba(0,0,0,.35)',2);txt(c,K[p.k][0],p.x,p.y+1,'#1a1108',p.k==='SO'||p.k==='HC'?10.5:12.5)});
 else{const n=Math.round(v*14/100);io.forEach((p,i)=>{drift(p,dt,20,W-20,20,150);const s=i<n;circ(c,p.x,p.y,16,K[s?'SO':'Cl'][1],'rgba(0,0,0,.35)',2);txt(c,s?'SO₄':'Cl',p.x,p.y+1,'#1a1108',11)});const h=v/100;cone(c,70,222,.7+h*.75);c.save();c.translate(290,225);const s=.9+(1-h)*1;grain(c,0,0,s*1.5,-.5);grain(c,12,14,s*1.3,-.2);c.restore();tag(c,'Luppolo secco e netto',84,274,P.hop);tag(c,'Malto morbido e pieno',282,274,P.amb2)}}};
/* 4 PROTEINE */
SC.proteine=step=>{let sim;const col=arr(34,()=>pick(AA));if(step===1)sim=chainSim('p',protein(3,17),['endo','endo']);if(step===2)sim=chainSim('p',protein(4,9),['eso','eso','eso']);
 return(c,t,dt,v)=>{liquid(c);
 if(step===0){const k=(Math.sin(t*.55-1.4)+1)/2,e=ease(k);const pts=col.map((_,i)=>{const a=i*.92,r=16+((i*37)%50);const bx=180+Math.cos(a)*r*.85,by=138+Math.sin(a*1.3)*r*.75,lx=26+i*9.4,ly=138+Math.sin(i*.55+t)*26;return{x:L(bx+Math.sin(t*2+i)*1.5,lx,e),y:L(by,ly,e)}});c.beginPath();pts.forEach(p=>c.lineTo(p.x,p.y));c.strokeStyle='#cdb9ea';c.lineWidth=6;c.lineJoin='round';c.stroke();pts.forEach((p,i)=>circ(c,p.x,p.y,7,col[i],'rgba(20,10,0,.45)',1.3));tag(c,e<.35?'Proteina arrotolata':e>.75?'Srotolata: una collana di amminoacidi':'Si srotola…',W/2,252,P.prot);return}
 if(step<3){sim.run(c,t,dt);if(step===1)tag(c,'Proteasi: taglia nel mezzo',W/2,270,P.prot);else tag(c,'Peptidasi: stacca le perline dal fondo',W/2,270,'#ff8fd0');return}
 /* bilancia: minuti di sosta */
 const m=v,haze=C(1-m/18),foam=m<20?L(.72,1,m/20):Math.max(.08,1-(m-20)/45),fan=C(.35+m/70);const x0=36,y0=48,h=188;
 c.save();c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+116,y0);c.lineTo(x0+103,y0+h);c.lineTo(x0+13,y0+h);c.closePath();c.save();c.clip();const fh=48*foam;c.fillStyle='#e79a2d';c.fillRect(x0,y0+18,120,h);c.globalAlpha=haze*.55;c.fillStyle='#fff0cf';c.fillRect(x0,y0+18,120,h);c.globalAlpha=1;for(let i=0;i<9;i++){const k=(t*.25+i/9)%1;circ(c,x0+22+(i*29)%76,y0+h-k*(h-60),2.3,'rgba(255,255,255,.6)')}c.restore();for(let i=0;i<7;i++)circ(c,x0+12+i*15.5,y0+20+Math.sin(i*2)*2,9+3*foam,'#fff6e6');c.fillStyle='#fff6e6';c.fillRect(x0+4,y0+18,108,fh*.55);for(let i=0;i<6&&foam>.5;i++)circ(c,x0+15+i*17,y0+12-12*foam,11*foam,'#fff6e6');c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+13,y0+h);c.lineTo(x0+103,y0+h);c.lineTo(x0+116,y0);c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=3;c.stroke();c.restore();
 bar(c,186,76,150,foam,'#fff0d0','Tenuta della schiuma');bar(c,186,130,150,fan,'#8fd694','Cibo per il lievito');bar(c,186,184,150,1-haze*.85,P.o2,'Limpidezza')}};
/* 5 AMIDO */
SC.amido=step=>{let sim,sim2;if(step===1)sim=chainSim('s',starch(3,17),['alfa','alfa']);if(step===2)sim=chainSim('s',starch(3,13),['beta','beta','beta']);if(step===3)sim=chainSim('s',starch(4,15),['alfa','alfa','beta','beta','beta']);if(step===4)sim=chainSim('s',()=>arr(9,i=>new Fr(R(50,310),R(40,250),R(0,3),Array(pick([1,2,2,3,4])).fill(1),'s')),['alfa','beta','beta'],{once:1});let T0=null;
 return(c,t,dt,v)=>{if(T0===null)T0=t;const q=(t-T0)%14;
 if(step===0){const k=ease(C((q-2)/7)),T=Math.round(L(40,66,C(q/9)));liquid(c,mix('#24405a','#4a2a0d',k),'#1e1309');const n=5;for(let i=0;i<n;i++){const x=70+(i%3)*110+(i>2?55:0),y=i>2?205:92,r=L(24,40,k);c.globalAlpha=1-k*.75;circ(c,x,y,r,'#fff3d6','#b98f45',2);for(let j=1;j<4;j++)circ(c,x,y,r*j/4,null,'rgba(185,143,69,.5)',1.5);c.globalAlpha=1;if(k>.15)for(let j=0;j<4;j++){const f=new Fr(x+Math.cos(j*1.6+i)*r*k*.8,y+Math.sin(j*1.6+i)*r*k*.8,j*.8+i+Math.sin(t+j)*.1,Array(Math.max(3,Math.round(8*k))).fill(1),'s');f.ph=j;c.globalAlpha=k;f.draw(c);c.globalAlpha=1}}
  for(let i=0;i<12;i++)circ(c,(i*61+t*20)%W,(i*97+Math.sin(t+i)*12)%H,3,'rgba(109,183,255,.6)');thermo(c,338,34,120,(T-30)/50,P.alfa);tag(c,T+' °C: '+(k<.1?'granuli duri e chiusi':k<.9?'i granuli si gonfiano…':'catene libere: ora si taglia'),160,268,P.amb2);return}
 liquid(c);
 if(step===3){const A=v<48?.1:C(bell(v,71,9)),B=v<48?.1:C(bell(v,63,6)),gel=C((v-52)/10,.12,1);sim.run(c,t,dt,{alfa:A*gel,beta:B*gel},{alfa:v>=79?'dead':v<50?'sleep':'ok',beta:v>=71?'dead':v<50?'sleep':'ok'});thermo(c,340,26,110,(v-45)/40,v>70?P.alfa:P.amb);return}
 if(step===4){sim.run(c,t,dt,{}, {alfa:'dead',beta:'dead'});thermo(c,340,26,110,.9,P.alfa);tag(c,'78 °C: tutti a casa',W/2,24,P.alfa);return}
 sim.run(c,t,dt);tag(c,step===1?'Alfa: taglia dove capita':'Beta: due zuccheri alla volta, precisa',W/2,270,step===1?P.alfa:P.beta)}};
/* 6 FILTRAZIONE */
SC.filtro=step=>{const hs=arr(120,()=>({x:R(66,294),y:R(112,206),r:R(0,3),s:R(.6,1)})),d=[],fl=arr(26,()=>({x:R(70,290),y:R(70,200)}));let w=0;
 return(c,t,dt,v)=>{c.fillStyle='#12262c';c.fillRect(0,0,W,H);const T=step===2?v:step===1?76:67,bad=step===2?C((v-78)/14):0,clear=step===0?C((t%16)/11):1;rr(c,56,34,248,190,10,'#3a240f','#8d8a86',4);
 const g=c.createLinearGradient(0,40,0,220);g.addColorStop(0,step?'#5a4326':'#8a5414');g.addColorStop(1,'#9c5f17');c.fillStyle=g;c.fillRect(60,step?52:64,240,step?168:156);
 if(step){for(let i=0;i<9;i++){const k=(t*.9+i/9)%1;circ(c,76+i*26,18+k*36,3,P.o2)}line(c,66,16,296,16,'#8d8a86',5);tag(c,'Acqua calda '+Math.round(T)+' °C',W/2,16,P.o2)}
 hs.forEach(h=>{c.save();c.translate(h.x,h.y);c.rotate(h.r);c.beginPath();c.ellipse(0,0,12*h.s,4.6*h.s,0,0,Math.PI);c.fillStyle='#dcae60';c.fill();c.strokeStyle='#7a5320';c.lineWidth=1;c.stroke();c.restore()});
 for(let x=64;x<298;x+=9)line(c,x,216,x+4,216,'#c9c5c0',3);
 w+=dt;if(w>.13){w=0;const r=Math.random();d.push({x:R(70,290),y:step?58:72,t:r<.62?'s':(r<.62+bad*.38?'t':(step===0&&Math.random()>clear?'h':'s')),v:R(28,44)});if(bad&&Math.random()<bad*.7)d.push({x:R(70,290),y:R(120,200),t:'t',v:R(24,38)})}
 for(let i=d.length-1;i>=0;i--){const p=d[i];if(p.y<222){p.y+=p.v*dt;p.x+=Math.sin(p.y*.2+i)*12*dt;if(p.t==='h'&&p.y>150&&Math.random()<dt*clear*3){d.splice(i,1);continue}}else{p.x=L(p.x,180,dt*4);p.y+=26*dt}if(p.t==='s')hex(c,p.x,p.y,5);else if(p.t==='t')poly(c,p.x,p.y,6.5,3,p.y*.05,P.tan,'#ffb8a0',1);else circ(c,p.x,p.y,4,'#fff3d6');if(p.y>272)d.splice(i,1)}
 c.beginPath();c.moveTo(64,224);c.lineTo(296,224);c.lineTo(190,250);c.lineTo(170,250);c.closePath();c.fillStyle='rgba(141,138,134,.35)';c.fill();
 const mc=step===0?mix('#d6b98a','#d98a20',clear):mix('#d98a20','#7a3a1a',bad*.7);rr(c,174,248,12,42,0,mc);
 if(step===0)tag(c,clear<.5?'Esce torbido: si ricircola':'Le bucce filtrano: ora è limpido',W/2,268,P.amb2);if(step===1)tag(c,'L\'acqua porta via gli ultimi zuccheri',W/2,268,P.amb2)}};
/* 7 BOLLITURA */
SC.bollitura=step=>{const bub=arr(26,()=>({x:R(20,340),y:R(0,H),r:R(3,9),v:R(60,130)})),pr=arr(15,i=>part({k:i%2,x:R(40,320),y:R(60,230),g:i%3})),dms=[];let w=0,T0=null;
 const boil=(c,t,dt,p=1)=>{bub.forEach(b=>{b.y-=b.v*dt*p;b.x+=Math.sin(t*5+b.r)*16*dt;if(b.y<-10){b.y=H+10;b.x=R(20,340)}circ(c,b.x,b.y,b.r,'rgba(255,230,190,.12)','rgba(255,230,190,.35)',1.2)})};
 return(c,t,dt,v)=>{if(T0===null)T0=t;const q=t-T0;liquid(c,'#6e3c0d','#3a1e08');
 if(step===0){boil(c,t,dt,.7);const u=q%11,k=ease((u-3.2)/2.4),sh=u>1.5&&u<5.6?1.6:0,x=180+R(-sh,sh),y=132+R(-sh,sh),n6=arr(6,i=>({x:x+Math.cos(i*TAU/6-Math.PI/2)*52,y:y+Math.sin(i*TAU/6-Math.PI/2)*52})),n5=arr(5,i=>({x:x+Math.cos(i*TAU/5-Math.PI/2)*46,y:y+Math.sin(i*TAU/5-Math.PI/2)*46}));
  const nodes=n6.map((p,i)=>{if(i<5)return{x:L(p.x,n5[i].x,k),y:L(p.y,n5[i].y,k)};return{x:L(p.x,x-96,k),y:L(p.y,y-34,k)}});const col=mix(P.hop,'#ffb02e',k);
  [[0,'OH',0,-30],[1,'',34,-10],[2,'O',34,16],[4,'',-34,16]].forEach(([i,l,dx,dy])=>{const p=nodes[i];line(c,p.x,p.y,p.x+dx,p.y+dy,col,4);circ(c,p.x+dx,p.y+dy,l?11:7,l?'#ff8d7a':col);if(l)txt(c,l,p.x+dx,p.y+dy+1,P.dark,11)});
  c.beginPath();(k<.5?nodes:nodes.slice(0,5)).forEach(p=>c.lineTo(p.x,p.y));c.closePath();c.fillStyle=k<.5?'rgba(143,208,106,.18)':'rgba(255,176,46,.2)';c.fill();c.strokeStyle=col;c.lineWidth=7;c.lineJoin='round';c.stroke();if(k>=.5)line(c,nodes[4].x,nodes[4].y,nodes[5].x,nodes[5].y,col,6);nodes.forEach((p,i)=>circ(c,p.x,p.y,8.5,i===5?'#fff':col,'rgba(0,0,0,.4)',1.5));
  eyes(c,x,y-4,12,6,'ok',t);c.beginPath();c.arc(x,y+(k>.5?12:20),8,k>.5?.1*Math.PI:1.15*Math.PI,k>.5?.9*Math.PI:1.85*Math.PI);c.strokeStyle=P.ink;c.lineWidth=2.4;c.stroke();
  tag(c,k<.05?'Alfa-acido: anello a 6, si scioglie poco':k<.95?'Il calore stringe l\'anello…':'Iso-alfa-acido: anello a 5, amaro e solubile',W/2,266,k<.5?P.hop:P.amb);return}
 if(step===1){boil(c,t,dt,.8);const k=ease((q%13-2)/6);pr.forEach((p,i)=>{if(k<.02&&q%13<1){p.x=R(40,320);p.y=R(50,220)}const tx=[100,185,268][p.g]+((i*17)%34-17),ty=L(110,238,C((k-.5)*2))+((i*23)%30-15);p.x+=(Math.sin(t*2+i)*18+(tx-p.x)*k*1.6)*dt;p.y+=(Math.cos(t*1.7+i*2)*18+(ty-p.y)*k*1.6)*dt;if(p.k)poly(c,p.x,p.y,8,3,t+i,P.tan,'#ffb8a0',1.2);else{c.beginPath();for(let j=0;j<7;j++)c.lineTo(p.x+(j-3)*L(6,3,k),p.y+Math.sin(j*1.6+i)*7);c.strokeStyle='#d9c6f5';c.lineWidth=6;c.lineJoin='round';c.lineCap='round';c.stroke()}});tag(c,k<.3?'Proteine e tannini girano liberi':k<.8?'Si aggrappano: nascono i fiocchi':'I fiocchi cadono sul fondo',W/2,24,'#d9c6f5');return}
 if(step===2){c.fillStyle='#12262c';c.fillRect(0,0,W,92);boil(c,t,dt);c.fillStyle='#12262c';c.fillRect(0,0,W,88);c.beginPath();for(let x=0;x<=W;x+=12)c.lineTo(x,92+Math.sin(x*.08+t*6)*4);c.strokeStyle='#ffd9a0';c.lineWidth=3;c.stroke();const lid=v>.5;w+=dt;if(w>.32&&dms.length<44){w=0;dms.push({x:R(40,320),y:H+5,vx:R(-9,9),up:1})}
  for(let i=dms.length-1;i>=0;i--){const p=dms[i];p.x=C(p.x+p.vx*dt,20,340);p.y+=(p.up?-52:38)*dt;if(lid&&p.y<62)p.up=0;if(lid&&!p.up&&p.y>R(150,260))p.up=1;if(!lid)p.up=1;poly(c,p.x,p.y,7.5,4,0,'#ffe45c','#8a7410',1.3);if(p.y<-10)dms.splice(i,1)}steam(c,t,W/2,86,6,46);if(lid){rr(c,14,40,332,12,6,'#a9a5a0','#5b5855',2);circ(c,180,34,9,'#5b5855')}tag(c,lid?'Coperchio chiuso: il DMS ricade':'Coperchio aperto: il DMS vola via',W/2,266,'#ffe45c');return}
 boil(c,t,dt);const u=(1-Math.exp(-.04*v))/4.15*1.053,ib=u/.247,ar=Math.exp(-v/14);cone(c,72,120+Math.sin(t*1.5)*5,1.5);const n=Math.round(ar*16);for(let i=0;i<n;i++){const a=i*2.4+t*.6,r=48+((i*13)%24);flower(c,72+Math.cos(a)*r*.85,120+Math.sin(a)*r,6,pick2(i))}bar(c,172,104,156,ib,'#ffb02e','Amaro');bar(c,172,162,156,ar,'#ff9ec4','Aroma')}};
const pick2=i=>['#ff9ec4','#ffd84d','#a4e34f','#c9b9ef'][i%4];
/* 8 RAFFREDDAMENTO */
SC.freddo=step=>{const bac=arr(9,()=>part({vx:R(-20,20),vy:R(-20,20)})),fl=arr(20,()=>({x:R(20,340),y:R(30,200),s:R(3,8)})),ox=arr(16,()=>part());const ys=arr(5,i=>({x:50+i*65,y:150+((i%2)*50),o:0}));let T0=null;
 return(c,t,dt,v)=>{if(T0===null)T0=t;const q=t-T0;
 if(step===0){const k=C((v-10)/90);liquid(c,mix('#5a3a12','#8f4410',k),mix('#2a2016','#4a2008',k));const cold=C((45-v)/30);fl.forEach((f,i)=>{f.y+=(10+f.s)*dt*cold;if(f.y>262)f.y=R(-20,40);c.globalAlpha=cold;for(let j=0;j<4;j++)circ(c,f.x+j*f.s*.8,f.y+Math.sin(j*2+i)*4,f.s*.7,'#efe0f5');c.globalAlpha=1});if(v>70)steam(c,t,W/2,54,6,44);const risk=bell(v,37,14);bac.forEach((b,i)=>{if((i+.5)/9<risk){drift(b,dt);c.save();c.translate(b.x,b.y);c.rotate(Math.atan2(b.vy,b.vx));for(let j=-1;j<2;j++)line(c,-11,j*3,-18,j*5+Math.sin(t*12+j)*2,'#7bd36c',1.5);rr(c,-12,-7,24,14,7,'#7bd36c','#2f6a28',2);eyes(c,3,-1,4,2.6,'ok',t);c.restore()}});thermo(c,338,30,170,(v-5)/95,v>60?P.alfa:v>30?P.amb:P.o2);if(risk>.5)tag(c,'Batteri in festa: scappa!',150,24,'#7bd36c');return}
 liquid(c,'#5a3a12','#2a1a0a');
 if(step===1){ox.forEach((o,i)=>{const y=ys[i%5],k=C(q/8);if(i<ys.length*3&&q>2+i*.35){mv(o,y.x,y.y,46,dt);if(Math.hypot(o.x-y.x,o.y-y.y)<8){o.x=R(20,340);o.y=-10;y.o=Math.min(1,y.o+.34)}}else drift(o,dt);o2(c,o.x,o.y)});ys.forEach((y,i)=>{if(y.o>.05){circ(c,y.x,y.y,30+Math.sin(t*3+i)*1.5,null,`rgba(109,183,255,${y.o*.8})`,2+4*y.o)}yeast(c,y.x,y.y,24,t+i,y.o>.3?'ok':'sleep',{mouth:y.o>.3&&Math.sin(t*4+i)>.4?.6:0})});tag(c,'Ossigeno = membrane robuste',W/2,266,P.o2);return}
 ys.forEach((y,i)=>{const n=RIs(i),k=ease((q-i*.25)/2.6);yeast(c,y.x,L(-40-i*30,y.y,k),22,t+i)});for(let i=0;i<16;i++){const k=ease((q-.6-i*.14)/2.6);yeast(c,24+(i*67)%318,L(-30,62+(i*43)%190,k),10,t+i)}for(let i=0;i<14;i++)malt2(c,(i*71+t*5)%W,30+(i*53)%230,5);tag(c,'Tanti e in forma: partenza veloce',W/2,268,P.yeast)}};
const RIs=i=>i;
/* 9 FERMENTAZIONE */
SC.fermenta=step=>{let e;if(step===0)e=eaters(5,{food:10});if(step===1)e=eaters(4,{food:12,foods:[1,1,2]});if(step===4)e=eaters(5,{food:12,foods:[1,2]});let T0=null;const line9=[];
 return(c,t,dt,v)=>{if(T0===null)T0=t;const q=t-T0;liquid(c,'#7a4a12','#3a220a');
 if(step===0){const u=q%16,w=C((u-6)/3);e.run(c,t,dt,w*.9,{mood:u<6?'sleep':'ok',bud:u>7});tag(c,u<6?'Sembrano fermi, si preparano':'Svegli: mangiano e figliano',W/2,268,P.yeast);return}
 if(step===1){e.run(c,t,dt,1.1);tag(c,'CO₂ sale',52,20,P.co2);tag(c,'Alcol resta nella birra',262,270,P.eth);return}
 if(step===2){/* dentro la cellula */c.beginPath();c.ellipse(180,142,168,126,0,0,TAU);const g=c.createRadialGradient(140,90,20,180,142,170);g.addColorStop(0,'#5b4524');g.addColorStop(1,'#3d2c14');c.fillStyle=g;c.fill();c.strokeStyle='#e9c67c';c.lineWidth=7;c.stroke();circ(c,284,196,26,'#6d5530','#a9844a',2);txt(c,'nucleo',284,197,'#e0c48c',10);
  const u=q%12,A=ease(u/1.6),B=ease((u-2)/1.4),D=ease((u-4.4)/1.4),F=ease((u-7.2)/1.4),al=C(12-u);c.globalAlpha=al;
  if(B<1){c.globalAlpha=al*(1-B);const x=L(-10,96,A);for(let i=0;i<6;i++)circ(c,x+Math.cos(i*TAU/6)*17,142+Math.sin(i*TAU/6)*17,7.5,'#4a4542',P.amb2,2.4);poly(c,x,142,17,6,0,null,P.amb2,3)}
  if(B>0)for(const s of[-1,1]){c.globalAlpha=al*B;const y=142+s*L(6,48,B),x=L(96,168,B)+D*46;const n=D<.5?3:2;const cc=F>.5?P.eth:D>.5?'#a4e34f':P.amb2;for(let i=0;i<n;i++){if(i)line(c,x+(i-1)*17,y,x+i*17,y,cc,4);}for(let i=0;i<n;i++)circ(c,x+i*17,y,8.5,'#4a4542',cc,2.8);if(D>0){const xx=L(x-4,s<0?130:150,D),yy=L(y,s<0?-20:-26,ease((u-4.8)/4.5));if(yy>-15){co2(c,xx,yy,1)}}if(F>0){c.globalAlpha=al*F;circ(c,x+34,y,5,'#fff');txt(c,'H',x+34,y+.5,P.dark,8)}}
  c.globalAlpha=1;tag(c,u<2?'1 glucosio: 6 carboni':u<4.4?'Si spezza: 2 piruvati da 3 carboni':u<7.2?'Ognuno perde 1 carbonio: CO₂!':'Più idrogeno: 2 molecole di alcol',W/2,264,u<2?P.amb2:u<4.4?P.amb2:u<7.2?'#ffb1a4':P.eth);if(u>2&&u<4.4)tag(c,'+ energia (ATP)',176,66,'#ffe45c');return}
 if(step===3){const u=q%16,o=[['Glucosio','subito',1],['Maltosio','poi',2],['Maltotriosio','per ultimo',3],['Destrine','no, grazie',5]];const act=Math.min(3,Math.floor(u/4));const yy=130;yeast(c,66,yy,40,t,act===3?'sad':'ok',{mouth:act<3&&(u%4)>1.4&&(u%4)<2.7?1:0});o.forEach((r,i)=>{const ph=C((u-i*4)/2.4),y=48+i*54;let x=230;if(i<act||(i===act&&ph>=1&&i<3))return;if(i===act&&i<3){x=L(230,74,ease(ph))}const yv=i===act&&i<3?L(y,yy+8,ease(ph)):y;if(r[2]===1)hex(c,x,yv,9);else if(r[2]===2)malt2(c,x,yv,8);else if(r[2]===3)malt3(c,x,yv,7);else{for(let j=0;j<5;j++){if(j)line(c,x-40+(j-1)*16,yv,x-40+j*16,yv,'#7a4a18',4)}for(let j=0;j<5;j++)hex(c,x-40+j*16,yv,7.5,'#c98430');hex(c,x-8,yv-14,7.5,'#c98430')}if(!(i===act&&i<3&&ph>.1))txt(c,(i+1)+'. '+r[0],352,y+20,P.ink,12,'right')});if(act===3)tag(c,'Le destrine restano: danno corpo',150,262,P.amb);else tag(c,'Prima i bocconi più piccoli',150,262,P.yeast);return}
 const sp=C(.12+(v-6)/19,.1,1.5),es=C((v-15)/16),fu=C((v-24)/8);e.run(c,t,dt,sp,{ester:es,fusel:fu,mood:v<8?'sleep':'ok'});thermo(c,340,24,110,(v-4)/28,v>25?P.alfa:v>15?P.amb:P.o2)}};
/* 10 MATURAZIONE */
SC.matura=step=>{const ys=arr(5,i=>({x:45+i*68,y:R(120,210),w:R(0,2),m:0})),ac=step===1?arr(9,()=>part({y:R(50,230),k:1,st:1,l:0})):[],fl=arr(26,i=>({x:20+(i*53)%320,y:R(30,210),g:i%4}));let T0=null,w=0;
 return(c,t,dt,v)=>{if(T0===null)T0=t;const q=t-T0;
 if(step===2){const u=q%15,k=ease((u-1.5)/5),d=ease((u-5)/6);liquid(c,mix('#8a6a3a','#c97f1c',d),mix('#5e4522','#8a4f0e',d));fl.forEach((f,i)=>{const gx=[62,140,222,300][f.g]+((i*19)%46-23),gy=L(120+((i*31)%40-20),256-((i*7)%22),d);const x=L(f.x+Math.sin(t+i)*5,gx,k),y=L(f.y,gy,k);yeast(c,x,y,13,t+i,u>9?'sleep':'ok')});tag(c,u<4?'Lieviti sparsi: birra torbida':u<9?'Abbraccio di gruppo e giù':'Birra più limpida',W/2,22,P.yeast);return}
 liquid(c,'#8a5414','#42270c');const sp=step===1?C((v-1)/16,.06,1.25):.8;w+=dt*(step===1?.8:1);if(w>1.1&&ac.length<16){w=0;const y=pick(ys);ac.push({x:y.x,y:y.y,vx:R(-20,20),vy:R(-26,-6),k:0,st:0,l:0})}
 for(let i=ac.length-1;i>=0;i--){const a=ac[i];a.l+=dt;if(a.st<2)drift(a,dt,14,346,30,240);if(a.st===0){a.k+=dt*sp*.45;if(a.k>1)a.st=1}const cc=a.st===0?'#d8cfc4':a.st===1?P.dia:'#8d8a86';if(a.st===1){circ(c,a.x,a.y,15+Math.sin(t*5+i)*2,'rgba(255,228,92,.2)')}rr(c,a.x-9,a.y-7,18,14,4,cc,'rgba(40,25,0,.5)',1.5);if(a.st===2){a.y+=16*dt;a.f=(a.f||0)+dt;if(a.f>3)ac.splice(i,1)}}
 ys.forEach((y,i)=>{y.m=Math.max(0,y.m-dt*2);let mood='ok';if(step===1){if(v<7)mood='sleep';y.w-=dt*sp;if(y.w<0){const a=ac.filter(a=>a.st===1&&!ys.some(z=>z!==y&&z.f===a))[0];if(a){y.f=a;y.w=1.4}}if(y.f){const d=mv(y,y.f.x,y.f.y,52*sp,dt);if(d<30)y.m=1;if(d<10){y.f.st=2;y.f.y+=20;y.f=null}}}yeast(c,y.x,y.y,22,t+i,mood,{mouth:y.m})});
 if(step===0){rr(c,14,252,14,11,3,'#d8cfc4');txt(c,'Acetolattato (senza sapore)',36,258,P.ink,12,'left');rr(c,216,252,14,11,3,P.dia);txt(c,'Diacetile (burro)',238,258,P.dia,12,'left')}else{const n=ac.filter(a=>a.st===1).length;tag(c,v<7?'Dormono: il burro resta lì':n>4?'Sa ancora di popcorn':n>1?'Quasi pulita':'Pulita',W/2,268,v<7||n>4?P.dia:'#8fd694')}}};
/* 11 DRY HOPPING */
SC.dryhop=step=>{const N=[['Mircene','resina','#7fc05a'],['Linalolo','fiori','#c9b9ef'],['Geraniolo','rosa','#ff9ec4'],['Tioli','frutta tropicale','#ffb02e']],ps=[];let w=0;const ys=arr(3,i=>({x:70+i*110,y:160,m:0,w:i*.7})),ge=arr(9,()=>part({y:R(30,230),k:0})),fr=arr(24,i=>part({i})),ox=arr(18,()=>part({vx:R(-26,26),vy:R(-26,26)}));
 return(c,t,dt,v)=>{
 if(step===0){liquid(c,'#d08a24','#8a5210');for(let i=0;i<5;i++)cone(c,50+i*65,44+Math.sin(t*1.4+i)*6,.95);w+=dt;if(w>.16){w=0;const i=RI(0,4);ps.push({x:50+i*65+R(-10,10),y:66,vx:R(-16,16),vy:R(14,34),k:RI(0,3),l:0})}for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.l+=dt;drift(p,dt,14,346,10,215);c.globalAlpha=C(p.l*3)*C(8-p.l);p.k===3?circ(c,p.x,p.y,6,N[3][2]):p.k===0?star(c,p.x,p.y,8,'#d5f59a'):flower(c,p.x,p.y,8,N[p.k][2]);c.globalAlpha=1;if(p.l>8)ps.splice(i,1)}rr(c,0,232,W,58,0,'rgba(11,26,31,.8)');N.forEach((n,i)=>{const x=14+(i%2)*176,y=247+Math.floor(i/2)*24;circ(c,x+4,y,6,i?n[2]:'#d5f59a');txt(c,n[0]+': '+n[1],x+16,y+.5,P.ink,12,'left',600)});return}
 if(step===1){liquid(c,'#9a641a','#55320c');ge.forEach(g=>{drift(g,dt,16,344,24,236);g.k?flower(c,g.x,g.y,9,'#d8f04a'):flower(c,g.x,g.y,9,'#ff9ec4');if(g.k){g.k+=dt;if(g.k>9)g.k=0}});ys.forEach((y,i)=>{y.w-=dt;y.m=Math.max(0,y.m-dt*2);if(!y.f&&y.w<0)y.f=ge.find(g=>!g.k&&!ys.some(z=>z.f===g));if(y.f){const d=mv(y,y.f.x,y.f.y,48,dt);if(d<34)y.m=1;if(d<9){y.f.k=1;y.f.vx=R(-30,30);y.f.vy=R(-40,-10);y.f=null;y.w=1.2}}yeast(c,y.x,y.y,25,t+i,'ok',{mouth:y.m})});rr(c,0,250,W,40,0,'rgba(11,26,31,.75)');flower(c,40,270,8,'#ff9ec4');txt(c,'Geraniolo (rosa)',54,270,P.ink,12,'left');arrow(c,164,270,184,270,P.ink);flower(c,204,270,8,'#d8f04a');txt(c,'Citronellolo (agrumi)',218,270,P.ink,12,'left');return}
 const k=v/100;liquid(c,mix('#e09a2a','#6a3a18',k),mix('#a5650f','#3c1f0e',k));fr.forEach((f,i)=>{drift(f,dt);const alive=i/24>=k*.95;if(alive)flower(c,f.x,f.y,8,pick2(i));else{c.globalAlpha=.55;circ(c,f.x,f.y,5,'#6e5a48');c.globalAlpha=1}});ox.forEach((o,i)=>{if(i<k*18){drift(o,dt);o2(c,o.x,o.y,1)}})}};
/* 12 BOTTIGLIA */
SC.bottiglia=step=>{const e=eaters(3,{food:7,foods:[1],r:17}),gas=arr(40,()=>({x:R(-1,1),y:R(0,1),s:R(0,6)}));let T0=null;
 const path=(c,x,s=1)=>{c.beginPath();c.moveTo(x-15*s,26);c.lineTo(x-15*s,78);c.quadraticCurveTo(x-17*s,100,x-40*s,122);c.lineTo(x-42*s,268);c.quadraticCurveTo(x-42*s,280,x-30*s,280);c.lineTo(x+30*s,280);c.quadraticCurveTo(x+42*s,280,x+42*s,268);c.lineTo(x+40*s,122);c.quadraticCurveTo(x+17*s,100,x+15*s,78);c.lineTo(x+15*s,26);c.closePath()};
 return(c,t,dt,v)=>{if(T0===null)T0=t;const q=t-T0;if(step===0){liquid(c,'#8a5414','#42270c');e.run(c,t,dt,.55);tag(c,'Poco zucchero, pochi lieviti svegli: basta così',W/2,270,P.amb2);return}
 c.fillStyle='#12262c';c.fillRect(0,0,W,H);const vol=step===1?L(.86,2.4,ease((q%12)/8)):.86+v/3.8,dan=step===2?C((vol-3)/1.2):0,sh=dan*2.4,x=(step===1?180:112)+R(-sh,sh);
 path(c,x);c.fillStyle='#5a2d0c';c.fill();c.save();path(c,x);c.clip();c.fillStyle='#8a4a10';c.fillRect(0,62,W,H);const n=Math.round(C(vol/4.4)*40);gas.slice(0,n).forEach(g=>{const yy=72+g.y*200+Math.sin(t+g.s)*4,ww=yy<110?11:34;circ(c,x+g.x*ww+Math.sin(t*1.3+g.s)*2,yy,3.2,'#ffe9c4')});const gn=Math.round(C(vol/4)*9);for(let i=0;i<gn;i++)circ(c,x-9+((i*7+t*22)%19),32+(i*11+t*9)%26,2.4,'#fff');for(let i=0;i<5;i++)circ(c,x-26+i*13,273,5,'#e9c67c');c.restore();path(c,x);c.strokeStyle=dan>.35?P.alfa:'rgba(255,220,170,.6)';c.lineWidth=3;c.stroke();rr(c,x-18,14,36,13,3,'#f2a93b','#7a4a10',2);
 if(dan>.6)for(const s of[-1,1]){line(c,x+s*52,150,x+s*62,146,P.alfa,3);line(c,x+s*52,180,x+s*64,180,P.alfa,3);line(c,x+s*52,210,x+s*62,214,P.alfa,3)}
 if(step===1){tag(c,'CO₂ '+vol.toFixed(1).replace('.',',')+' volumi',290,60,P.co2);arrow(c,180,56,180,100,'#fff',2.5);tag(c,'Il gas non esce: si scioglie',W/2,268,P.amb2);return}
 const cx=262,cy=130;circ(c,cx,cy,62,'#0b1a1f','#9ab0b6',4);const a0=Math.PI*.8,a1=Math.PI*2.2,zones=[[0,.314,P.o2],[.314,.629,'#8fd694'],[.629,.743,P.amb],[.743,1,P.alfa]];zones.forEach(z=>{c.beginPath();c.arc(cx,cy,50,L(a0,a1,z[0]),L(a0,a1,z[1]));c.strokeStyle=z[2];c.lineWidth=8;c.lineCap='butt';c.stroke()});const an=L(a0,a1,C((vol-.6)/3.5));line(c,cx,cy,cx+Math.cos(an)*38,cy+Math.sin(an)*38,'#fff',4);circ(c,cx,cy,7,'#fff');txt(c,vol.toFixed(1).replace('.',','),cx,cy+32,P.ink,18);txt(c,'volumi',cx,cy+48,P.mut,11)}};
/* 13 SCHIUMA */
SC.schiuma=step=>{const bs=[],foam=arr(70,i=>({x:R(24,336),y:R(18,150),r:R(7,17)})),mk=()=>arr(20,i=>({x:40+(i%5)*70+R(-10,10)+(Math.floor(i/5)%2)*24,y:50+Math.floor(i/5)*58,r:R(12,34)}));let bb=mk(),T0=null,w=0;
 return(c,t,dt,v)=>{if(T0===null)T0=t;const q=t-T0;
 if(step===0){liquid(c,'#c98020','#8a4f0e');c.beginPath();c.moveTo(0,H);c.lineTo(0,246);for(let x=0;x<=W;x+=6)c.lineTo(x,246+(Math.abs(x-100)<16?(16-Math.abs(x-100))*1.6:0)+(Math.abs(x-250)<12?(12-Math.abs(x-250))*1.8:0));c.lineTo(W,H);c.closePath();c.fillStyle='rgba(200,225,240,.35)';c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.stroke();[[100,2.4],[250,3.1]].forEach(([x,p],i)=>{const k=(t%p)/p;circ(c,x,258-k*20,3+k*14,'rgba(255,255,255,.25)','#fff',2);if(k+dt/p>=1)bs.push({x,y:236,r:17})});for(let i=0;i<9;i++){const a=i*.7+t*.5,x=100+Math.cos(a)*L(90,24,(t*.4+i*.11)%1),y=230-Math.abs(Math.sin(a))*L(70,10,(t*.4+i*.11)%1);co2(c,x,y,.6)}for(let i=bs.length-1;i>=0;i--){const b=bs[i];b.y-=58*dt;b.r+=3*dt;b.x+=Math.sin(b.y*.06)*14*dt;circ(c,b.x,b.y,b.r,'rgba(255,255,255,.2)','#fff',2);circ(c,b.x-b.r*.35,b.y-b.r*.35,b.r*.18,'#fff');if(b.y<-30)bs.splice(i,1)}tag(c,'Graffietto nel vetro: la CO₂ ci si raduna',W/2,275,P.ink);return}
 if(step===1){liquid(c,'#c98020','#8a4f0e');const x=180,y=132,r=84+Math.sin(t*1.4)*2,k=C(q/5);circ(c,x,y,r,'rgba(255,250,235,.22)','rgba(255,255,255,.65)',3);co2(c,x-24,y-10+Math.sin(t)*5);co2(c,x+26,y+16+Math.cos(t)*5);co2(c,x+4,y+44);for(let i=0;i<14;i++){const a=i*TAU/14+t*.05,d=r+L(60,3,ease(k*1.5-i*.03)),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;c.save();c.translate(px,py);c.rotate(a+Math.PI/2);if(i%2){rr(c,-15,-7,30,14,7,'#6db7ff','#1f4a73',2)}else{c.beginPath();for(let j=0;j<6;j++)c.lineTo((j-2.5)*5,j%2?6:-6);c.strokeStyle=P.prot;c.lineWidth=6;c.lineJoin='round';c.lineCap='round';c.stroke()}c.restore();const a2=a+TAU/28,d2=r+L(90,2,ease(k*1.4-.3-i*.03));poly(c,x+Math.cos(a2)*d2,y+Math.sin(a2)*d2,7,5,a2,'#ffb02e','#6a3a00',1.5)}rr(c,0,250,W,40,0,'rgba(11,26,31,.78)');rr(c,12,264,18,11,5,'#6db7ff');txt(c,'Proteina Z',36,270,P.ink,12,'left');circ(c,118,270,6,P.prot);txt(c,'LTP1',130,270,P.ink,12,'left');poly(c,188,270,7,5,0,'#ffb02e');txt(c,'Iso-alfa-acidi (colla)',200,270,P.ink,12,'left');return}
 if(step===2){c.fillStyle='#d9b178';c.fillRect(0,0,W,H);bb.forEach((b,i)=>{b.r+=(b.r-22)*dt*.16;b.r=Math.min(b.r,52)});bb=bb.filter(b=>b.r>2.5);if(q>1&&(bb.length<8||bb.every(b=>b.r>50))){w+=dt;if(w>2){bb=mk();w=0}}bb.forEach(b=>{circ(c,b.x,b.y,b.r,'#fff8ea','#c99a55',2.5);circ(c,b.x-b.r*.3,b.y-b.r*.35,b.r*.16,'#fff');if(b.r<20){let n=bb.filter(z=>z.r>b.r+6).sort((p,z)=>Math.hypot(p.x-b.x,p.y-b.y)-Math.hypot(z.x-b.x,z.y-b.y))[0];if(n){const a=Math.atan2(n.y-b.y,n.x-b.x);arrow(c,b.x+Math.cos(a)*b.r*.4,b.y+Math.sin(a)*b.r*.4,b.x+Math.cos(a)*(b.r+13),b.y+Math.sin(a)*(b.r+13),P.alfa,2.2)}}});tag(c,'Le bolle piccole si svuotano nelle grandi',W/2,274,P.amb2);return}
 const k=v/100,h=L(118,7,ease(k));liquid(c,'#e39a2b','#a8620f');for(let i=0;i<20;i++){const z=(t*.22+i/20)%1;circ(c,18+(i*57)%326,H-z*(H-h-30),2.8,'rgba(255,255,255,.65)')}c.fillStyle='#f3e2c4';c.fillRect(0,20,W,h+8);foam.forEach((f,i)=>{const y=28+(f.y-18)/132*h;const r=f.r*L(1,k<.9?1.25:.6,k);if(i/70<k*.6)return;circ(c,f.x,y,r,'#fff8ea','#dcc196',1.5)});c.fillStyle='#12262c';c.fillRect(0,0,W,20);const n=Math.round(k*12);for(let i=0;i<n;i++){const x=16+(i*73)%330,y=30+((i*37)%50)+Math.sin(t+i)*3;c.beginPath();c.ellipse(x,y,13,6,0,0,TAU);c.fillStyle='rgba(180,205,90,.85)';c.fill()}tag(c,k<.1?'Bicchiere pulito: cappello alto':k<.55?'Un velo di grasso: la schiuma cede':'Bicchiere unto: addio schiuma',W/2,272,k<.1?'#8fd694':k<.55?P.amb2:P.alfa)}};

/* copertina: la pinta che si riempie leggendo */
SC.pinta=()=>{const dk=matchMedia('(prefers-color-scheme:dark)');const ys=arr(3,i=>({x:140+i*40,y:200,p:i*2})),bu=arr(20,()=>({k:R(0,1),x:R(-1,1),r:R(1.5,4)}));let lv=0;return(c,t,dt,v)=>{c.clearRect(0,0,W,H);lv=L(lv,v,Math.min(1,dt*2.2));const top=16,bot=272,x0=180,wt=88,wb=66,ly=L(236,56,lv),wa=y=>L(wt,wb,(y-top)/(bot-top));const glass=()=>{c.beginPath();c.moveTo(x0-wt,top);c.lineTo(x0-wb,bot-8);c.quadraticCurveTo(x0-wb,bot,x0-wb+9,bot);c.lineTo(x0+wb-9,bot);c.quadraticCurveTo(x0+wb,bot,x0+wb,bot-8);c.lineTo(x0+wt,top)};
 c.save();glass();c.closePath();c.clip();c.fillStyle=dk.matches?'#0b1a1f':'#e6eeee';c.fillRect(0,0,W,H);const g=c.createLinearGradient(x0-wt,0,x0+wt,0);g.addColorStop(0,'#c07714');g.addColorStop(.45,'#ffb93c');g.addColorStop(1,'#b86a0c');c.fillStyle=g;c.fillRect(0,ly,W,H);bu.forEach(b=>{b.k+=dt*.16;if(b.k>1){b.k=0;b.x=R(-1,1)}const y=L(bot,ly,b.k);circ(c,x0+b.x*(wa(y)-10)+Math.sin(t*2+b.r)*2,y,b.r,'rgba(255,255,255,.6)')});
 const fh=L(14,34,lv);c.fillStyle='#fff6e6';c.fillRect(0,ly-fh,W,fh+2);for(let i=0;i<9;i++)circ(c,x0-88+i*22,ly-fh+Math.sin(t*1.2+i)*1.5,13,'#fff6e6');for(let i=0;i<9;i++)circ(c,x0-80+i*20,ly+1,5+(i%3),'#fff6e6');
 const room=bot-ly;ys.forEach((y,i)=>{const r=Math.min(18,room*.32),yy=L(ly+r+12,bot-r-8,(Math.sin(t*.7+y.p)+1)/2),xx=x0+Math.sin(t*.5+y.p*1.7)*(wa(yy)-r-12);yeast(c,xx,yy,r,t+i,'ok',{mouth:Math.sin(t*1.7+i*2)>.85?.7:0})});
 c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x0-62,top,12,H);c.restore();glass();c.strokeStyle=dk.matches?'#9ab0b6':'#3f565d';c.lineWidth=4;c.lineJoin='round';c.stroke()}};

/* ritratti dei personaggi (72x72) */
const PT={
 glucosio:(c,t)=>{hex(c,36,36,20);eyes(c,36,33,7,4.5,'ok',t)},
 maltosio:(c)=>{malt2(c,36,36,15)},
 amido:(c)=>{const f=new Fr(36,36,-.3,Array(6).fill(1),'s');f.ph=0;f.draw(c)},
 alfa:(c,t)=>enzyme(c,36,36,24,P.alfa,0,.5+.4*Math.sin(t*6)),beta:(c,t)=>enzyme(c,36,36,24,P.beta,0,.5+.4*Math.sin(t*7+1)),proteasi:(c,t)=>enzyme(c,36,36,24,P.prot,0,.5+.4*Math.sin(t*6+2)),
 proteina:(c)=>{const f=new Fr(36,36,.3,AA,'p');f.ph=1;f.draw(c)},
 lievito:(c,t)=>yeast(c,36,37,25,t),
 alcol:(c)=>eth(c,33,36,2.4),co2:(c)=>co2(c,36,36,2.4),o2:(c)=>o2(c,36,36,2.6),
 luppolo:(c)=>cone(c,35,40,1.05),
 alfaacido:(c,t)=>{poly(c,36,36,22,6,Math.PI/6,'rgba(143,208,106,.25)',P.hop,5);eyes(c,36,35,7,4,'ok',t)},iso:(c,t)=>{poly(c,36,37,22,5,-Math.PI/2,'rgba(255,176,46,.25)','#ffb02e',5);eyes(c,36,36,7,4,'ok',t)},
 tannino:(c)=>poly(c,36,40,22,3,-Math.PI/2,P.tan,'#ffb8a0',3),diacetile:(c,t)=>{rr(c,14,20,44,32,8,P.dia,'#8a7410',2.5);eyes(c,36,34,8,4.5,'ok',t)},
 estere:(c)=>star(c,36,37,25,'#ffd84d'),dms:(c)=>poly(c,36,36,22,4,0,'#ffe45c','#8a7410',3),
 grano:(c)=>{grain(c,36,36,2,-.5)},acqua:(c)=>{c.beginPath();c.moveTo(36,10);c.bezierCurveTo(60,40,54,62,36,62);c.bezierCurveTo(18,62,12,40,36,10);c.fillStyle=P.o2;c.fill();circ(c,29,46,5,'#fff')},
 mulino:(c,t)=>{for(const s of[-1,1]){circ(c,36+s*17,36,15,'#a9a5a0','#4d4a47',3);for(let i=0;i<8;i++){const a=-s*t+i*TAU/8;line(c,36+s*17+Math.cos(a)*9,36+Math.sin(a)*9,36+s*17+Math.cos(a)*13,36+Math.sin(a)*13,'#55524f',2.5)}}},
 filtro:(c)=>{c.beginPath();c.moveTo(10,14);c.lineTo(62,14);c.lineTo(42,42);c.lineTo(42,60);c.lineTo(30,60);c.lineTo(30,42);c.closePath();c.fillStyle='#c9c5c0';c.fill();grain(c,28,24,.7,.4);grain(c,45,24,.7,-.4)},
 freddo:(c)=>{thermo(c,36,8,42,.3,P.o2)},bottiglia:(c)=>{rr(c,28,8,16,26,4,'#a8620f');rr(c,20,26,32,40,8,'#a8620f','#ffcf7a',2);rr(c,27,5,18,7,2,P.amb)},
 schiuma:(c)=>{[[22,42,13],[42,44,15],[34,24,12],[53,27,9]].forEach(b=>circ(c,...b,'#fff8ea','#dcc196',2))},geraniolo:(c)=>flower(c,36,36,22,'#ff9ec4'),citronellolo:(c)=>flower(c,36,36,22,'#d8f04a'),
 oli:(c)=>{star(c,22,24,13,'#d5f59a');flower(c,50,24,12,'#c9b9ef');flower(c,24,51,12,'#ff9ec4');circ(c,50,50,10,'#ffb02e')},
 gibberellina:(c)=>star(c,36,37,25,'#a4e34f'),germe:(c,t)=>{c.beginPath();c.ellipse(36,36,17,26,0,0,TAU);c.fillStyle='#cfe08c';c.fill();c.strokeStyle='#7d9044';c.lineWidth=2.5;c.stroke();eyes(c,36,31,6,4,'ok',t)},
 enzimi:(c,t)=>{enzyme(c,23,25,14,P.alfa,0,.6);enzyme(c,50,29,14,P.beta,0,.4);enzyme(c,34,52,14,P.prot,0,.5)},
 melanoidina:(c)=>poly(c,36,36,22,7,.2,'#5a2a10','#ffb066',3),
 buccia:(c)=>{for(const[x,y,r]of[[26,24,.4],[46,34,-.5],[28,48,.1]]){c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.ellipse(0,0,17,7,0,0,Math.PI);c.fillStyle='#dcae60';c.fill();c.strokeStyle='#7a5320';c.lineWidth=1.5;c.stroke();c.restore()}},
 amidolibero:(c)=>[[26,24,9],[47,28,7],[32,44,8],[50,49,9],[20,52,5]].forEach(b=>circ(c,...b,'#fff3d6')),
 calcio:(c)=>{circ(c,36,36,24,'#8fd694','rgba(0,0,0,.35)',2);txt(c,'Ca²⁺',36,37,'#1a1108',16)},solfato:(c)=>{circ(c,36,36,24,'#ffe45c','rgba(0,0,0,.35)',2);txt(c,'SO₄²⁻',36,37,'#1a1108',14)},cloruro:(c)=>{circ(c,36,36,24,'#6db7ff','rgba(0,0,0,.35)',2);txt(c,'Cl⁻',36,37,'#1a1108',16)},bicarbonato:(c)=>{circ(c,36,36,24,'#ff9d8a','rgba(0,0,0,.35)',2);txt(c,'HCO₃⁻',36,37,'#1a1108',13)},
 peptidasi:(c,t)=>enzyme(c,36,36,24,'#ff8fd0',0,.6),aminoacido:(c)=>{[[24,26,0],[46,24,1],[34,45,3],[53,47,4]].forEach(b=>circ(c,b[0],b[1],8.5,AA[b[2]],'rgba(20,10,0,.4)',1.5))},
 destrina:(c)=>{line(c,16,42,56,42,'#7a4a18',4);for(const x of[16,29,42,55])hex(c,x,42,8,'#c98430');line(c,42,42,42,27,'#7a4a18',4);hex(c,42,27,8,'#c98430')},
 enzimako:(c)=>enzyme(c,36,36,20,P.beta,0,0,'dead'),
 batterio:(c,t)=>{for(let j=-1;j<2;j++)line(c,18,36+j*6,6,36+j*10,'#7bd36c',2.5);rr(c,16,23,46,26,13,'#7bd36c','#2f6a28',3);eyes(c,46,33,7,4.5,'ok',t)},
 fuselo:(c)=>poly(c,36,41,24,3,-Math.PI/2,'#e0563f'),
 acetolattato:(c)=>rr(c,14,20,44,32,8,'#d8cfc4','rgba(40,25,0,.5)',2.5),
 proteinaz:(c)=>rr(c,10,24,52,24,12,'#6db7ff','#1f4a73',3),ltp:(c)=>{c.beginPath();for(let j=0;j<6;j++)c.lineTo(14+j*9,j%2?46:26);c.strokeStyle=P.prot;c.lineWidth=9;c.lineJoin='round';c.lineCap='round';c.stroke()},
 grasso:(c)=>{for(const[x,y]of[[26,24],[46,37],[28,51]]){c.beginPath();c.ellipse(x,y,17,8,0,0,TAU);c.fillStyle='#b4cd5a';c.fill()}}};
/* dispensa: malti, luppoli, lieviti e il resto */
const semi=(a,b)=>c=>{grain(c,24,24,1.15,-.5,a);grain(c,48,32,1.15,.5,b||a);grain(c,30,50,1.15,-.1,a)};
const lievitino=(col,fn)=>(c,t)=>{yeast(c,36,40,22,t,'ok',{col});fn&&fn(c)};
Object.assign(PT,{m_pils:semi('#f3dc96'),m_pale:semi('#e3b05c'),m_frum:semi('#f0cf8a','#d9a24e'),m_monaco:semi('#c07a35'),m_crystal:semi('#a04a1c','#c4682a'),m_tostato:semi('#7d5240','#8f6049'),
 fiocchi:c=>{for(const[x,y,a]of[[24,24,.4],[48,30,-.5],[28,48,-.2],[51,52,.6]]){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.ellipse(0,0,12,8.5,0,0,TAU);c.fillStyle='#f1e2bd';c.fill();c.strokeStyle='#a98a4e';c.lineWidth=1.5;c.stroke();line(c,-7,0,7,0,'#c9ab6c',1.5);c.restore()}},
 zucchero:c=>{for(const[x,y]of[[24,46],[48,46],[36,24]])rr(c,x-11,y-10,22,20,4,'#fff','#b9c7ca',2)},
 metabi:c=>{rr(c,20,22,32,40,6,'#dfeaf2','#6d8790',2.5);rr(c,18,12,36,12,4,P.o2);rr(c,24,36,24,16,3,'#fff');line(c,29,44,43,44,'#6d8790',2.5)},
 citra:c=>{circ(c,36,37,23,'#d8f04a','#7d9a1c',3);circ(c,36,37,17,'#f3fbb8');for(let i=0;i<4;i++){const a=i*Math.PI/4;line(c,36-Math.cos(a)*17,37-Math.sin(a)*17,36+Math.cos(a)*17,37+Math.sin(a)*17,'#b8d02c',2)}},
 mosaic:c=>{for(const[x,y]of[[26,44],[46,44],[36,27]]){circ(c,x,y,12,'#6478d6','#2b3577',2.5);star(c,x,y-2,5,'#2b3577')}},
 lie_ing:lievitino('#d9a05a',c=>{rr(c,25,6,22,16,2,'#1b2a30','#5fc0d1',1.5);line(c,18,22,54,22,'#1b2a30',5)}),
 lie_wei:lievitino('#f0cf6a',c=>{c.beginPath();c.moveTo(20,23);c.lineTo(36,5);c.lineTo(52,23);c.closePath();c.fillStyle='#47742c';c.fill();line(c,17,23,55,23,'#5d8a3c',5);line(c,45,17,53,6,'#fff',3)}),
 lie_sai:lievitino('#eab07a',c=>{c.beginPath();c.ellipse(36,22,25,5,0,0,TAU);c.fillStyle='#e8cf8a';c.fill();c.beginPath();c.arc(36,20,13,Math.PI,0);c.fillStyle='#e8cf8a';c.fill();line(c,24,19,48,19,'#c0453a',3)})});
window.SCENE={SC,PT,W,H};
})();
