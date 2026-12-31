/* About page data: founders + crew (edit here).
   say: the person's own one-liner (client's doc, Team tab, Dec 2026). Shows on hover / tap; leave it out and nothing shows. */
const team=[{n:"Fardeen",say:"John Mayer runs in my veins.",r:"Co-Founder",portrait:"assets/team/fardeen-portrait.jpg",bio:"Co-founder. Cut his teeth growing Netflix India\u2019s YouTube and shipping content for Prime Video titles like Mirzapur and Panchayat. Mr Masti, aka Dad-1, resident dad-joke expert.",photo:"assets/team/fardeen.jpg"},{n:"Melvin",say:"At work, I call the shots.\nOutside work, I call for the shots.",r:"Co-Founder",portrait:"assets/team/melvin-portrait.jpg",bio:"Co-founder. Built the same Netflix and Prime Video track record, minus the noise, runs strategy and the studio\u2019s calm. Mr Shaant, aka Dad-2, permanently on iced coffee.",photo:"assets/team/melvin.jpg"}],crew=[{n:"Zainab",r:"Account Director",q:"",photo:"assets/team/zainab.jpg"},{n:"Jyoti Adnani",r:"Account Lead",q:"Diva #1. Sarcastic at core, kali coffee connoisseur.",photo:"assets/team/jyoti.jpg"},{n:"Mansi Pandey",r:"Creative Manager",q:"Fashionista, runs on daily coffee and sushi.",photo:"assets/team/mansi-p.jpg"},{n:"Yashashvi Chauhan",say:"I’ll immediately complete the sentence if you begin with “teri zubaan bohot chalti hai Surya”.",r:"Creative Manager",q:"aka Memester.",photo:"assets/team/yashashvi.jpg"},{n:"Ananya Ahuja",r:"Creative Manager",q:"",photo:"assets/team/ananya.jpg"},{n:"Purti Malhotra",r:"Account Manager",q:"",photo:"assets/team/purti.jpg"},{n:"Ruhi Shende",r:"Account Manager",q:"",photo:"assets/team/ruhi.jpg"},{n:"Suraj Iyer",r:"Senior Account Executive",q:"",photo:"assets/team/suraj.jpg"},{n:"Aesha Khan",say:"I happen to be wheel-y passionate about my work.",r:"Account Executive",q:"Diva #2. Loves biryani, tracks the money.",photo:"assets/team/aesha.jpg"},{n:"Avilika Dhara",say:"Obsessed with puzzles, films and people.",r:"Senior Creative Executive",q:"",photo:"assets/team/avilika.jpg"},{n:"Danika Mude",r:"Senior Creative Executive",q:"",photo:"assets/team/danika.jpg"},{n:"Faika",r:"Senior Creative Executive",q:"",photo:"assets/team/faika.jpg"},{n:"Deepakshi Lakhanii",say:"I clock it each time I write.",r:"Senior Creative Executive",q:"",photo:"assets/team/deepakshi.jpg"},{n:"Sayantani Mujumdar",r:"Creative Executive",q:"",photo:"assets/team/sayantani.jpg"},{n:"Rushabh",r:"Creative Executive",q:"",photo:"assets/team/rushabh.jpg"},{n:"Aryan",say:"From edits to rides, my cuts are always smooth.",r:"Senior Video Editor",q:"aka Sasta SRK. Psychological thrillers, biryani.",photo:"assets/team/aryan.jpg"},{n:"Edwin Sunil",r:"Graphic Designer",q:"",photo:"assets/team/edwin.jpg"},{n:"Aditi",say:"Love to let whoever think whatever.",r:"Design & Edit",q:"Likes illustrating, North Indian food.",photo:"assets/team/aditi.jpg"},{n:"Heena Malik",say:"I study what I study but I don’t like what I study.",r:"Client Servicing Executive",q:"Likes sports, lives for seafood.",photo:"assets/team/heena.jpg"},{n:"Namra Shaikh",say:"Client calls and weights are what I pick.",r:"Client Servicing Executive",q:"",photo:"assets/team/namra.jpg"},{n:"Eiram Shaikh",r:"Client Servicing Intern",q:"",photo:"assets/team/eiram.jpg"},{n:"Zaheen",say:"Life gave me lemons and I’m figuring out how to make a nice lemonade.",r:"Founder\u2019s Office / HR",q:"",photo:"assets/team/zaheen.jpg"}];

