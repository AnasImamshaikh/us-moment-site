/* Home hero: Reel wall (Jan 1 2027). Anas picked it from four previews; it replaced the Reels phone (js/hero-reels.js, kept but not loaded).
   Our top 15 reels as columns of covers drifting past: tilted, on the right of the headline from 1200px up; a band under the button below that.
   ONE reel plays at a time (two videos at once halve the frame rate): the one under the mouse, otherwise one picked every 3 seconds.
   Click or tap a reel for the full-screen player: sound button where we have sound, previous / next, arrow keys, swipe, Esc.
   Keyboard: the wall is one tab stop; left / right pick a reel, Enter plays it.
   Fills the empty .hero-wall box in index.html. Styles: "Home hero: Reel wall" at the end of css/base.css.
   Clips: assets/work-reels/<id>.mp4 + .jpg on the wall (480px, 6s, silent), assets/hero-reels/<id>.mp4 in the player (576px, 8s, with sound). */
(function(){
  "use strict";
  if((document.documentElement.getAttribute("data-hero")||"2")!=="2")return;   // CLIENT DEMO: another render is picked in the hero switcher (js/hero-lab.js). Delete this line with the switcher
  var hero=document.getElementById("top"),title=document.getElementById("heroTitle");if(!hero||!title)return;
  var box=hero.querySelector(".hero-wall");if(!box){box=document.createElement("div");box.className="hero-wall";hero.insertBefore(box,hero.querySelector(".hero-ticker"))}
  var root=document.documentElement,
      reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,
      fine=matchMedia("(hover:hover) and (pointer:fine)").matches,
      wide=matchMedia("(min-width:1200px)"),mid=matchMedia("(min-width:560px) and (max-width:1199px)"),
      net=navigator.connection,
      lite=reduced||!!net&&(net.saveData||/2g|3g/.test(net.effectiveType||""));   // reduced motion, data saver or a very slow connection: no reel plays by itself
  // [reel id, brand, category, 1 = has an HD clip with sound in assets/hero-reels]. Order = order on the wall and in the player.
  var REELS=[
    ["DaiQz4ATL69","CEAT Specialty","Creator collab",1],["DL494kaJ1NF","The Croffle Guys","Social media",0],["DZsDUa7CMFY","Walters","Social media",1],
    ["Da0ENyZKsSA","POP UPI","Social & IPs",1],["DUm40gWCFPH","Bar Bank","Social & IPs",1],["DaVKgn6uMlQ","Siciliana","Social media",0],
    ["Dbs0OH0NQHu","Edit","Launch & GTM",1],["DbIu7BPINJp","Scalpe Pro","IP production",1],["DYeDiv1Mson","Elra","Meta ads",1],
    ["DTQDNftCP7D","Bar Stock Exchange","Social & IPs",1],["DZCJdNiogkB","Bar Bank","Social & IPs",0],["Dc0wu0xJAsK","Comart","IP production",1],
    ["DdtiijpI_Vg","Fossae","Social media",1],["DXWphGyk-aF","Launch film","Brand campaign",0],["DYe0j0UNqGb","Studio session","Creator collab",0]
  ],N=REELS.length,P="assets/work-reels/";
  function poster(i){return P+REELS[i][0]+".jpg"}
  function clip(i){return P+REELS[i][0]+".mp4"}
  function hd(i){return(REELS[i][3]?"assets/hero-reels/":P)+REELS[i][0]+".mp4"}
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
  function vid(){var v=document.createElement("video");v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.preload="auto";v.disablePictureInPicture=true;return v}
  function play(v){var p=v.play();if(p&&p.catch)p.catch(function(){})}

  var inView=true,busy=false,mx=0,my=0,lastT=0,boost=0,lastY=window.scrollY;
  if("IntersectionObserver" in window)new IntersectionObserver(function(e){inView=e[0].isIntersecting},{threshold:.04}).observe(hero);
  function awake(){return inView&&!document.hidden&&!busy}
  hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1});

  /* ---------- reel cards: the cover first, the clip only while a card is "live" ---------- */
  // the covers load at low priority: on a slow connection they must not hold up the fonts and scripts the loading screen is waiting for
  function card(i,dup){
    var b=el("button","hw-card",'<img src="'+poster(i)+'" alt="" decoding="async" draggable="false" fetchpriority="low"'+(dup?' loading="lazy"':"")+'><span class="hw-tag"><b>'+REELS[i][1]+"</b>"+REELS[i][2]+"</span>");
    b.type="button";b.dataset.i=i;b.tabIndex=-1;
    if(dup)b.setAttribute("aria-hidden","true");else b.setAttribute("aria-label","Play the "+REELS[i][1]+" reel");
    return b;
  }
  function live(c){if(!c||c._v)return;var v=vid();v.src=clip(+c.dataset.i);c._v=v;c.insertBefore(v,c.children[1]||null);c.classList.add("live");play(v)}
  function unlive(c){if(!c||!c._v)return;var v=c._v;c._v=null;c.classList.remove("live");v.style.opacity=0;setTimeout(function(){v.pause();v.removeAttribute("src");v.load();if(v.parentNode)v.parentNode.removeChild(v)},450)}

  /* ---------- full-screen player ---------- */
  var view=null,vI=0,vV=null,vBack=null,
      SND={off:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9.5l5 5M21 9.5l-5 5"/></svg>',on:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>'};
  function vSnd(){var b=view.querySelector(".hw-view-snd");b.innerHTML=vV.muted?SND.off:SND.on;b.setAttribute("aria-label",vV.muted?"Turn sound on":"Turn sound off")}
  function vFill(dir){
    var r=REELS[vI],c=view.querySelector(".hw-view-card");
    c.querySelector("b").textContent=r[1];c.querySelector("figcaption span").textContent=r[2];
    vV.poster=poster(vI);vV.src=hd(vI);if(!r[3])vV.muted=true;play(vV);
    view.querySelector(".hw-view-snd").hidden=!r[3];vSnd();
    if(dir&&window.gsap&&!reduced)gsap.fromTo(c,{x:dir*70,opacity:.35},{x:0,opacity:1,duration:.4,ease:"power3.out"});
  }
  function vStep(d){vI=(vI+d+N)%N;vFill(d)}
  function vKey(e){
    if(e.key==="Escape")closeReel();else if(e.key==="ArrowRight")vStep(1);else if(e.key==="ArrowLeft")vStep(-1);
    else if(e.key==="Tab"){   // Tab stays inside the player
      var f=[].filter.call(view.querySelectorAll("button"),function(b){return!b.hidden}),k=f.indexOf(document.activeElement);
      e.preventDefault();f[(k+(e.shiftKey?-1:1)+f.length)%f.length].focus()}
    else if(["PageDown","PageUp","ArrowDown","ArrowUp","Home","End"].indexOf(e.key)>-1||e.key===" "&&e.target.tagName!=="BUTTON")e.preventDefault();   // the page behind stays put
  }
  // from = the element the player grows out of, back = the element that gets keyboard focus again when it closes
  function openReel(i,from,back){
    if(view)return;vI=i;vBack=back||from||null;busy=true;
    [].forEach.call(hero.querySelectorAll("video"),function(v){v.pause()});   // the player has the only running video
    view=el("div","hw-view",'<div class="hw-view-bg"></div><figure class="hw-view-card"><video playsinline loop></video><figcaption><b></b><span></span></figcaption><button type="button" class="hw-view-snd"></button></figure><button type="button" class="hw-view-x" aria-label="Close">✕</button><button type="button" class="hw-view-nav prev" aria-label="Previous reel">‹</button><button type="button" class="hw-view-nav next" aria-label="Next reel">›</button>');
    view.setAttribute("role","dialog");view.setAttribute("aria-modal","true");view.setAttribute("aria-label","Reel player");
    document.body.appendChild(view);vV=view.querySelector("video");vV.muted=true;vFill(0);
    var c=view.querySelector(".hw-view-card"),sx=0,sy=0;
    requestAnimationFrame(function(){if(view)view.classList.add("on")});
    if(from&&window.gsap&&!reduced){var a=from.getBoundingClientRect(),b=c.getBoundingClientRect();
      gsap.fromTo(c,{x:a.left+a.width/2-(b.left+b.width/2),y:a.top+a.height/2-(b.top+b.height/2),scale:Math.max(a.width/b.width,.1),opacity:.5},{x:0,y:0,scale:1,opacity:1,duration:.6,ease:"power3.out"})}
    view.addEventListener("click",function(e){
      if(e.target.closest(".hw-view-snd")){vV.muted=!vV.muted;vSnd();return}
      if(e.target.closest(".prev"))return vStep(-1);if(e.target.closest(".next"))return vStep(1);
      if(e.target.closest(".hw-view-x")||!e.target.closest(".hw-view-card"))closeReel();
    });
    view.addEventListener("wheel",function(e){e.preventDefault()},{passive:false});
    view.addEventListener("touchmove",function(e){e.preventDefault()},{passive:false});
    view.addEventListener("pointerdown",function(e){sx=e.clientX;sy=e.clientY});
    view.addEventListener("pointerup",function(e){var dx=e.clientX-sx,dy=e.clientY-sy;if(e.pointerType==="mouse")return;
      if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy))vStep(dx<0?1:-1);else if(dy>90)closeReel()});   // swipe sideways = next / previous, swipe down = close
    document.addEventListener("keydown",vKey);view.querySelector(".hw-view-x").focus({preventScroll:true});
  }
  function closeReel(){
    if(!view)return;var v=view,c=v.querySelector(".hw-view-card");view=null;document.removeEventListener("keydown",vKey);
    v.classList.remove("on");vV.pause();
    function done(){if(v.parentNode)v.parentNode.removeChild(v);busy=false;[].forEach.call(hero.querySelectorAll(".live video"),play);if(vBack&&vBack.focus&&document.contains(vBack))vBack.focus({preventScroll:true})}
    if(window.gsap&&!reduced)gsap.to(c,{scale:.9,opacity:0,duration:.28,ease:"power2.in",onComplete:done});else done();
  }

  /* ---------- the wall ---------- */
  box.innerHTML='<div class="hw-fade"><div class="hw-in"></div></div>';
  box.tabIndex=0;box.setAttribute("role","group");box.setAttribute("aria-label","Our reels. The left and right arrow keys pick a reel, Enter plays it.");
  var inn=box.firstChild.firstChild,cols=[],spot=null,act=null,actCol=null,over=false,kI=-1,cx=0,cy=0;
  function colOf(c){for(var k=0;k<cols.length;k++)if(cols[k].el.contains(c))return cols[k];return null}
  function size(){cols.forEach(function(c){var g=parseFloat(getComputedStyle(c.el).rowGap)||0;c.period=(c.el.scrollHeight+g)/c.reps;if(c.pos<0)c.pos=c.period*c.phase})}
  // How many columns: 3 on phones and on desktop, 5 on tablets, and more when the band is wide but low, so that a whole reel still fits in it
  function plan(){
    if(wide.matches)return 3;
    var g=parseFloat(getComputedStyle(inn).columnGap)||10;
    return Math.max(mid.matches?5:3,Math.min(7,Math.ceil((inn.clientWidth+g)/(box.clientHeight*.41+g))));
  }
  // every column holds its reels at least twice, so it can loop without a gap
  function build(){
    var n=plan(),g=parseFloat(getComputedStyle(inn).columnGap)||10,ch=(inn.clientWidth-(n-1)*g)/n*16/9;
    unlive(spot);unlive(act);spot=act=actCol=null;inn.innerHTML="";inn.style.gridTemplateColumns="repeat("+n+",1fr)";cols=[];
    for(var c=0;c<n;c++){
      var col=el("div","hw-col"),ci=el("div","hw-col-in"),reps=Math.max(2,Math.ceil(inn.clientHeight/(Math.ceil((N-c)/n)*(ch+g)))+1);
      if(!(reps<9))reps=2;col.style.setProperty("--k",c);
      for(var rep=0;rep<reps;rep++)for(var i=c;i<N;i+=n)ci.appendChild(card(i,rep));
      col.appendChild(ci);inn.appendChild(col);
      cols.push({el:ci,reps:reps,dir:c%2?-1:1,speed:[24,30,20,28,22,26,21][c],phase:[0,.5,.25,.7,.4,.15,.6][c],pos:-1,rate:1,period:0,shift:0});
    }
    size();
  }
  function fit(){if(plan()!==cols.length)build();else size()}
  build();addEventListener("resize",fit);addEventListener("load",fit);

  // c = the reel under the mouse or picked with the keyboard (null = neither): it plays and its column stands still
  function take(c){
    if(c===act)return;unlive(act);act=c;actCol=null;
    if(c){if(spot&&spot!==c)unlive(spot);spot=null;actCol=colOf(c);live(c)}
  }
  // with nobody steering, one reel at a time plays by itself, so there is life on screens with no mouse
  function pick(){
    if(!awake()||!box.offsetParent)return;
    if(act){unlive(spot);spot=null;return}
    var r=box.getBoundingClientRect(),t=Math.max(r.top,0),b=Math.min(r.bottom,innerHeight),l=Math.max(r.left,0),rt=Math.min(r.right,innerWidth);
    var ok=[],best=null,most=.55;
    [].forEach.call(inn.querySelectorAll(".hw-card"),function(c){
      if(c===spot||c._v)return;var q=c.getBoundingClientRect(),v=(Math.min(q.bottom,b)-Math.max(q.top,t))/q.height;
      if((Math.min(q.right,rt)-Math.max(q.left,l))/q.width<.9)return;
      if(v>.82)ok.push(c);else if(v>most){most=v;best=c}});
    var c=ok.length?ok[Math.floor(Math.random()*ok.length)]:best;   // a reel that is fully in view; failing that (small screens, where the band only peeks in) the one that shows most
    if(!c)return;
    unlive(spot);spot=c;live(c);
  }
  // the wall comes in once the page intro starts; no clip loads before that, so the loading screen is not held up
  var gone=false;
  function go(){if(gone)return;gone=true;root.classList.add("hw-go");if(!lite){setTimeout(pick,1500);setInterval(pick,3000)}}
  if(root.classList.contains("intro-on"))go();
  else{var mo=new MutationObserver(function(){if(root.classList.contains("intro-on")){mo.disconnect();go()}});mo.observe(root,{attributes:true,attributeFilter:["class"]});setTimeout(go,6500)}

  if(fine){
    box.addEventListener("pointerenter",function(){over=true});
    box.addEventListener("pointerleave",function(){over=false;take(null)});
    box.addEventListener("pointerover",function(e){take(e.target.closest(".hw-card"))});
  }
  box.addEventListener("click",function(e){var c=e.target.closest(".hw-card");if(c)openReel(+c.dataset.i,c)});

  // keyboard: glide the picked reel to the middle of the wall. A column holds every reel more than once, so go for the nearest copy
  function off(x){var b=box.getBoundingClientRect(),r=x.getBoundingClientRect();return r.top+r.height/2-(Math.max(b.top,0)+Math.min(b.bottom,innerHeight))/2}
  function scale(c){return c.getBoundingClientRect().height/c.offsetHeight||1}
  function nearest(all){var best=all[0],j;for(j=1;j<all.length;j++)if(Math.abs(off(all[j]))<Math.abs(off(best)))best=all[j];return best}
  function copies(){return[].slice.call(inn.querySelectorAll('.hw-card[data-i="'+kI+'"]'))}
  function kPick(i){
    kI=(i%N+N)%N;var all=copies(),c=all.length&&nearest(all),k=c&&colOf(c);if(!k||!k.period)return;
    var d=off(c)/scale(c),p=k.pos+k.shift+d,j=all.indexOf(c);
    if(p<0&&all[j+1])c=all[j+1];else if(p>=k.period&&all[j-1])c=all[j-1];   // the column wraps on the way, so a neighbouring copy is the one that lands in the middle
    k.shift+=d;k.tries=0;take(c);
  }
  // the glide is over: make sure the copy in view is the one playing, and close the last gap (the tilt makes the first glide land a little short)
  function landed(k){
    if(k!==actCol||!act||+act.dataset.i!==kI||document.activeElement!==box)return;
    var c=nearest(copies()),o=off(c);take(c);if(Math.abs(o)>8&&k.tries++<3)k.shift+=o/scale(c);
  }
  function keyed(){try{return box.matches(":focus-visible")}catch(_){return true}}
  box.addEventListener("focus",function(){if(keyed())kPick(kI<0?(spot?+spot.dataset.i:0):kI)});
  box.addEventListener("blur",function(){if(!over)take(null)});
  box.addEventListener("keydown",function(e){
    if(e.target!==box)return;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();kPick(kI<0?0:kI+(e.key==="ArrowRight"?1:-1))}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();if(kI<0||!act)kPick(kI<0?0:kI);openReel(kI,act,box)}
  });

  requestAnimationFrame(function frame(t){
    requestAnimationFrame(frame);var dt=Math.min((t-lastT)/1000,.05);lastT=t;
    var y=window.scrollY;boost+=(Math.min(Math.abs(y-lastY)*.22,7)-boost)*.14;lastY=y;   // scrolling makes the reels rush for a moment
    if(!awake()||!box.offsetParent)return;
    cols.forEach(function(c){
      var want=reduced?0:(c===actCol?0:over?.3:1)+boost;c.rate+=(want-c.rate)*Math.min(1,dt*5);
      if(c.shift){var s=Math.abs(c.shift)<.5?c.shift:c.shift*Math.min(1,dt*9);c.pos+=s;c.shift-=s;c.land=!c.shift}
      c.pos=(c.pos+c.dir*c.speed*c.rate*dt)%c.period;if(c.pos<0)c.pos+=c.period;
      c.el.style.transform="translate3d(0,"+(-c.pos).toFixed(2)+"px,0)";
      if(c.land){c.land=false;landed(c)}
    });
    if(fine&&wide.matches&&!reduced){cx+=(mx-cx)*.05;cy+=(my-cy)*.05;   // the wall leans a little toward the cursor
      inn.style.transform="perspective(1500px) rotateY("+(-15+cx*5).toFixed(2)+"deg) rotateX("+(7-cy*4).toFixed(2)+"deg) rotateZ(5deg)"}
    else if(inn.style.transform)inn.style.transform="";
  });
})();
