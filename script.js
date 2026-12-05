// ✏️ EDIT YOUR LETTERS HERE (one per day, Monday → Sunday). Replace "Her Name" and "Your Name" too!
const HER="Baby Ashiii", ME="Raphael (Your BF)";

// 🔒 SECRET CODES: one for each day, Monday to Sunday. Change them to whatever you like
// (numbers or words) and only tell her each code when you want that day opened.
const CODES=["0215","0224","0918","1021","2224","1013","0782"];
const days=[
 {n:"Monday",d:7,t:"1st Day of the Week Before your Birtday",m:"Hii apple pie, I just want to remind you how lucky I am to have you in my life. Every day, I find more reasons para mahalin ka pa lalo, even in the smallest things you do. You may not always realize how special you are to me, but I hope I never make you doubt it. I am grateful for every moment we share, mga tawanan, kulitan, chikahan and even the little disagreements that teach us to understand each other better. As your special day gets closer, gusto ko lng malaman mo that having you in my life is already one of the greatest gifts I could ever receive. I love you apple pie always and forever."},
 {n:"Tuesday",d:8,t:"2nd Day of the Week Before your Birtday",m:"My favorite person, sometimes I wonder how one person can bring so much happiness into another person's life. Then I remember that person is you. You came into my life and showed me that love isn't just about saying sweet words or making promises. It's about understanding, patience, honesty, and choosing each other even when things get difficult. Thank you for giving me a reason to look forward to tomorrow and someone wonderful to share my dreams with. I don't know what the future holds, but one thing I'm sure of is that I want you to be part of mine. I love you so much, baby."},
 {n:"Wednesday",d:9,t:"3rd Day of the Week Before your Birtday",m:"Baby, sometimes I wonder how one person can bring so much happiness into another person's life. Then I remember that person is you. You came into my life and showed me that love isn't just about saying sweet words or making promises. It's about understanding, patience, honesty, and choosing each other even when things get difficult. Thank you for giving me a reason to look forward to tomorrow and someone wonderful to share my dreams with. I don't know what the future holds, but one thing I'm sure of is that I want you to be part of mine. I love you so much, baby."},
 {n:"Thursday",d:10,t:"4th Day of the Week Before your Birtday",m:"My love, I hope sa wag ka masyado pahirapan ng mundo sa pag-abot ng mga pangarap mo. I hope na hnd ka magbago sa kung ano ka ngayon, even when life gets difficult. I want to be someone who supports you, we celebrates your achievements, I listens to your worries, and I'll reminds you that you are never alone in facing life's challenges. hnd man ako perpekto at hnd man ako magaling mag advice, but I promise to keep learning how to love you much more better. You deserve a love that makes you feel appreciated, respected, and valued, and I want to give you that kind of love every single day."},
 {n:"Friday",d:11,t:"5th Day of the Week Before your Birtday",m:"Baby, alam mo ba kung anong pinaka favorite ko about loving you? edi ang may makasama na isang babae sa buhay ko hanggang pagtanda. I look forward to have more dates with you, more random chikahans, silly moments, late-night talks, and all the simple memories na hnd pa natin nagagawa. I want us to keep making memories, learning from each other, and growing together. I hope someday may random na kwentuhan na we are both proud of how far we've come and kung paano natin patuloy na pinipili na magsama sa habambuhay, here's to more memories we going to make."},
 {n:"Saturday",d:12,t:"6th Day of the Week Before your Birtday",m:"My dearest love, tomorrow is your special day, and I just want to tell you how thankful I am that you were born. Before you became someone special to me, you were already someone with your own dreams, stories, struggles, and beautiful qualities. I'm grateful that our paths crossed and that I get to know, love, and appreciate you. I hope you always remember that your existence matters, that your dreams are worth pursuing, and that you deserve all the happiness life can offer. Tomorrow, the world celebrates another year of your life, but I celebrate you every day simply because you're you. I love you, my birthday girl."},
 {n:"Sunday",d:13,t:"7th Day of the Week and It's your Birthday!!",m:"HAPPIEST BIRTHDAY, MY APPLE PIE!  Today is all about you, the most beautiful person who came into my life. I'm so thankful that you were born because if it weren't for this day, I wouldn't have met someone as special as you. I hope this new chapter brings you endless happiness, blessings, good health, and everything your heart wishes for. Always remember that I'll be here to support you, celebrate your achievements, and love you through every season of life.   You deserve all the beautiful things this world has to offer. I hope I get to celebrate countless more birthdays with you, growing older and making more memories together.   I love you so much, baby! Happy birthday once again!"}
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
  $("dayTitle").textContent=`${x.n}, December ${x.d}`;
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
