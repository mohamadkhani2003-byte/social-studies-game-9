let questions = [
 {q:'زیست بوم چیست؟', a:'زیست ‌بوم یک ناحیه وسیعی جغرافیایی است که در آن انواع خاصی از گیاهان و جانوران زندگی می‌کنند و ناحیه مشخصی را به وجود می‌آورند', 
  w:['ناحیه‌ای کوچک با یک نوع گیاه','سرزمین بدون جانور']},
 {q:'خزه و گل سنگ در کجا میروید؟',a:'توندرا', w:['بیابان','ساوان']},
 {q:'ناحیه توندرا در کجا قرار دارد؟',a:'در نزدیکی قطب شمال و حاشیه اقیانوس منجمد شمالی',w:['مرکز آفریقا','اطراف استوا']},
 {q:'جنگل های کانادا از نوع چیست؟',a:'تایگا',w:['ساوان','توندرا']},
 {q:'کدام بیابان سرد جهان است؟',a:'گبی',w:['صحرا','تایگا']},
 {q:'بیابان ها از نظر پوشش گیاهی چگونه هستند؟',a:'بیابان ها از نظر پوشش گیاهی فقیرند و فقط درختان یا بوته های خاردار وجود دارد',w:['پوشش متراکم دارند','پر از جنگل هستند']},
 {q:'کدام عامل جزء عوامل تنوع زیست بوم ها است؟',a:'آب و هوا، شکل ناهمواری ها، جنس خاک',w:['فقط اندازه زمین','فقط تعداد حیوانات']},
 {q:'در کدام ناحیه بزرگترین جثه جانوری خرس قطبی است؟',a:'توندرا',w:['ساوان','بیابان']},
 {q:'جنگل های بارانی استوایی در کجا گسترده شده است؟',a:'این زیست بوم در مجاورت خط استوا در چند قاره گسترده شده است',w:['در قطب جنوب','در مرکز اروپا']},
 {q:'بیشترین وسعت ساوان در کدام قاره قرار دارد؟',a:'آفریقا',w:['آسیا','اروپا']},
 {q:'کدام ناحیه دارای دو فصل خشک و مرطوب می‌باشد؟',a:'ساوان',w:['توندرا','بیابان']}
];

let qi=0,score=0,time=15,timerInt;
let qEl=document.getElementById('question');
let drop=document.getElementById('dropZone');
let opt=document.getElementById('options');
let scoreEl=document.getElementById('score');
let timerEl=document.getElementById('timer');
let good=document.getElementById('correctSound');
let bad=document.getElementById('wrongSound');

function loadQ(){
 if(qi>=questions.length){ endGame(); return;}
 time=15;
 timerEl.textContent=time;
 clearInterval(timerInt);
 timerInt=setInterval(()=>{
   time--; timerEl.textContent=time;
   if(time==0){ qi++; loadQ();}
 },1000);

 let q=questions[qi];
 qEl.textContent=q.q;
 drop.classList.remove('correctFX','wrongFX');
 drop.textContent="پاسخ درست را اینجا رها کنید";
 let arr=[q.a,...q.w].sort(()=>Math.random()-0.5);
 opt.innerHTML="";
 arr.forEach(t=>{
  let d=document.createElement('div');
  d.className='option';
  d.textContent=t;
  d.draggable=true;
  d.addEventListener('dragstart',e=>{e.dataTransfer.setData("text",t);});
  opt.appendChild(d);
 });
 drop.ondragover=e=>e.preventDefault();
 drop.ondrop=e=>{
   let data=e.dataTransfer.getData("text");
   if(data===questions[qi].a){
     good.play();
     drop.classList.add('correctFX');
     score+=10;
   }else{
     bad.play();
     drop.classList.add('wrongFX');
     score-=5;
   }
   scoreEl.textContent=score;
   setTimeout(()=>{qi++; loadQ();},800);
 };
}

function endGame(){
 clearInterval(timerInt);
 document.body.style.transition="1s";
 if(score>=60){ firework(); } else { document.body.style.filter="grayscale(1)"; }
}

function firework(){
 let c=document.getElementById('fxCanvas');
 let ctx=c.getContext('2d');
 c.width=window.innerWidth;
 c.height=window.innerHeight;
 let p=[];
 for(let i=0;i<60;i++){
   p.push({x:c.width/2,y:c.height,dx:(Math.random()-0.5)*6,dy:-Math.random()*10,color:'hsl('+Math.random()*360+',100%,50%)'});
 }
 function loop(){
   ctx.clearRect(0,0,c.width,c.height);
   p.forEach(o=>{
     o.x+=o.dx; o.y+=o.dy; o.dy+=0.2;
     ctx.fillStyle=o.color;
     ctx.beginPath(); ctx.arc(o.x,o.y,5,0,Math.PI*2); ctx.fill();
   });
   requestAnimationFrame(loop);
 }
 loop();
}

loadQ();
