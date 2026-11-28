const LOCK_TIMESTAMP = Date.parse("2026-11-30T00:00:00+03:30");
let unlocked = false;
const texts=["مامان یعنی خونه، دختر یعنی نور خونه","این صفحه برای تبریک به شما ساخته شده است","شما قشنگ‌ترین دلیل لبخند هم هستید","دوشنبه، روز شما را جشن می‌گیریم"];
let ti=0,ci=0,del=false;
function typeLoop(){
const el=document.getElementById("typewriter");
if(el===null){return;}
const full=texts[ti];
el.textContent=full.slice(0,ci);
if(del===false){
ci=ci+1;
if(ci>full.length){
del=true;
setTimeout(typeLoop,1500);
return;
}
}
else{
ci=ci-1;
if(ci===0){
del=false;
ti=(ti+1)%texts.length;
}
}
setTimeout(typeLoop,del?32:72);
}
document.getElementById("themeBtn").onclick=function(){
document.body.classList.toggle("dark");
if(document.body.classList.contains("dark")===true){
this.textContent="حالت روز";
}
else{
this.textContent="حالت شب";
}
};
const lockScreen=document.getElementById("lockScreen");
for(let i=0;i<55;i++){
const st=document.createElement("div");
st.className="lstar";
st.style.top=Math.random()*100+"%";
st.style.right=Math.random()*100+"%";
st.style.animationDelay=(Math.random()*3)+"s";
st.style.width=(2+Math.random()*4)+"px";
st.style.height=st.style.width;
lockScreen.appendChild(st);
}
const petalBox=document.getElementById("petals");
const petalEmojis=["🌸","🌷","💖","🌹","✨","💐","👩‍👧"];
setInterval(function(){
if(petalBox.childElementCount>24){return;}
const s=document.createElement("div");
s.className="petal";
s.textContent=petalEmojis[Math.floor(Math.random()*petalEmojis.length)];
s.style.right=Math.random()*94+"vw";
s.style.fontSize=(14+Math.random()*20)+"px";
s.style.animationDuration=(4+Math.random()*5)+"s";
petalBox.appendChild(s);
setTimeout(function(){s.remove();},9000);
},650);
const canvas=document.getElementById("confetti");
const ctx=canvas.getContext("2d");
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;}
resize();
addEventListener("resize",resize);
let parts=[];
let animating=false;
function boomConfetti(){
const colors=["#ff4d8d","#9d4edd","#4cc9f0","#ffb703","#ff8fab","#ffffff"];
for(let i=0;i<140;i++){
parts.push({x:innerWidth/2+(Math.random()-.5)*300,y:innerHeight/3,vx:(Math.random()-.5)*12,vy:Math.random()*-9-2,g:.35,s:5+Math.random()*7,c:colors[Math.floor(Math.random()*colors.length)],r:Math.random()*Math.PI,vr:(Math.random()-.5)*.3,life:120});
}
if(animating===false){animate();}
}
function animate(){
animating=true;
ctx.clearRect(0,0,canvas.width,canvas.height);
parts=parts.filter(function(p){return p.life>0;});
parts.forEach(function(p){
p.x+=p.vx;
p.y+=p.vy;
p.vy+=p.g;
p.r+=p.vr;
p.life--;
ctx.save();
ctx.translate(p.x,p.y);
ctx.rotate(p.r);
ctx.fillStyle=p.c;
ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*0.6);
ctx.restore();
});
if(parts.length>0){requestAnimationFrame(animate);}
else{animating=false;ctx.clearRect(0,0,canvas.width,canvas.height);}
}
const counters=document.querySelectorAll(".counter");
const obs=new IntersectionObserver(function(e){
e.forEach(function(x){
if(x.isIntersecting){
const el=x.target;
const t=+el.dataset.target;
let c=0;
const step=t/60;
const iv=setInterval(function(){
c+=step;
if(c>=t){c=t;clearInterval(iv);}
el.textContent=Math.floor(c);
},25);
obs.unobserve(el);
}
});
});
counters.forEach(function(c){obs.observe(c);});
function toggleLetter(id){document.getElementById(id).classList.toggle("open");boomConfetti();}
function updateNums(total){
const dd=Math.floor(total/86400);
const hh=Math.floor((total%86400)/3600);
const mm=Math.floor((total%3600)/60);
const ss=total%60;
const lockD=document.getElementById("lockD");
if(lockD===null){return;}
lockD.textContent=dd;
document.getElementById("lockH").textContent=hh;
document.getElementById("lockM").textContent=mm;
document.getElementById("lockS").textContent=ss;
document.getElementById("cdD").textContent=dd;
document.getElementById("cdH").textContent=hh;
document.getElementById("cdM").textContent=mm;
document.getElementById("cdS").textContent=ss;
}
function checkLock(){
const now=Date.now();
if(now>=LOCK_TIMESTAMP){
if(unlocked===false){
unlocked=true;
document.body.classList.remove("locked");
document.getElementById("lockScreen").style.display="none";
document.getElementById("mainContent").style.display="block";
document.title="تبریک به مادرها و دخترهای عزیز";
typeLoop();
setTimeout(boomConfetti,500);
}
updateNums(0);
return;
}
let s=Math.floor((LOCK_TIMESTAMP-now)/1000);
if(s<0){s=0;}
updateNums(s);
}
setInterval(checkLock,1000);
checkLock();
const quizData=[
{q:"عصر جمعه ایده‌آل شما چیست",opts:["فیلم دیدن با هم با پاپ‌کورن","رفتن به کافه و حرف زدن","خرید و گردش در بازار"],pts:[3,2,1]},
{q:"اگر یک روز آزاد داشتید کجا می‌روید",opts:["سفر به شمال با هم","پارک و عکاسی دو نفره","خانه و آشپزی با هم"],pts:[3,2,1]},
{q:"بهترین هدیه برای مادرها چیست",opts:["یک نامه دست‌نویس پر از عشق","یک قاب عکس خانوادگی","یک شاخه گل و یک بغل محکم"],pts:[3,2,1]},
{q:"بهترین هدیه برای دخترها چیست",opts:["یک جمله که به او افتخار کنیم","یک کتاب خوب و یک شکلات","یک روز شاد با دوستان"],pts:[3,2,1]},
{q:"حال‌وهوای شما بیشتر شبیه چیست",opts:["پر از محبت و حمایت","پر از شوخی و خنده","پر از حرف‌های قشنگ"],pts:[3,2,1]}
];
let quizIndex=0;
let quizScore=0;
function renderQuiz(){
const box=document.getElementById("quizBox");
box.innerHTML="";
if(quizIndex>=quizData.length){
let msg="";
if(quizScore>=13){msg="شما مثل یک خانواده واقعی هستید، قدر این صمیمیت را بدانید";}
else if(quizScore>=9){msg="شما پر از انرژی خوب هستید، فقط کمی دورهمی بیشتر لازم دارید";}
else{msg="عشق شما عمیق است، فقط باید بیشتر با هم حرف بزنید";}
const d=document.createElement("div");
d.className="quiz-result";
const t1=document.createElement("div");
t1.textContent="امتیاز شما: "+quizScore+" از 15";
const t2=document.createElement("div");
t2.textContent=msg;
const b=document.createElement("button");
b.className="pill-btn big glow";
b.style.marginTop="14px";
b.textContent="دوباره بازی کن";
b.onclick=function(){quizIndex=0;quizScore=0;renderQuiz();};
d.appendChild(t1);
d.appendChild(t2);
d.appendChild(b);
box.appendChild(d);
boomConfetti();
return;
}
const item=quizData[quizIndex];
const q=document.createElement("div");
q.className="quiz-q";
q.textContent=(quizIndex+1)+" از 5: "+item.q;
box.appendChild(q);
for(let i=0;i<item.opts.length;i++){
const btn=document.createElement("button");
btn.className="opt-btn";
btn.textContent=item.opts[i];
(function(p){
btn.onclick=function(){quizScore=quizScore+p;quizIndex=quizIndex+1;renderQuiz();};
})(item.pts[i]);
box.appendChild(btn);
}
const pr=document.createElement("div");
pr.className="quiz-progress";
pr.textContent="سوال "+(quizIndex+1)+" از "+quizData.length;
box.appendChild(pr);
}
renderQuiz();
let tarifMode="mom";
const momLines=["مادرهای عزیز، روز زن و روز مادر بر شما مبارک، شما تکیه‌گاه ما هستید","مادر یعنی آرامش، ممنون که هستید، روزتان مبارک","به مادرهای عزیز، شما قوی‌ترین و مهربان‌ترین هستید","دعای شما چراغ راه ماست، روزتان مبارک","مادرهای عزیز، خنده شما حال همه را خوب می‌کند","تقدیم به مادرها، شما قلب تپنده عشق هستید"];
const daughterLines=["دخترهای عزیز، این تبریک برای شماست، بدرخشید","دختر یعنی امید و آینده، دوستتان داریم","به دخترهای عزیز، شما ستاره‌های این جمع هستید","دختر عزیز، خنده‌ات حال همه را خوب می‌کند","به دخترهای پر انرژی، همیشه بدرخشید","تقدیم به دخترها، آینده از آن شماست"];
function setTarifMode(m){
tarifMode=m;
document.getElementById("btnMom").classList.toggle("active",m==="mom");
document.getElementById("btnDaughter").classList.toggle("active",m==="daughter");
newTarif();
}
function newTarif(){
let arr=momLines;
if(tarifMode==="daughter"){arr=daughterLines;}
const q=arr[Math.floor(Math.random()*arr.length)];
const card=document.getElementById("quoteCard");
card.style.transform="scale(.92)";
card.style.opacity="0";
setTimeout(function(){card.textContent=q;card.style.transform="scale(1)";card.style.opacity="1";},240);
}
function copyTarif(){
const t=document.getElementById("quoteCard").textContent;
if(t===""){return;}
navigator.clipboard.writeText(t).then(function(){alert("کپی شد، بفرست برای عزیزت");});
}
newTarif();
function updateCard(){
const m=document.getElementById("inputMom").value.trim();
const d=document.getElementById("inputDaughter").value.trim();
if(m===""){document.getElementById("cardMom").textContent="مادرها و دخترهای عزیز";}
else{document.getElementById("cardMom").textContent=m;}
if(d===""){document.getElementById("cardDaughter").textContent="از طرف با عشق";}
else{document.getElementById("cardDaughter").textContent=d;}
}
function setCardTheme(n){
const p=document.getElementById("cardPreview");
p.className="card-preview "+n;
}
function copyCard(){
const m=document.getElementById("cardMom").textContent;
const d=document.getElementById("cardDaughter").textContent;
const t=document.getElementById("cardText").textContent;
const full="کارت تبریک: "+m+"، "+t+"، "+d;
navigator.clipboard.writeText(full).then(function(){alert("متن کارت کپی شد");});
}
const DB_KEY="mom-daughter-wall-v4";
let wallData=[];
try{
const saved=localStorage.getItem(DB_KEY);
if(saved===null){wallData=[];}
else{
const parsed=JSON.parse(saved);
if(Array.isArray(parsed)===true){wallData=parsed;}
else{wallData=[];}
}
}catch(err){wallData=[];}
function saveWall(){
try{localStorage.setItem(DB_KEY,JSON.stringify(wallData));}catch(err2){}
}
function renderWall(){
const list=document.getElementById("wallList");
const count=document.getElementById("wallCount");
list.innerHTML="";
if(wallData.length===0){
count.textContent="دیوار هنوز خالی است، اولین تبریک را تو بنویس";
const d=document.createElement("div");
d.className="wall-empty";
d.textContent="هنوز پیامی ثبت نشده است";
list.appendChild(d);
return;
}
count.textContent="تا حالا "+wallData.length+" تبریک قشنگ ثبت شده است";
const rev=wallData.slice().reverse();
for(let i=0;i<rev.length;i++){
const m=rev[i];
const idx=wallData.length-1-i;
const d=document.createElement("div");
d.className="wall-item "+m.role;
const name=document.createElement("b");
let roleLabel="تبریک به مادرها";
if(m.role==="daughter"){roleLabel="تبریک به دخترها";}
name.textContent=m.n+"، "+roleLabel;
const txt=document.createElement("div");
txt.textContent=m.t;
const date=document.createElement("small");
date.textContent=m.date;
const delBtn=document.createElement("button");
delBtn.textContent="حذف";
(function(id){
delBtn.onclick=function(){wallData.splice(id,1);saveWall();renderWall();};
})(idx);
d.appendChild(name);
d.appendChild(txt);
d.appendChild(date);
d.appendChild(delBtn);
list.appendChild(d);
}
}
function addWall(){
const nEl=document.getElementById("wallName");
const tEl=document.getElementById("wallText");
const rEl=document.getElementById("wallRole");
const n=nEl.value.trim();
let nn="ناشناس";
if(n===""){nn="ناشناس";}
else{nn=n;}
const t=tEl.value.trim();
if(t===""){alert("اول یک جمله قشنگ بنویس");return;}
const now=new Date();
const dateStr=now.toLocaleDateString("fa-IR")+" ساعت "+now.toLocaleTimeString("fa-IR",{hour:"2-digit",minute:"2-digit"});
wallData.push({n:nn,t:t,role:rEl.value,date:dateStr});
saveWall();
nEl.value="";
tEl.value="";
renderWall();
boomConfetti();
}
function clearWall(){
if(wallData.length===0){alert("دیوار همین حالا هم خالی است");return;}
wallData=[];
saveWall();
renderWall();
}
renderWall();
document.addEventListener("mousemove",function(e){
if(Math.random()>.93){
const h=document.createElement("div");
h.textContent="💖";
h.style.position="fixed";
h.style.left=e.clientX+"px";
h.style.top=e.clientY+"px";
h.style.pointerEvents="none";
h.style.zIndex="999";
h.style.transition="1s";
document.body.appendChild(h);
setTimeout(function(){h.style.transform="translateY(-50px) scale(0)";h.style.opacity="0";},50);
setTimeout(function(){h.remove();},1000);
}
});
