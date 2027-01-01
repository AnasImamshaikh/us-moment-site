/* Hero previews (CLIENT DEMO ONLY, Dec 31 2026). preview-hero.html?h=1|2|3|4, styles in css/hero-lab.css.
   1 Reels phone: what Home has today (js/hero-reels.js, loaded from here).
   2 Reel wall: three columns of reels drifting past; hover or wait and one plays, tap to open it full screen.
   3 Reel ring: the 15 reels on a wheel; drag, swipe, arrows or wait, the front one plays, tap it to open.
   4 Reels in the title: the headline fills the width with small playing reels set into it (plus a swipe row on phones).
   Not linked from the site. Jan 1 2027: Anas picked 2 and it is on Home now (js/hero-wall.js). This page stays while Anas still wants to
   compare the others; when Anas says so, delete this file, css/hero-lab.css and preview-hero.html. */
(function(){
  "use strict";
  var hero=document.getElementById("top"),title=document.getElementById("heroTitle");if(!hero||!title)return;
  var root=document.documentElement,me=document.currentScript,VER=me&&me.src.indexOf("?")>-1?"?"+me.src.split("?")[1]:"",
      H=+((location.search.match(/[?&]h=([1-4])/)||[])[1]||1),
      reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,
      fine=matchMedia("(hover:hover) and (pointer:fine)").matches,
      wide=matchMedia("(min-width:1200px)");
  // [reel id, brand, category, 1 = has an HD clip with sound in assets/hero-reels] (same list as js/hero-reels.js)
  var REELS=[
    ["DaiQz4ATL69","CEAT Specialty","Creator collab",1],["DL494kaJ1NF","The Croffle Guys","Social media",0],["DZsDUa7CMFY","Walters","Social media",1],
    ["Da0ENyZKsSA","POP UPI","Social & IPs",1],["DUm40gWCFPH","Bar Bank","Social & IPs",1],["DaVKgn6uMlQ","Siciliana","Social media",0],
    ["Dbs0OH0NQHu","Edit","Launch & GTM",1],["DbIu7BPINJp","Scalpe Pro","IP production",1],["DYeDiv1Mson","Elra","Meta ads",1],
    ["DTQDNftCP7D","Bar Stock Exchange","Social & IPs",1],["DZCJdNiogkB","Bar Bank","Social & IPs",0],["Dc0wu0xJAsK","Comart","IP production",1],
    ["DdtiijpI_Vg","Fossae","Social media",1],["DXWphGyk-aF","Launch film","Brand campaign",0],["DYe0j0UNqGb","Studio session","Creator collab",0]
  ],N=REELS.length,NAMES=["","Reels phone","Reel wall","Reel ring","Reels in the title"],P="assets/work-reels/";
  function poster(i){return P+REELS[i][0]+".jpg"}
  function clip(i){return P+REELS[i][0]+".mp4"}                                       // 480px, 6s, silent: light enough for cards
  function hd(i){return(REELS[i][3]?"assets/hero-reels/":P)+REELS[i][0]+".mp4"}        // 576px, 8s, with sound where we have it
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
  function vid(){var v=document.createElement("video");v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.preload="auto";v.disablePictureInPicture=true;return v}
  function play(v){var p=v.play();if(p&&p.catch)p.catch(function(){})}

  root.setAttribute("data-hl",H);
  var bar=el("nav","hl-bar",'<a class="back" href="index.html">← Site</a>'+[1,2,3,4].map(function(n){return'<a href="?h='+n+'"'+(n===H?' aria-current="page"':"")+">"+n+"<span>"+NAMES[n]+"</span></a>"}).join(""));
  bar.setAttribute("aria-label","Hero previews");document.body.appendChild(bar);
  if(H===1){var s=document.createElement("script");s.src="js/hero-reels.js"+VER;document.body.appendChild(s);return}

  // the previews come in once the page intro starts
  function go(){root.classList.add("hl-go")}
  if(root.classList.contains("intro-on"))go();
  else{var mo=new MutationObserver(function(){if(root.classList.contains("intro-on")){mo.disconnect();go()}});mo.observe(root,{attributes:true,attributeFilter:["class"]});setTimeout(go,6500)}

  var inView=true,busy=false,loops=[],mx=0,my=0,lastT=0,boost=0,lastY=window.scrollY;
  if("IntersectionObserver" in window)new IntersectionObserver(function(e){inView=e[0].isIntersecting},{threshold:.04}).observe(hero);
  function awake(){return inView&&!document.hidden&&!busy}
  hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1});
  requestAnimationFrame(function frame(t){
    requestAnimationFrame(frame);var dt=Math.min((t-lastT)/1000,.05);lastT=t;
    var y=window.scrollY;boost+=(Math.min(Math.abs(y-lastY)*.22,7)-boost)*.14;lastY=y;   // scrolling makes the reels rush for a moment
    if(awake())for(var i=0;i<loops.length;i++)loops[i](dt);
  });

  /* ---------- reel cards: poster first, the clip only while a card is "live" ---------- */
  function card(i,dup){
    var b=el("button","hl-card",'<img src="'+poster(i)+'" alt="" decoding="async" draggable="false"'+(dup?' loading="lazy"':"")+'><span class="hl-tag"><b>'+REELS[i][1]+"</b>"+REELS[i][2]+"</span>");
    b.type="button";b.dataset.i=i;b.setAttribute("aria-label","Play the "+REELS[i][1]+" reel");
    if(dup){b.tabIndex=-1;b.setAttribute("aria-hidden","true")}
    return b;
  }
  function live(c){if(!c||c._v)return;var v=vid();v.src=clip(+c.dataset.i);c._v=v;c.insertBefore(v,c.children[1]||null);c.classList.add("live");play(v)}
  function unlive(c){if(!c||!c._v)return;var v=c._v;c._v=null;c.classList.remove("live");v.style.opacity=0;setTimeout(function(){v.pause();v.removeAttribute("src");v.load();if(v.parentNode)v.parentNode.removeChild(v)},450)}
  // one card at a time plays by itself, so there is life on screens with no mouse
  function spotlight(scope,box,every){
    var S={cur:null,off:null};   // off(): return true while another reel is playing, so only one video runs at a time
    function pick(){
      if(!awake()||!box.offsetParent)return;
      if(S.off&&S.off()){unlive(S.cur);S.cur=null;return}
      var r=box.getBoundingClientRect(),t=Math.max(r.top,0),b=Math.min(r.bottom,innerHeight),l=Math.max(r.left,0),rt=Math.min(r.right,innerWidth);
      var ok=[].filter.call(scope.querySelectorAll(".hl-card"),function(c){
        if(c===S.cur||c._v)return false;var q=c.getBoundingClientRect();
        return(Math.min(q.bottom,b)-Math.max(q.top,t))/q.height>.82&&(Math.min(q.right,rt)-Math.max(q.left,l))/q.width>.9});
      if(!ok.length)return;
      if(S.cur&&!(fine&&S.cur.matches(":hover")))unlive(S.cur);
      S.cur=ok[Math.floor(Math.random()*ok.length)];live(S.cur);
    }
    setInterval(pick,every);setTimeout(pick,1600);return S;
  }

  /* ---------- full-screen player (previews 2 to 4) ---------- */
  var view=null,vI=0,vV=null,vFrom=null,
      SND={off:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9.5l5 5M21 9.5l-5 5"/></svg>',on:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>'};
  function vSnd(){var b=view.querySelector(".hl-view-snd");b.innerHTML=vV.muted?SND.off:SND.on;b.setAttribute("aria-label",vV.muted?"Turn sound on":"Turn sound off")}
  function vFill(dir){
    var r=REELS[vI],c=view.querySelector(".hl-view-card");
    c.querySelector("b").textContent=r[1];c.querySelector("figcaption span").textContent=r[2];
    vV.poster=poster(vI);vV.src=hd(vI);if(!r[3])vV.muted=true;play(vV);
    view.querySelector(".hl-view-snd").hidden=!r[3];vSnd();
    if(dir&&window.gsap&&!reduced)gsap.fromTo(c,{x:dir*70,opacity:.35},{x:0,opacity:1,duration:.4,ease:"power3.out"});
  }
  function vStep(d){vI=(vI+d+N)%N;vFill(d)}
  function vKey(e){
    if(e.key==="Escape")closeReel();else if(e.key==="ArrowRight")vStep(1);else if(e.key==="ArrowLeft")vStep(-1);
    else if([" ","PageDown","PageUp","ArrowDown","ArrowUp","Home","End"].indexOf(e.key)>-1)e.preventDefault();
  }
  function openReel(i,from){
    if(view)return;vI=i;vFrom=from||null;busy=true;root.classList.add("hl-viewing");
    [].forEach.call(document.querySelectorAll("#top video,.hl-peek video"),function(v){v.pause()});   // the player has the only running video
    view=el("div","hl-view",'<div class="hl-view-bg"></div><figure class="hl-view-card"><video playsinline loop></video><figcaption><b></b><span></span></figcaption><button type="button" class="hl-view-snd"></button></figure><button type="button" class="hl-view-x" aria-label="Close">✕</button><button type="button" class="hl-view-nav prev" aria-label="Previous reel">‹</button><button type="button" class="hl-view-nav next" aria-label="Next reel">›</button>');
    view.setAttribute("role","dialog");view.setAttribute("aria-modal","true");view.setAttribute("aria-label","Reel player");
    document.body.appendChild(view);vV=view.querySelector("video");vV.muted=true;vFill(0);
    var c=view.querySelector(".hl-view-card"),sx=0,sy=0;
    requestAnimationFrame(function(){if(view)view.classList.add("on")});
    if(from&&window.gsap&&!reduced){var a=from.getBoundingClientRect(),b=c.getBoundingClientRect();
      gsap.fromTo(c,{x:a.left+a.width/2-(b.left+b.width/2),y:a.top+a.height/2-(b.top+b.height/2),scale:Math.max(a.width/b.width,.1),opacity:.5},{x:0,y:0,scale:1,opacity:1,duration:.6,ease:"power3.out"})}
    view.addEventListener("click",function(e){
      if(e.target.closest(".hl-view-snd")){vV.muted=!vV.muted;vSnd();return}
      if(e.target.closest(".prev"))return vStep(-1);if(e.target.closest(".next"))return vStep(1);
      if(e.target.closest(".hl-view-x")||!e.target.closest(".hl-view-card"))closeReel();
    });
    view.addEventListener("wheel",function(e){e.preventDefault()},{passive:false});
    view.addEventListener("touchmove",function(e){e.preventDefault()},{passive:false});
    view.addEventListener("pointerdown",function(e){sx=e.clientX;sy=e.clientY});
    view.addEventListener("pointerup",function(e){var dx=e.clientX-sx,dy=e.clientY-sy;if(e.pointerType==="mouse")return;
      if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy))vStep(dx<0?1:-1);else if(dy>90)closeReel()});
    document.addEventListener("keydown",vKey);view.querySelector(".hl-view-x").focus({preventScroll:true});
  }
  function closeReel(){
    if(!view)return;var v=view,c=v.querySelector(".hl-view-card");view=null;document.removeEventListener("keydown",vKey);
    v.classList.remove("on");vV.pause();
    function done(){if(v.parentNode)v.parentNode.removeChild(v);busy=false;root.classList.remove("hl-viewing");[].forEach.call(document.querySelectorAll("#top .live video"),play);if(vFrom&&vFrom.focus&&document.contains(vFrom))vFrom.focus({preventScroll:true})}
    if(window.gsap&&!reduced)gsap.to(c,{scale:.9,opacity:0,duration:.28,ease:"power2.in",onComplete:done});else done();
  }

  var box=hero.querySelector(".hero-phone");if(!box){box=el("div");hero.insertBefore(box,title.nextSibling)}

  /* ---------- 2. Reel wall ---------- */
  function wall(){
    box.className="hl-wall";box.innerHTML='<div class="hl-wall-fade"><div class="hl-wall-in"></div></div>';
    var inn=box.querySelector(".hl-wall-in"),cols=[],hCard=null,hCol=null,over=false,cx=0,cy=0,S=spotlight(inn,box,3000),
        mid=matchMedia("(min-width:700px) and (max-width:1199px)");
    function size(){cols.forEach(function(c){var g=parseFloat(getComputedStyle(c.el).rowGap)||0;c.period=(c.el.scrollHeight+g)/2;if(c.pos<0)c.pos=c.period*c.phase})}
    // 3 columns of 5 reels; tablets have room for 5 columns of 3, so the cards stay a sensible size
    function build(){
      var n=mid.matches?5:3;unlive(S.cur);unlive(hCard);S.cur=hCard=hCol=null;inn.innerHTML="";inn.style.gridTemplateColumns="repeat("+n+",1fr)";cols=[];
      for(var c=0;c<n;c++){
        var col=el("div","hl-col"),ci=el("div","hl-col-in");col.style.setProperty("--k",c);
        for(var rep=0;rep<2;rep++)for(var i=c;i<N;i+=n)ci.appendChild(card(i,rep));
        col.appendChild(ci);inn.appendChild(col);
        cols.push({el:ci,dir:c%2?-1:1,speed:[24,30,20,28,22][c],phase:[0,.5,.25,.7,.4][c],pos:-1,rate:1,period:0});
      }
      size();
    }
    build();addEventListener("resize",size);addEventListener("load",size);if(mid.addEventListener)mid.addEventListener("change",build);
    if(fine){
      box.addEventListener("pointerenter",function(){over=true});
      S.off=function(){return!!hCard};
      box.addEventListener("pointerleave",function(){over=false;hCol=null;unlive(hCard);hCard=null});
      box.addEventListener("pointerover",function(e){var c=e.target.closest(".hl-card");if(c===hCard)return;unlive(hCard);hCard=c;hCol=null;
        if(c){if(S.cur&&S.cur!==c)unlive(S.cur);S.cur=null;cols.forEach(function(k){if(k.el.contains(c))hCol=k});live(c)}});
    }
    box.addEventListener("click",function(e){var c=e.target.closest(".hl-card");if(c)openReel(+c.dataset.i,c)});
    loops.push(function(dt){
      if(!box.offsetParent)return;
      cols.forEach(function(c){
        var want=reduced?0:(c===hCol?0:over?.3:1)+boost;c.rate+=(want-c.rate)*Math.min(1,dt*5);
        c.pos=(c.pos+c.dir*c.speed*c.rate*dt)%c.period;if(c.pos<0)c.pos+=c.period;
        c.el.style.transform="translate3d(0,"+(-c.pos).toFixed(2)+"px,0)";
      });
      if(fine&&wide.matches&&!reduced){cx+=(mx-cx)*.05;cy+=(my-cy)*.05;   // the wall leans a little toward the cursor
        inn.style.transform="perspective(1500px) rotateY("+(-15+cx*5).toFixed(2)+"deg) rotateX("+(7-cy*4).toFixed(2)+"deg) rotateZ(5deg)"}
      else if(inn.style.transform)inn.style.transform="";
    });
  }

  /* ---------- 3. Reel ring ---------- */
  function ring(){
    box.className="hl-ring";box.tabIndex=0;box.setAttribute("role","group");box.setAttribute("aria-roledescription","carousel");box.setAttribute("aria-label","Our reels. Drag, or use the left and right arrow keys.");
    box.innerHTML='<div class="hl-ring-glow"></div><div class="hl-ring-stage"><div class="hl-ring-tilt"><div class="hl-ring-spin"></div></div></div><div class="hl-ring-ui"><button type="button" class="hl-ring-arrow prev" aria-label="Previous reel">‹</button><div class="hl-ring-cap"><b></b><span></span><i><em></em></i></div><button type="button" class="hl-ring-arrow next" aria-label="Next reel">›</button></div>';
    var stage=box.querySelector(".hl-ring-stage"),tilt=box.querySelector(".hl-ring-tilt"),spin=box.querySelector(".hl-ring-spin"),capB=box.querySelector(".hl-ring-cap b"),capS=box.querySelector(".hl-ring-cap span"),prg=box.querySelector(".hl-ring-cap em"),
        STEP=360/N,AUTO=4.6,R=480,K=.12,rot=0,target=0,shown=1e9,settled=false,front=-1,drag=null,free=false,wt=0,prog=0,hold=0,hover=false,cx=0,cy=0;
    var cards=REELS.map(function(r,i){var c=el("div","hl-rc",'<img src="'+poster(i)+'" alt="" decoding="async" draggable="false"><span class="hl-play"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg></span>');c.dataset.i=i;c.style.setProperty("--a",i*STEP+"deg");spin.appendChild(c);return c});
    function size(){var w=cards[0].offsetWidth;if(!w)return;R=w/2/Math.tan(Math.PI/N)+w*.07+8;box.style.setProperty("--r",R.toFixed(1)+"px");K=180/(Math.PI*R);shown=1e9}
    size();addEventListener("resize",size);addEventListener("load",size);
    function idx(){return((Math.round(-target/STEP)%N)+N)%N}
    function step(d){target=Math.round(target/STEP)*STEP-d*STEP;prog=0}
    function goTo(i){var d=((i+target/STEP)%N+N)%N;if(d>N/2)d-=N;step(d)}
    var glow=box.querySelector(".hl-ring-glow"),tone={},cv=document.createElement("canvas");cv.width=cv.height=8;
    function colour(i){
      if(tone[i]){glow.style.color=tone[i];return}
      var im=cards[i].querySelector("img");if(!im.complete||!im.naturalWidth)return;
      try{var g=cv.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0,8,8);var d=g.getImageData(0,0,8,8).data,r=0,gr=0,b=0,n=0,k,w;
        for(k=0;k<d.length;k+=4){w=Math.max(d[k],d[k+1],d[k+2])-Math.min(d[k],d[k+1],d[k+2])+12;r+=d[k]*w;gr+=d[k+1]*w;b+=d[k+2]*w;n+=w}   // colourful pixels count for more
        glow.style.color=tone[i]="rgb("+Math.round(r/n)+","+Math.round(gr/n)+","+Math.round(b/n)+")"}catch(_){}
    }
    function arrive(){front=idx();capB.textContent=REELS[front][1];capS.textContent=REELS[front][2]+" · "+(front+1)+" / "+N;live(cards[front]);colour(front)}
    function depart(){unlive(cards[front]);prog=0}
    function rest(){hold=performance.now()+6000}
    stage.addEventListener("pointerdown",function(e){if(e.button)return;drag={id:e.pointerId,x:e.clientX,rot:rot,moved:false,lx:e.clientX,lt:e.timeStamp,v:0,card:e.target.closest(".hl-rc")};
      if(e.pointerType==="mouse")try{stage.setPointerCapture(e.pointerId)}catch(_){}});
    stage.addEventListener("pointermove",function(e){
      if(!drag||e.pointerId!==drag.id)return;var dx=e.clientX-drag.x;
      if(!drag.moved){if(Math.abs(dx)<7)return;drag.moved=true;box.classList.add("dragging")}
      var d=e.timeStamp-drag.lt;if(d>0){drag.v=.7*drag.v+.3*(e.clientX-drag.lx)/d;drag.lx=e.clientX;drag.lt=e.timeStamp}
      rot=target=drag.rot+dx*K;
    });
    function end(e){
      if(!drag||e.pointerId!==drag.id)return;var d=drag;drag=null;box.classList.remove("dragging");rest();
      if(!d.moved){if(e.type==="pointerup"&&d.card){var i=+d.card.dataset.i,a=Math.abs(((i*STEP+rot)%360+540)%360-180);if(a<STEP/2){target=Math.round(rot/STEP)*STEP;openReel(i,d.card)}else goTo(i)}return}
      target=Math.round((rot+d.v*K*240)/STEP)*STEP;   // a flick carries on for about a quarter of a second, then lands on a reel
    }
    stage.addEventListener("pointerup",end);stage.addEventListener("pointercancel",end);
    stage.addEventListener("wheel",function(e){if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();free=true;rot=target=rot-e.deltaX*K*.5;rest();
      clearTimeout(wt);wt=setTimeout(function(){free=false;target=Math.round(rot/STEP)*STEP},140)},{passive:false});
    box.addEventListener("click",function(e){var a=e.target.closest(".hl-ring-arrow");if(a){step(a.classList.contains("next")?1:-1);rest()}});
    box.addEventListener("keydown",function(e){
      if(e.key==="ArrowRight"){step(1);rest()}else if(e.key==="ArrowLeft"){step(-1);rest()}
      else if((e.key==="Enter"||e.key===" ")&&e.target===box){e.preventDefault();openReel(idx(),cards[idx()])}});
    if(fine){box.addEventListener("pointerenter",function(){hover=true});box.addEventListener("pointerleave",function(){hover=false})}
    loops.push(function(dt){
      if(!box.offsetParent)return;
      if(!drag&&!free){var d=target-rot;rot+=d*(1-Math.exp(-dt*(reduced?60:6.5)));if(Math.abs(d)<.02)rot=target}
      if(Math.abs(rot-shown)>.004){shown=rot;spin.style.transform="translateZ("+(-R).toFixed(1)+"px) rotateY("+rot.toFixed(3)+"deg)";
        for(var i=0;i<N;i++){var a=Math.abs(((i*STEP+rot)%360+540)%360-180),st=cards[i].style;
          if(a>84)st.visibility="hidden";else{st.visibility="visible";st.opacity=(1-Math.pow(a/84,1.5)*.86).toFixed(3)}}}
      var still=!drag&&!free&&Math.abs(target-rot)<.3;
      if(still&&!settled){settled=true;arrive()}else if(!still&&settled){settled=false;depart()}
      if(settled&&!reduced&&!hover&&performance.now()>hold){prog+=dt/AUTO;if(prog>=1)step(1)}   // moves on by itself
      prg.style.transform="scaleX("+Math.min(prog,1).toFixed(3)+")";
      if(fine&&wide.matches&&!reduced){cx+=(mx-cx)*.05;cy+=(my-cy)*.05;tilt.style.transform="rotateX("+(-5-cy*3).toFixed(2)+"deg) rotateY("+(cx*3).toFixed(2)+"deg)"}
    });
  }

  /* ---------- 4. Reels in the title ---------- */
  function inTitle(){
    var spans=title.querySelectorAll(".line > span"),pills=[],next=2,turn=0,peeking=false;
    function pill(k,i,lead){
      var b=el("button","hl-pill"+(lead?" lead":""),'<img alt="" draggable="false"><img alt="" class="out" draggable="false">');
      b.type="button";b.style.setProperty("--k",k);b.setAttribute("aria-label","Play one of our reels");
      var p={el:b,i:-1,imgs:b.querySelectorAll("img"),top:1,v:vid()};b.appendChild(p.v);
      p.v.addEventListener("playing",function(){b.classList.add("live")});
      b.addEventListener("click",function(){openReel(p.i,b)});p.imgs[0].src=poster(i);p.i=i;p.top=0;return p;
    }
    function stop(p){p.el.classList.remove("live");p.v.pause()}
    function set(p,i){p.i=i;p.top=1-p.top;p.imgs[p.top].src=poster(i);p.imgs[p.top].classList.remove("out");p.imgs[1-p.top].classList.add("out");
      pills.forEach(stop);if(!wide.matches)return;   // one small reel plays at a time; below 1200px the swipe row has the only video
      p.el.classList.remove("live");p.v.src=clip(i);if(awake()&&!peeking)play(p.v)}
    if(spans.length>2){
      pills.push(pill(0,0,false));spans[0].appendChild(pills[0].el);                       // Your brand's (reel)
      pills.push(pill(1,1,true));spans[2].insertBefore(pills[1].el,spans[2].firstChild);   // (reel) moment starts here.
      setTimeout(function(){set(pills[0],pills[0].i)},1500);
      setInterval(function(){if(!awake()||peeking)return;var p=pills[++turn%pills.length];set(p,next);next=(next+1)%N},3400);
    }
    // desktop: hovering a small reel shows it properly, beside the cursor
    if(fine){
      var peek=el("div","hl-peek",'<video muted loop playsinline></video><span></span>'),pv=peek.firstChild,px=0,py=0,tx=0,ty=0,on=false;
      document.body.appendChild(peek);
      pills.forEach(function(p){
        p.el.addEventListener("pointerenter",function(e){on=peeking=true;pills.forEach(stop);pv.poster=poster(p.i);pv.src=clip(p.i);play(pv);peek.lastChild.textContent=REELS[p.i][1]+" · "+REELS[p.i][2];px=tx=e.clientX;py=ty=e.clientY;peek.classList.add("on")});
        p.el.addEventListener("pointermove",function(e){tx=e.clientX;ty=e.clientY});
        p.el.addEventListener("pointerleave",function(){on=peeking=false;peek.classList.remove("on");pv.pause()});
      });
      loops.push(function(){if(!on)return;px+=(tx-px)*.16;py+=(ty-py)*.16;var w=peek.offsetWidth,h=peek.offsetHeight,
        x=Math.min(Math.max(px+w*.62,w/2+12),innerWidth-w/2-12),y=Math.min(Math.max(py+h*.42,h/2+12),innerHeight-h/2-12);
        peek.style.transform="translate("+(x-w/2).toFixed(1)+"px,"+(y-h/2).toFixed(1)+"px)"});
    }
    // desktop: reel covers pop up along the cursor's path, behind the words; when the mouse rests they pop up by themselves on the right
    if(fine&&!reduced&&window.gsap){
      var layer=el("div","hl-trail"),lx=null,ly=0,k=4,moved=0,spot=0,SPOTS=[[.66,.3],[.86,.52],[.72,.68],[.9,.24],[.6,.56],[.8,.36]];
      hero.insertBefore(layer,hero.firstChild);
      var pop=function(x,y,dir,stay){
        var im=el("img");im.alt="";im.src=poster(k=(k+1)%N);layer.appendChild(im);
        gsap.set(im,{x:x,y:y,xPercent:-50,yPercent:-50});
        gsap.fromTo(im,{scale:.2,opacity:0,rotation:Math.random()*14-7},{scale:1,opacity:1,duration:.45,ease:"back.out(2)"});
        gsap.to(im,{y:y+70,rotation:"+="+dir*8,opacity:0,scale:.9,duration:.6,delay:stay,ease:"power2.in",onComplete:function(){im.remove()}});
      };
      hero.addEventListener("pointermove",function(e){
        if(!wide.matches||busy)return;var r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;moved=performance.now();
        if(lx===null){lx=x;ly=y;return}
        if(Math.hypot(x-lx,y-ly)<Math.max(150,innerWidth/9))return;
        var dir=x>lx?1:-1;lx=x;ly=y;if(e.target.closest("h1,a,button,nav,.hero-stats,.hero-sub p"))return;pop(x,y,dir,.75);
      });
      setInterval(function(){if(!awake()||!wide.matches||performance.now()-moved<2600)return;var p=SPOTS[spot++%SPOTS.length];pop(hero.clientWidth*p[0],hero.clientHeight*p[1],spot%2?1:-1,1.5)},1900);
    }
    // phones and tablets: a row of reels under the button that drifts sideways and can be swiped
    box.className="hl-strip";box.innerHTML='<div class="hl-strip-in"></div>';
    var inn=box.firstChild,pos=0,period=0,vel=0,hold=0,drag=null;
    for(var rep=0;rep<2;rep++)for(var i=0;i<N;i++)inn.appendChild(card(i,rep));
    function size(){period=(inn.scrollWidth+10)/2}
    size();addEventListener("resize",size);addEventListener("load",size);spotlight(inn,box,3000);
    box.style.touchAction="pan-y pinch-zoom";
    box.addEventListener("pointerdown",function(e){if(e.button)return;drag={id:e.pointerId,x:e.clientX,pos:pos,moved:false,lx:e.clientX,lt:e.timeStamp,v:0,card:e.target.closest(".hl-card")}});
    box.addEventListener("pointermove",function(e){
      if(!drag||e.pointerId!==drag.id)return;var dx=e.clientX-drag.x;
      if(!drag.moved){if(Math.abs(dx)<7)return;drag.moved=true}
      var d=e.timeStamp-drag.lt;if(d>0){drag.v=.7*drag.v+.3*(e.clientX-drag.lx)/d;drag.lx=e.clientX;drag.lt=e.timeStamp}
      pos=drag.pos-dx;
    });
    function end(e){if(!drag||e.pointerId!==drag.id)return;var d=drag;drag=null;hold=performance.now()+2500;
      if(d.moved)vel=d.v*1000;else if(e.type==="pointerup"&&d.card)openReel(+d.card.dataset.i,d.card)}
    box.addEventListener("pointerup",end);box.addEventListener("pointercancel",end);
    loops.push(function(dt){
      if(!box.offsetParent||!period)return;
      if(!drag){if(Math.abs(vel)>6){pos-=vel*dt;vel*=Math.exp(-dt*3.2)}else if(!reduced&&performance.now()>hold)pos+=(26+boost*30)*dt}
      pos=((pos%period)+period)%period;inn.style.transform="translate3d("+(-pos).toFixed(1)+"px,0,0)";
    });
  }

  [0,0,wall,ring,inTitle][H]();
})();
