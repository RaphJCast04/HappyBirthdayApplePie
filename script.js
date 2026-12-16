// ✏️ EDIT YOUR LETTERS HERE (one per day, Monday → Sunday). Replace "Her Name" and "Your Name" too!
const HER="Her Name", ME="Your Name";

// 🔒 SECRET CODES: one for each day, Monday to Sunday. Change them to whatever you like
// (numbers or words) and only tell her each code when you want that day opened.
const CODES=["0001","0002","0003","0004","0005","0006","0007"];
const days=[
 {n:"Monday",d:7,t:"1st Day of the Week Before your Birtday",m:"Your Letter Here"},
 {n:"Tuesday",d:8,t:"2nd Day of the Week Before your Birtday",m:"Your Letter Here"},
 {n:"Wednesday",d:9,t:"3rd Day of the Week Before your Birtday",m:"Your Letter Here"},
 {n:"Thursday",d:10,t:"4th Day of the Week Before your Birtday",m:"Your Letter Here"},
 {n:"Friday",d:11,t:"5th Day of the Week Before your Birtday",m:"Your Letter Here"},
 {n:"Saturday",d:12,t:"6th Day of the Week Before your Birtday",m:"Your Letter Here"},
 {n:"Sunday",d:13,t:"7th Day of the Week and It's your Birthday!!",m:"Your Letter Here"}
];
const $=id=>document.getElementById(id);
const grid=$("grid");
// Dec 2026 grid, Monday-first: starts Mon Nov 30, ends Sun Jan 3 (35 cells)
for(let k=0;k<35;k++){
  const dt=new Date(2026,10,30+k),dm=dt.getMonth(),dd=dt.getDate();
  const i=(dm===11&&dd>=7&&dd<=13)?dd-7:-1;
  const b=document.createElement(i>=0?"button":"div");
  b.className="cell"+(dm!==11?" mute":"")+(i>=0?" gift":"")+(i===6?" bday":"");
  b.innerHTML=`<span class="num">${dd}</span>`+(i>=0?`<span class="ic">${i===6?"🎂":"💌"}</span>`:"");
  if(i>=0)b.onclick=()=>askCode(i);
  grid.appendChild(b);
}
let cur=0;
function openDay(i){
  cur=i;const x=days[i];
  $("dayTitle").textContent=`${x.n}, BirthMonth ${x.d}`;
  $("env").classList.remove("open");$("env").style.display="";
  $("hint").style.display="";
  $("letter").classList.remove("on");
  $("letter").innerHTML=`<h2>${x.t}</h2><p>Dear ${HER},</p><p>${x.m}</p><div class="sig">Forever yours,<br>${ME} 💗</div>`;
  if(i===6){resetCake();$("cakeScene").classList.add("on");}
  else $("ov").classList.add("on");
}
$("env").onclick=()=>{
  const e=$("env");if(e.classList.contains("open"))return;
  e.classList.add("open");$("hint").style.display="none";
  setTimeout(()=>{e.style.display="none";$("letter").classList.add("on");},1100);
};
$("close").onclick=()=>$("ov").classList.remove("on");
$("ov").onclick=e=>{if(e.target===$("ov"))$("ov").classList.remove("on")};

// Cake scene
$("letterBtn").onclick=()=>{$("cakeScene").classList.remove("on");clearFx();$("ov").classList.add("on")};
$("back").onclick=()=>{$("cakeScene").classList.remove("on");clearFx()};
function clearFx(){document.querySelectorAll(".conf").forEach(n=>n.remove())}
function resetCake(){
  clearFx();$("letterBtn").style.display="none";$("flame").classList.remove("out");$("smoke").setAttribute("opacity",0);
  $("count").textContent="";$("wishBtn").style.display="";$("wishBtn").textContent="✨ I made my wish";
  $("cakeMsg").textContent="Make a wish, my love… then press the button and blow out the candle when we reach 1! 🕯️";
}
$("wishBtn").onclick=()=>{
  $("wishBtn").style.display="none";$("letterBtn").style.display="none";
  $("flame").classList.remove("out");$("smoke").setAttribute("opacity",0);
  $("cakeMsg").textContent="Get ready to blow the candle… 🌬️";
  let n=3;
  const show=()=>{const c=$("count");c.textContent=n;c.classList.remove("tick");void c.offsetWidth;c.classList.add("tick")};
  show();
  const t=setInterval(()=>{
    n--;
    if(n>0)show();
    else{clearInterval(t);blow();}
  },1000);
};
function blow(){
  $("count").textContent="💨";
  $("flame").classList.add("out");$("smoke").setAttribute("opacity",1);
  $("cakeMsg").textContent="Yay! May all your wishes come true! 🎉💖";
  $("wishBtn").style.display="";$("wishBtn").textContent="🔁 Celebrate again";
  confetti();
  setTimeout(()=>{$("letterBtn").style.display="inline-block"},1500);
}
function confetti(){
  const cols=["#ff6b8b","#ffd166","#7ec8ff","#9be7a4","#fff"];
  for(let i=0;i<70;i++){
    const c=document.createElement("div");c.className="conf";
    c.textContent=["🎉","💖","✨","🌸"][i%4];
    c.style.left=Math.random()*100+"vw";c.style.fontSize=(14+Math.random()*16)+"px";
    c.style.animationDuration=(2.5+Math.random()*3)+"s";c.style.animationDelay=Math.random()*1.5+"s";
    document.body.appendChild(c);setTimeout(()=>c.remove(),8000);
  }
}

// ---- Passcode ----
const unlocked=new Set();   // days opened this visit (she must re-enter codes after a refresh)
let pcDay=0;
function askCode(i){
  if(unlocked.has(i)){openDay(i);return;}
  pcDay=i;
  $("pcTitle").textContent=`${days[i].n}, December ${days[i].d}`;
  $("pcInput").value="";$("pcErr").textContent="";
  $("pcOv").classList.add("on");
  setTimeout(()=>$("pcInput").focus(),50);
}
function checkCode(){
  const v=$("pcInput").value.trim().toLowerCase();
  if(v===String(CODES[pcDay]).trim().toLowerCase()){
    unlocked.add(pcDay);$("pcOv").classList.remove("on");openDay(pcDay);
  }else{
    $("pcErr").textContent="Hmm, that’s not the secret code. Ask him for it 💕";
    const p=document.querySelector(".pc");p.classList.remove("shake");void p.offsetWidth;p.classList.add("shake");
    $("pcInput").select();
  }
}
$("pcGo").onclick=checkCode;
$("pcInput").onkeydown=e=>{if(e.key==="Enter")checkCode()};
$("pcClose").onclick=()=>$("pcOv").classList.remove("on");
$("pcOv").onclick=e=>{if(e.target===$("pcOv"))$("pcOv").classList.remove("on")};