/* About page v3: kinetic hero, pinned story timeline, flip/tilt founders, moving crew wall, easter eggs */
(function(){
  "use strict";
  var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
  var G=window.gsap,ST=window.ScrollTrigger,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
  var esc=function(t){return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")};

  /* ---------- secrets (founders, 8 crew members, the party) ---------- */
  var found={},TOTAL=10,toastEl=$("#abToast"),tt;
  try{found=JSON.parse(sessionStorage.getItem("um-secrets")||"{}")}catch(e){}
  function toast(msg){toastEl.textContent=msg;toastEl.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){toastEl.classList.remove("show")},2600)}
  function secret(id,label){if(found[id]){return}found[id]=1;try{sessionStorage.setItem("um-secrets",JSON.stringify(found))}catch(e){}
    var n=Object.keys(found).length;toast("Secret "+n+"/"+TOTAL+" | "+label+(n===TOTAL?" | You found them all ✱":""))}
  function bubble(host,html,cls,ms){var old=host.querySelector(".ab-bubble");if(old)old.remove();var b=document.createElement("div");b.className="ab-bubble"+(cls?" "+cls:"");b.innerHTML=html;host.appendChild(b);
    clearTimeout(host._bt);host._bt=setTimeout(function(){b.classList.add("bye");setTimeout(function(){b.remove()},300)},ms||4200);return b}

  /* ---------- hero: faces in the headline + kinetic lines ---------- */
  // every word in the headline lights up on hover in its own colour (like "feed." going pink)
  (function(){var C={"Twenty-something":"lime","people":"pink","with":"line","strong":"pink","opinions":"pink","about":"line","your":"lime","feed.":"pink"};
    $$(".ab-title .ab-w").forEach(function(w){w.innerHTML=w.textContent.trim().split(/\s+/).map(function(t){return'<span class="ab-wd" data-c="'+(C[t]||"lime")+'">'+esc(t)+'</span>'}).join(" ")})})();
  function heroIntro(){
    if(!G||reduced){$$(".ab-w").forEach(function(w){w.style.transform="none"});var t0=$(".ab-title");if(t0)t0.classList.add("ab-in");return}
    G.to(".ab-w",{y:"0%",duration:1.15,ease:"power4.out",stagger:.09,delay:.1,onComplete:function(){var t=$(".ab-title");if(t)t.classList.add("ab-in")}});
    G.fromTo([".ab-hero-top",".ab-hero-foot"],{opacity:0,y:20},{opacity:1,y:0,duration:1,ease:"power3.out",stagger:.1,delay:.5});
  }
  // start after the site preloader is gone (first visit) or straight away
  (function wait(n){var p=document.getElementById("preloader");if(!p||getComputedStyle(p).display==="none"||n>80)heroIntro();else setTimeout(function(){wait(n+1)},100)})(0);
  if(G&&ST&&!reduced){
    $$(".ab-l").forEach(function(l){G.to(l,{xPercent:+l.dataset.dir*9,ease:"none",scrollTrigger:{trigger:"#abHero",start:"top top",end:"bottom top",scrub:.6}})});
    G.to(".ab-glow",{yPercent:30,ease:"none",scrollTrigger:{trigger:"#abHero",start:"top top",end:"bottom top",scrub:true}});
  }

  /* ---------- founders: tilt + flip, and "dad mode" (5 quick clicks) ---------- */
  var DAD={
    // each double click: question first, answer ~2.5s later
    Fardeen:{stamp:"Mr Masti mode",qa:[
      ["Why did the reel go to therapy?","Too many unresolved hooks."],
      ["Why don\u2019t influencers ever get lost?","They always follow the trend."],
      ["What\u2019s a brand\u2019s favourite workout?","Brand stretching."],
      ["Why was the content calendar so stressed?","Too many dates."],
      ["Why did the video editor break up with the timeline?","It kept cutting him off."],
      ["Why did the algorithm join a band?","It already had all the right hooks."]]},
    // double click 1: joke Q then A; double click 2: fun facts; then repeats.
    // no league position or results in here, they go out of date
    Melvin:{stamp:"Red Devils mode",qa:[["Why is Melvin always so shaant?","He supports Man United. Every single week he says \u201cwe go again next week.\u201d Your deadline doesn\u2019t scare him."]],
      facts:["Fun fact: United started life in 1878 as Newton Heath, a team of railway workers.","Fun fact: Sir Bobby Charlton nicknamed Old Trafford \u201cthe Theatre of Dreams.\u201d","Fun fact: In 1999 United won the Premier League, FA Cup and Champions League in one season. The treble.","Fun fact: Sir Alex Ferguson managed the club for 26 years and won 13 Premier League titles.","Fun fact: United have won 20 English league titles. Melvin can recite every one."]}
  };
  var fg=$("#abFounderGrid");
  if(fg){
    fg.innerHTML=team.map(function(c){var alias=(c.bio.match(/(Mr \w+, aka Dad-\d)/)||[])[1]||"",bio=c.bio.replace(/^Co-founder\.\s*/,""),dad=(alias.match(/Dad-\d/)||[""])[0];
      return'<button class="fx3d" type="button" data-n="'+esc(c.n)+'" aria-label="'+esc(c.n)+'. Flip for bio"><span class="fx-in">'+
        '<span class="fx-face fx-front" style="background-image:url(\''+(c.portrait||c.photo)+'\')"><span class="fx-glare"></span><span class="fx-flipicon" aria-hidden="true">↻</span><span class="fx-name"><b>'+esc(c.n)+'</b>'+(c.say?'<q>'+esc(c.say)+'</q>':'')+'</span></span>'+
        '<span class="fx-face fx-back"><span><span class="fx-alias">'+esc(alias)+'</span><h3>'+esc(c.n)+'</h3></span><p>'+esc(bio)+'</p><span class="fx-sig">'+esc(c.n)+' ✱</span><span class="fx-dad" aria-hidden="true">'+esc(dad)+'</span></span>'+
        '</span><span class="fx-stamp">'+esc((DAD[c.n]||{}).stamp||"")+'</span></button>'}).join("");
    $$(".fx3d",fg).forEach(function(card){
      var clicks=[],li=0,d=DAD[card.dataset.n];
      function dadMode(){card.classList.remove("flip");card.classList.remove("dad");void card.offsetWidth;card.classList.add("dad");
        (card._ft||[]).forEach(clearTimeout);card._ft=[];
        var step=card._step||0,seq,icon=d.facts?"\u26bd ":"\ud83e\udd41 ",QA=2600;
        if(d.facts&&step%2===1){seq=d.facts.map(function(t){return{t:"\u26bd "+t,at:0}});seq.forEach(function(x,k){x.at=k*3600})}
        else{var q=d.qa[li++%d.qa.length];seq=[{t:"\u2753 "+q[0],at:0,q:1},{t:icon+q[1],at:QA}]}
        card._step=step+1;
        var lastT=seq[seq.length-1].t.length,total=seq[seq.length-1].at+(d.facts&&step%2===1?3400:Math.max(4000,lastT*55));
        var bb=bubble(card,esc(seq[0].t)+(seq[0].q?' <span class="dots"><i></i><i></i><i></i></span>':""),"",total);
        seq.slice(1).forEach(function(x){card._ft.push(setTimeout(function(){if(!bb.isConnected)return;bb.style.animation="none";void bb.offsetWidth;bb.style.animation="";bb.innerHTML=esc(x.t)},x.at))});
        clearTimeout(card._dt);card._dt=setTimeout(function(){card.classList.remove("dad")},total);secret("dad","Dad-joke mode")}
      // double click/tap = dad mode (single click still flips, after a short wait)
      var dbl=!!d,pend=null;
      card.addEventListener("click",function(){
        if(dbl&&d){
          if(pend){clearTimeout(pend);pend=null;dadMode();return}
          pend=setTimeout(function(){pend=null;card.classList.toggle("flip")},330);return;
        }
        card.classList.toggle("flip");
        var now=Date.now();clicks=clicks.filter(function(t){return now-t<1800});clicks.push(now);
        if(d&&clicks.length>=5){clicks=[];dadMode()}
      });
      if(fine&&!reduced){
        card.addEventListener("pointermove",function(e){var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty("--ry",((x-.5)*12).toFixed(2)+"deg");card.style.setProperty("--rx",((.5-y)*10).toFixed(2)+"deg");card.style.setProperty("--gx",(x*100).toFixed(1)+"%");card.style.setProperty("--gy",(y*100).toFixed(1)+"%")});
        card.addEventListener("pointerleave",function(){card.style.setProperty("--rx","0deg");card.style.setProperty("--ry","0deg")});
      }
    });
    if(G&&ST&&!reduced)G.fromTo($$(".fx3d",fg),{opacity:0,y:60,rotate:function(i){return i?4:-4}},{opacity:1,y:0,rotate:0,duration:1.1,ease:"power3.out",stagger:.15,scrollTrigger:{trigger:fg,start:innerWidth<=760?"top 100%":"top 82%"}});
  }

  /* ---------- crew: two moving rows; hover/tap grows a face + highlights the name ---------- */
  var EGG={
    "Jyoti Adnani":{type:"coffee",lines:["Oh, you clicked me. Bold.","Kali coffee. No sugar. Like my feedback.","Sarcasm? Never heard of it.","Diva #1, obviously."]},
    "Zaheen":{type:"think",lines:["Hmm. Is this a leave request?","Thinking about your appraisal…","Noted. Filed. Still thinking.","Let me get back to you on that."]},
    "Yashashvi Chauhan":{type:"dialogue",id:"yashashvi",label:"Dialogue complete",lines:["Teri zubaan bohot chalti hai…","Surya!"]},
    "Aryan":{type:"cut",id:"aryan",label:"Clean edit",lines:["Smooth cut."]},
    "Avilika Dhara":{type:"puzzle",id:"avilika",label:"Puzzle solved"},
    "Aesha Khan":{type:"wheel",id:"aesha",label:"On a roll",lines:["Wheel-y busy."]},
    "Namra Shaikh":{type:"lift",id:"namra",label:"Heavy lifting",lines:["One more rep. One more client call."]},
    "Deepakshi Lakhanii":{type:"clock",id:"deepakshi",label:"Right on time",lines:["Clocked it."]}
  };
  function card(c,dup){return'<button class="mc" type="button" data-n="'+esc(c.n)+'" data-r="'+esc(c.r)+'"'+(dup?' tabindex="-1" aria-hidden="true"':'')+'><span class="mc-img" style="background-image:url(\''+c.photo+'\')">'+(c.say?'<i class="mc-q" aria-hidden="true">“</i><q class="mc-say">'+esc(c.say)+'</q>':'')+'</span><span class="mc-t"><b>'+esc(c.n)+'</b><span>'+esc(c.r)+'</span></span></button>'}
  var rows=$("#abRows"),stage=$(".ab-stage");
  var half=Math.ceil(crew.length/2),A=crew.slice(0,half),B=crew.slice(half);
  rows.innerHTML=[A,B].map(function(set,i){return'<div class="ab-row'+(i?' rev':'')+'" style="--dur:'+(set.length*5.2)+'s"><div class="ab-row-in">'+set.map(function(c){return card(c)}).join("")+set.map(function(c){return card(c,1)}).join("")+'</div></div>'}).join("");
  function showName(){if(stage)stage.classList.add("has")}
  function clearName(){if(stage)stage.classList.remove("has")}
  $$(".mc",rows).forEach(function(m){
    m.addEventListener("mouseenter",function(){showName(m.dataset.n,m.dataset.r)});
    m.addEventListener("focus",function(){showName(m.dataset.n,m.dataset.r)});
    m.addEventListener("mouseleave",clearName);m.addEventListener("blur",clearName);
  });
  /* The six crew effects. Each is one <span class="mc-fx"> that takes itself away again; styles are at the end of about.css */
  function fx(m,cls,html,ms,host){var o=m.querySelector(".mc-fx");if(o)o.remove();clearTimeout(m._fx);clearTimeout(m._fl);
    var b=m.querySelector(".ab-bubble");if(b)b.remove();
    var f=document.createElement("span");f.className="mc-fx fx-"+cls;f.setAttribute("aria-hidden","true");f.innerHTML=html;(host||m).appendChild(f);m._fx=setTimeout(function(){f.remove()},ms);return f}
  var ART={
    wheel:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="#131a5e"/><circle cx="32" cy="32" r="29" fill="none" stroke="#f3f1e8" stroke-width="2" stroke-dasharray="5 6"/><circle cx="32" cy="32" r="20" fill="#f3f1e8"/><g stroke="#3245f5" stroke-width="5" stroke-linecap="round"><path d="M32 17v30M19 24.5l26 15M19 39.5l26-15"/></g><circle cx="32" cy="32" r="5" fill="#d7ff3d"/></svg>',
    lift:'<svg viewBox="0 0 120 40"><path d="M10 20h100" stroke="#f3f1e8" stroke-width="5" stroke-linecap="round"/><g stroke="#131a5e" stroke-width="2"><rect x="16" y="3" width="12" height="34" rx="4" fill="#d7ff3d"/><rect x="30" y="8" width="8" height="24" rx="3" fill="#ff59c4"/><rect x="92" y="3" width="12" height="34" rx="4" fill="#d7ff3d"/><rect x="82" y="8" width="8" height="24" rx="3" fill="#ff59c4"/></g></svg>',
    clock:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#f3f1e8" stroke="#131a5e" stroke-width="4"/><path d="M32 9v5M32 50v5M9 32h5M50 32h5" stroke="#131a5e" stroke-width="3" stroke-linecap="round"/><path class="h" d="M32 32V21" stroke="#3245f5" stroke-width="5" stroke-linecap="round"/><path class="m" d="M32 32V14" stroke="#131a5e" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="32" r="3.5" fill="#ff59c4"/></svg>'
  };
  function crewFx(m,e){
    var img=m.querySelector(".mc-img"),pic=img.style.backgroundImage,won=function(){secret(e.id,e.label)};
    var say=function(ms,cls){m._fl=setTimeout(function(){bubble(img,esc(e.lines[0]),cls||"",3000);won()},reduced?0:ms)};
    if(e.type==="dialogue"){ // the first tap starts the line, a second tap while it shows finishes it
      if(img.querySelector(".ab-bubble.ask")){fx(m,"word","<b>"+esc(e.lines[1])+"</b>",3000,img);won()}
      else{var o=m.querySelector(".mc-fx");if(o)o.remove();bubble(img,esc(e.lines[0])+"<small>Tap again</small>","ask up",4600)}
    }else if(e.type==="cut"){
      if(!reduced){var c=fx(m,"cut",'<i></i><i></i><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 62L100 38"/></svg>',2500,img);$$("i",c).forEach(function(x){x.style.backgroundImage=pic})}
      say(1250,"up");
    }else if(e.type==="puzzle"){
      if(reduced){won();return}
      var P=[4,8,3,6,1,7,0,5,2],p=fx(m,"puzzle",P.map(function(){return"<i></i>"}).join(""),3300,img);
      $$("i",p).forEach(function(t,i){var x=i%3,y=(i/3)|0,to=P[i],away="translate("+(to%3-x)*100+"%,"+(((to/3)|0)-y)*100+"%)",back=.36+to*.05;
        t.style.cssText="left:"+x*100/3+"%;top:"+y*100/3+"%;background-position:"+x*50+"% "+y*50+"%";t.style.backgroundImage=pic;
        t.animate([{transform:"none",easing:"cubic-bezier(.6,0,.2,1)"},{transform:away,offset:.17},{transform:away,offset:back,easing:"cubic-bezier(.34,1.3,.64,1)"},{transform:"none",offset:back+.17},{transform:"none"}],{duration:3300,fill:"both"})});
      m._fl=setTimeout(won,3000);
    }else{fx(m,e.type,ART[e.type],{wheel:reduced?3000:1900,lift:3900,clock:4300}[e.type],e.type==="lift"?m:img);say({wheel:1350,lift:350,clock:1500}[e.type])}
  }
  function eggs(scope){$$(".mc",scope).forEach(function(m){m.addEventListener("click",function(){
    if(!fine){$$(".mc.sel").forEach(function(x){x.classList.remove("sel")});m.classList.add("sel");showName(m.dataset.n,m.dataset.r);var row=m.closest(".ab-row");$$(".ab-row").forEach(function(r){r.classList.toggle("hold",r===row)})}
    var e=EGG[m.dataset.n];if(!e)return;
    if(e.id)crewFx(m,e);else{
    m._i=(m._i||0);var line=e.lines[m._i++%e.lines.length];
    if(e.type==="coffee"){
      if(!m.querySelector(".steam")){var s=document.createElement("span");s.className="steam";s.innerHTML="<i></i><i></i><i></i>";m.appendChild(s);var cr=document.createElement("span");cr.className="crown";cr.textContent="👑";m.appendChild(cr);setTimeout(function(){s.remove();cr.remove()},4600)}
      bubble(m.querySelector(".mc-img"),"☕ "+esc(line),"",4200);secret("jyoti","Diva #1");
    }else{
      var b2=bubble(m.querySelector(".mc-img"),'<span class="dots"><i></i><i></i><i></i></span>',"think",4600);
      setTimeout(function(){if(b2.isConnected)b2.textContent="💭 "+line},900);secret("zaheen","The thinker");
    }}
    var row2=m.closest(".ab-row");if(row2){row2.classList.add("hold");clearTimeout(row2._h);row2._h=setTimeout(function(){row2.classList.remove("hold")},4600)}
  })})}
  eggs(rows);
  /* phones and tablets: swipe a row to go through the crew. It follows the finger, glides to a stop, waits, then drifts on by itself.
     The drift is a CSS animation, so a swipe simply moves that animation back or forward in time, which also makes it endless both ways */
  if(!reduced)$$(".ab-row",rows).forEach(function(row){
    var inner=row.firstElementChild,dir=row.classList.contains("rev")?1:-1,id=null,x0=0,x=0,t=0,v=0,drag=false,eat=false,raf=0,idle;
    function shift(dx){var a=inner.getAnimations&&inner.getAnimations()[0];if(!a)return;var D=a.effect.getComputedTiming().duration;a.currentTime=(((a.currentTime+dir*dx/(inner.offsetWidth/2)*D)%D)+D)%D}
    function rest(){raf=0;clearTimeout(idle);idle=setTimeout(function(){row.classList.remove("swipe")},2500)}
    function glide(){var p=performance.now();v=Math.max(-3,Math.min(3,v));raf=requestAnimationFrame(function step(n){var dt=Math.min(40,Math.max(0,n-p));p=n;shift(v*dt);v*=Math.exp(-dt/325);if(Math.abs(v)>.02)raf=requestAnimationFrame(step);else rest()})}
    row.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"||!e.isPrimary)return;
      eat=!!raf;cancelAnimationFrame(raf);raf=0;clearTimeout(idle);id=e.pointerId;x0=x=e.clientX;t=e.timeStamp;v=0;drag=false;row.classList.add("swipe")});
    row.addEventListener("pointermove",function(e){if(e.pointerId!==id)return;
      if(!drag){if(Math.abs(e.clientX-x0)<8)return;drag=true;x=e.clientX;t=e.timeStamp;$$(".mc.sel").forEach(function(m){m.classList.remove("sel")});$$(".ab-row.hold").forEach(function(r){r.classList.remove("hold")});clearName();return}
      var dx=e.clientX-x,dt=Math.max(1,e.timeStamp-t);shift(dx);v=.7*dx/dt+.3*v;x=e.clientX;t=e.timeStamp});
    function up(e){if(e.pointerId!==id)return;id=null;
      if(!drag){if(eat)rest();else row.classList.remove("swipe");return}
      eat=true;if(e.type==="pointercancel"||e.timeStamp-t>90)v=0;glide()}
    row.addEventListener("pointerup",up);row.addEventListener("pointercancel",up);
    // a swipe, or a touch that only stops the glide, is not a tap on a card
    row.addEventListener("click",function(e){if(eat){eat=false;e.stopPropagation();e.preventDefault()}},true);
  });
  // phones: tapping away clears the selection
  document.addEventListener("click",function(e){if(!e.target.closest(".mc")){$$(".mc.sel").forEach(function(x){x.classList.remove("sel")});$$(".ab-row.hold").forEach(function(r){r.classList.remove("hold")});clearName()}});
  if(G&&ST&&!reduced)G.fromTo(".ab-row",{opacity:0,x:function(i){return i?-80:80}},{opacity:1,x:0,duration:1.2,ease:"power3.out",stagger:.12,scrollTrigger:{trigger:rows,start:"top 85%"}});
  $$(".ab-f-head,.ab-c-head").forEach(function(h){if(G&&ST&&!reduced)G.fromTo(h.children,{opacity:0,y:30},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.08,scrollTrigger:{trigger:h,start:"top 85%"}})});

  /* ---------- Konami code (or tap the spinning badge 7 times) → party ---------- */
  var party=$("#abParty"),cv=$("#abConfetti"),cx=cv.getContext("2d"),bits=[],raf=0;
  function launch(){party.hidden=false;secret("konami","Konami party");var w=cv.width=innerWidth*Math.min(devicePixelRatio||1,2),h=cv.height=innerHeight*Math.min(devicePixelRatio||1,2),k=w/innerWidth;
    var C=["#d7ff3d","#ff59c4","#3245f5","#f3f1e8"];bits=[];for(var i=0;i<(reduced?40:180);i++)bits.push({x:w/2,y:h*.55,vx:(Math.random()-.5)*26*k,vy:(-Math.random()*22-6)*k,r:Math.random()*6.28,vr:(Math.random()-.5)*.3,s:(8+Math.random()*12)*k,c:C[i%4],star:Math.random()<.35});
    cancelAnimationFrame(raf);(function tick(){cx.clearRect(0,0,w,h);var live=0;bits.forEach(function(b){b.vy+=.55*k;b.vx*=.99;b.x+=b.vx;b.y+=b.vy;b.r+=b.vr;if(b.y<h+40)live++;cx.save();cx.translate(b.x,b.y);cx.rotate(b.r);cx.fillStyle=b.c;
      if(b.star){cx.font="bold "+(b.s*1.8)+"px serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText("✱",0,0)}else cx.fillRect(-b.s/2,-b.s/4,b.s,b.s/2);cx.restore()});if(live)raf=requestAnimationFrame(tick)})()}
  $("#abPartyClose").addEventListener("click",function(){party.hidden=true});
  party.addEventListener("click",function(e){if(e.target===party)party.hidden=true});
  addEventListener("keydown",function(e){if(e.key==="Escape")party.hidden=true});
  var KON=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],kp=0;
  addEventListener("keydown",function(e){var k=e.key.length===1?e.key.toLowerCase():e.key;kp=(k===KON[kp])?kp+1:(k===KON[0]?1:0);if(kp===KON.length){kp=0;launch()}});
  var badge=$("#abBadge"),taps=[];
  badge.addEventListener("click",function(){var now=Date.now();taps=taps.filter(function(t){return now-t<2500});taps.push(now);badge.classList.add("hit");setTimeout(function(){badge.classList.remove("hit")},250);if(taps.length>=7){taps=[];launch()}});

  if(ST)addEventListener("load",function(){ST.refresh()});
})();

/* scroll-in reveal for the Work with us cards and other late sections (Melvin: content appears as you scroll) */
(function(){if(!window.gsap||!window.ScrollTrigger||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 /* .ab-c-head and .ab-f-head already have their entrance further up; animating them twice left headings half invisible */gsap.utils.toArray(".ab-join-head").forEach(function(h){gsap.from(h.children,{opacity:0,y:30,duration:.7,stagger:.1,ease:"power3.out",scrollTrigger:{trigger:h,start:"top 85%"}})});
 var cards=gsap.utils.toArray(".ab-join-card");if(cards.length)gsap.from(cards,{opacity:0,y:50,rotate:1.5,duration:.8,stagger:.12,ease:"power3.out",clearProps:"transform",scrollTrigger:{trigger:".ab-join-grid",start:"top 85%"}});
})();
