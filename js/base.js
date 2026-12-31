gsap.registerPlugin(ScrollTrigger);const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches,fine=window.matchMedia("(pointer: fine)").matches,PRELOADER_SEEN_KEY="usmoment_preloader_seen";function introAnim(){gsap.to(".hero h1 .line span",{y:"0%",duration:1.1,stagger:document.querySelectorAll(".hero h1 .line span").length>6?{amount:1.2}:.12,ease:"power4.out",onComplete:function(){document.querySelectorAll(".hero h1 .line").forEach(function(l){l.style.overflow="visible"})}}),gsap.fromTo(".hero-sub",{opacity:0,y:20},{opacity:1,y:0,duration:1,delay:.5,ease:"power3.out"}),gsap.fromTo(".hero-orbit",{opacity:0},{opacity:1,duration:1,delay:.7}),heroStatsAnim()}function heroStatsAnim(){const e=document.querySelectorAll(".hero-stats .stat");if(!e.length)return;gsap.fromTo(e,{opacity:0,y:18},{opacity:1,y:0,duration:.8,delay:.7,stagger:.08,ease:"power3.out"}),e.forEach(t=>{const r=t.querySelector("b");if(!r)return;const o=+r.dataset.target,a=r.dataset.suf;let s={v:0};gsap.to(s,{v:o,duration:1.6,delay:.8,ease:"power2.out",onUpdate:()=>{r.textContent=Math.floor(s.v)+a}})})}(function(){const e=document.querySelector("header.nav"),t=document.querySelector(".logo-fixed");let r=window.scrollY,o=!1;function a(){const s=window.scrollY;s<80?(e.classList.add("nav-top"),e.classList.remove("nav-hidden"),t&&t.classList.remove("nav-hidden")):(e.classList.remove("nav-top"),s>r+4?(e.classList.add("nav-hidden"),menuOverlay.classList.remove("open"),t&&t.classList.add("nav-hidden")):s<r-4&&(e.classList.remove("nav-hidden"),t&&t.classList.remove("nav-hidden"))),r=s,o=!1}window.addEventListener("scroll",()=>{o||(requestAnimationFrame(a),o=!0)}),a()})(),function(){const e=document.getElementById("cursor");if(!e)return;const t=["#C2F700","#ff59c4","#f3f1e8","#3245f5"];document.addEventListener("mousemove",o=>{e.style.left=o.clientX+"px",e.style.top=o.clientY+"px",!1&&r(o.clientX,o.clientY)}),document.addEventListener("mousedown",()=>{e.style.width="22px",e.style.height="22px"}),document.addEventListener("mouseup",()=>{e.style.width="14px",e.style.height="14px"});function r(o,a){const s=document.createElement("div");s.className="sparkle";const n=Math.random()*9+4;s.style.cssText=`width:${n}px;height:${n}px;left:${o-n/2}px;top:${a-n/2}px;background:${t[Math.floor(Math.random()*t.length)]};box-shadow:0 0 ${n*2.5}px currentColor;--tx:${(Math.random()-.5)*70}px;--ty:${(Math.random()-.5)*70}px`,document.body.appendChild(s),setTimeout(()=>s.remove(),700)}}(),document.querySelectorAll(".magnetic").forEach(e=>{e.addEventListener("mousemove",t=>{const r=e.getBoundingClientRect(),o=t.clientX-r.left-r.width/2,a=t.clientY-r.top-r.height/2;gsap.to(e,{x:o*.3,y:a*.4,duration:.4,ease:"power3.out"})}),e.addEventListener("mouseleave",()=>gsap.to(e,{x:0,y:0,duration:.6,ease:"elastic.out(1,0.4)"}))}),document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll(".svc-card").forEach(e=>{e.addEventListener("mousemove",t=>{const r=e.getBoundingClientRect(),o=(t.clientX-r.left)/r.width-.5,a=(t.clientY-r.top)/r.height-.5;gsap.to(e,{rotateX:a*-8,rotateY:o*10,duration:.4,ease:"power2.out",transformPerspective:800})}),e.addEventListener("mouseleave",()=>gsap.to(e,{rotateX:0,rotateY:0,duration:.6,ease:"power3.out"}))})});const menuBtn=document.getElementById("menuBtn"),menuOverlay=document.getElementById("menu-overlay");menuBtn.addEventListener("click",()=>{menuOverlay.classList.toggle("open"),menuBtn.querySelectorAll("span")[0].style.transform=menuOverlay.classList.contains("open")?"rotate(45deg) translateY(2.5px)":"",menuBtn.querySelectorAll("span")[1].style.transform=menuOverlay.classList.contains("open")?"rotate(-45deg) translateY(-2.5px)":""});const menuClose=document.getElementById("menuClose");menuClose&&menuClose.addEventListener("click",()=>{menuOverlay.classList.remove("open"),menuBtn.querySelectorAll("span")[0].style.transform="",menuBtn.querySelectorAll("span")[1].style.transform=""}),gsap.utils.toArray(".reveal").forEach(e=>{gsap.fromTo(e,{opacity:0,y:36},{opacity:1,y:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 88%"}})}),gsap.utils.toArray(".svc-card").forEach((e,t)=>{gsap.fromTo(e,{opacity:0,y:30},{opacity:1,y:0,duration:.8,delay:t%4*.06,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 92%"}})}),gsap.utils.toArray(".work-item").forEach((e,t)=>{gsap.fromTo(e,{opacity:0,x:-24},{opacity:1,x:0,duration:.8,delay:t%5*.05,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 92%"}})}),gsap.utils.toArray(".process-row").forEach(e=>{gsap.fromTo(e,{opacity:0,y:24},{opacity:1,y:0,duration:.7,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 92%"}})}),gsap.utils.toArray(".team-card").forEach((e,t)=>{gsap.fromTo(e,{opacity:0,y:24},{opacity:1,y:0,duration:.7,delay:t%4*.06,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 92%"}})}),window.addEventListener("resize",()=>ScrollTrigger.refresh());

/* Stretchy trailing ring cursor (after unseen.co): a 1px ring follows the lime dot with a lag and
   squashes along its direction of travel, grows on links/buttons, tightens on press. Fine pointers only. */
(function(){var dot=document.getElementById("cursor");if(!dot||!matchMedia("(pointer:fine)").matches)return;
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches,ring=document.createElement("div"),c=document.createElement("span");
ring.className="cur-ring";c.className="cur-ring-c";ring.appendChild(c);document.body.appendChild(ring);
var mx=-100,my=-100,x=-100,y=-100,ang=0,st=0,big=0,bigT=0,down=0,seen=0,HOV="a,button,[role=button],label,select,.magnetic,.wwd-card,.fc-card,.fx3d,input[type=submit]";
addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY;if(!seen){x=mx;y=my;seen=1;ring.style.opacity=1}var t=e.target.closest&&e.target.closest(HOV);bigT=t?1:0;ring.classList.toggle("on",!!t)},{passive:true});
document.addEventListener("mouseleave",function(){ring.style.opacity=0;seen=0});
addEventListener("mousedown",function(){down=1});addEventListener("mouseup",function(){down=0});
(function tick(){var k=calm?1:.2,dx=(mx-x)*k,dy=(my-y)*k;x+=dx;y+=dy;var v=Math.hypot(dx,dy);
 if(!calm){var target=Math.min(v/28,.55);st+=(target-st)*.25;if(v>.6)ang=Math.atan2(dy,dx)*180/Math.PI}
 big+=(bigT-big)*.18;var sc=(1+big*.8)*(down?.75:1);
 ring.style.transform="translate3d("+x+"px,"+y+"px,0)";
 c.style.transform="translate(-50%,-50%) rotate("+ang+"deg) scale("+(sc*(1+st))+","+(sc*(1-st))+")";
 requestAnimationFrame(tick)})()})();

/* Loading screen (Nov 2026, client pick: liquid fill + reel window, no percentage).
   The logo is the loading bar: reel footage rises inside the letters like liquid with a lime wave on top,
   washes to cream, then the logo flies into the nav logo's spot and the overlay fades. */
function usmLoader(el,done){
 var mark=el.querySelector(".mark"),src="assets/brand/usmoment-logo.png",logo=new Image(),REELS=["DTQDNftCP7D","DUm40gWCFPH","DYeDiv1Mson","DaiQz4ATL69","DZsDUa7CMFY"].map(function(id){var i=new Image();i.src="assets/work-reels/"+id+".jpg";return i});
 if(!mark||reduced){gsap.to(el,{opacity:0,duration:.5,delay:.3,onComplete:done});return}
 var cv=document.createElement("canvas"),x=cv.getContext("2d"),off=document.createElement("canvas"),ox=off.getContext("2d"),dpr=Math.min(2,devicePixelRatio||1);
 var W=Math.min(innerWidth*.82,620),H=W*129/912,PAD=6;cv.style.cssText="display:block;width:"+W+"px;height:"+(H+PAD*2)+"px";cv.width=off.width=W*dpr;cv.height=off.height=(H+PAD*2)*dpr;x.scale(dpr,dpr);ox.scale(dpr,dpr);
 cv.setAttribute("role","img");cv.setAttribute("aria-label","Us Moment is loading");mark.innerHTML="";mark.appendChild(cv);
 var LOAD=1050,WASH=200,born=performance.now(),t0=0,fin=false; /* slow phone: skip up to 0.5s of the fill */
 function prog(t){var p=t/LOAD;p=p<.4?p*1.35:p<.6?.54+(p-.4)*.45:.63+(p-.6)*.925;return Math.min(1,Math.max(0,p))}
 function masked(draw){ox.save();ox.clearRect(0,0,W,H+PAD*2);draw(ox);ox.globalCompositeOperation="destination-in";ox.drawImage(logo,0,PAD,W,H);ox.restore();x.drawImage(off,0,0,W,H+PAD*2)}
 function frame(now){if(!t0)t0=Math.max(born,now-500);var t=now-t0,p=prog(t),tt=now/1000;x.clearRect(0,0,W,H+PAD*2);
  x.globalAlpha=.2;masked(function(c){c.fillStyle="#f3f1e8";c.fillRect(0,0,W,H+PAD*2)});x.globalAlpha=1;
  var level=PAD+H*(1-p),amp=4*(1-Math.max(0,(t-LOAD)/WASH)),im=REELS[Math.floor(now/150)%REELS.length];
  function wave(c){c.beginPath();c.moveTo(-10,H+PAD*2+4);for(var xx=-10;xx<=W+10;xx+=5)c.lineTo(xx,level+Math.sin(xx/26+tt*5)*amp+Math.sin(xx/10-tt*3)*amp*.4);c.lineTo(W+10,H+PAD*2+4);c.closePath()}
  masked(function(c){c.save();wave(c);c.clip();if(im.complete&&im.naturalWidth){var ih=W*im.naturalHeight/im.naturalWidth,pan=(now/35)%Math.max(1,ih-H);c.filter="brightness(1.45) saturate(1.35) contrast(1.05)";c.drawImage(im,0,PAD-pan,W,ih);c.filter="none";c.globalCompositeOperation="screen";c.fillStyle="rgba(50,69,245,.22)";c.fillRect(0,0,W,H+PAD*2);c.globalCompositeOperation="source-over"}else{c.fillStyle="#d7ff3d";c.fillRect(0,0,W,H+PAD*2)}
   var w=Math.min(1,Math.max(0,(t-LOAD)/WASH));if(w>0){c.globalAlpha=w;c.fillStyle="#f3f1e8";c.fillRect(0,0,W,H+PAD*2)}c.restore();
   if(t<LOAD){c.strokeStyle="#d7ff3d";c.lineWidth=2.5;c.beginPath();for(var xx=-10;xx<=W+10;xx+=5){var yy=level+Math.sin(xx/26+tt*5)*amp+Math.sin(xx/10-tt*3)*amp*.4;xx===-10?c.moveTo(xx,yy):c.lineTo(xx,yy)}c.stroke()}});
  if(t<LOAD+WASH)requestAnimationFrame(frame);else if(!fin){fin=true;fly()}}
 function fly(){var nav=document.querySelector(".logo-badge .logo-img"),r=cv.getBoundingClientRect(),n=nav&&nav.getBoundingClientRect();
  var tl=gsap.timeline({onComplete:done});
  if(n&&n.width){var s=n.width/r.width;tl.to(cv,{x:(n.left+n.width/2)-(r.left+r.width/2),y:(n.top+n.height/2)-(r.top+r.height/2),scale:s,duration:.75,ease:"power3.inOut"},.1)}
  tl.to(el,{backgroundColor:"rgba(19,26,94,0)",duration:.45,ease:"power1.out"},.45).to(cv,{opacity:0,duration:.15},.8)}
 logo.onload=function(){requestAnimationFrame(frame)};logo.onerror=function(){gsap.to(el,{opacity:0,duration:.5,onComplete:done})};logo.src=src;
}

/* Intro start (Dec 2026). Runs as soon as this file is ready and never waits for images or video. First visit in a
   session: usmLoader, about 2s, 3.5s at most. Later pages: straight in once the fonts are ready, 0.8s at most.
   On the home page it also waits for home.js, which splits the headline into letters and builds the hero numbers, and for the title font.
   If anything here fails or takes 6s, the "Intro failsafe" rules at the end of base.css clear the overlay instead. */
(function(){var el=document.getElementById("preloader"),root=document.documentElement,home=document.querySelector('script[src*="js/home.js"]'),left=home?2:1,over=false,seen=false;
 function part(){if(--left)return;if(el)el.style.display="none";root.classList.add("intro-on");introAnim()}
 function done(){if(!over){over=true;part()}}
 if(home){home.addEventListener("load",part);home.addEventListener("error",part);
     /* the big title also waits for its own font, 3.5s at most, or it would re-wrap in view on a slow connection */
     if(document.fonts&&document.fonts.load){left++;var ready=false,font=function(){if(!ready){ready=true;part()}};
      Promise.all([document.fonts.load("600 40px Fraunces"),document.fonts.load("italic 400 40px Fraunces")]).then(font,font);setTimeout(font,3500)}}
 if(!el||getComputedStyle(el).visibility==="hidden"){done();return}
 root.classList.add("js-on");
 setTimeout(function(){if(left>0){root.style.setProperty("--intro-wait","0s");root.classList.remove("js-on")}},6000);
 try{seen=!!sessionStorage.getItem(PRELOADER_SEEN_KEY);sessionStorage.setItem(PRELOADER_SEEN_KEY,"1")}catch(e){}
 if(seen){if(document.fonts&&document.fonts.ready)document.fonts.ready.then(done);setTimeout(done,800);return}
 setTimeout(done,3500);usmLoader(el,done)})();

/* Menu: masks for the words, their order, the blue edge, the circle centred on the real button, and the ✱ that hops to the option you
   click. The link opens as the ✱ lands (HOP ms). Styles: "Hamburger menu animation" in base.css. */
(function(){var HOP=440,edge=document.createElement("div"),star=document.createElement("b"),links=[].slice.call(menuOverlay.querySelectorAll(".menu-link")),home=menuOverlay.querySelector(".menu-link.active"),busy=false;
 edge.className="menu-edge";menuOverlay.before(edge);star.className="menu-star";star.setAttribute("aria-hidden","true");star.innerHTML="<i>\u2731</i>";
 links.forEach(function(a,i){a.style.setProperty("--i",i);var m=document.createElement("span"),t=document.createElement("i");m.className="mk";t.textContent=a.textContent;m.appendChild(t);a.replaceChildren(m)});
 if(home)menuOverlay.appendChild(star);
 function aim(){var r=menuBtn.getBoundingClientRect(),h=menuBtn.closest("header"),y=r.top-(h?h.getBoundingClientRect().top:0)+r.height/2;
  [edge,menuOverlay].forEach(function(e){e.style.setProperty("--mx",r.left+r.width/2+"px");e.style.setProperty("--my",y+"px")});if(home&&!busy)put(spot(home))}
 /* where the ✱ rests beside a word (layout position, so hover shifts and the rise-in don't matter) */
 function spot(a){var m=a.firstChild;return{x:a.offsetLeft+m.offsetLeft+m.offsetWidth+parseFloat(getComputedStyle(a).fontSize)*.2,y:a.offsetTop+m.offsetTop+m.offsetHeight*.52}}
 function put(p){star.style.left=p.x+"px";star.style.top=p.y+"px"}
 function reset(){busy=false;menuOverlay.classList.remove("open","picking");links.forEach(function(a){a.classList.remove("picked")});star.getAnimations({subtree:true}).forEach(function(n){n.cancel()});if(home)put(spot(home))}
 function hop(a){
  var from={x:star.offsetLeft,y:star.offsetTop+star.offsetHeight/2},shift=parseFloat(getComputedStyle(document.documentElement).fontSize)*1.3,to=spot(a),k=[],n=20,dx,dy,far,up,out,dir;
  if(home&&home.matches(":hover"))from.x+=shift;to.x+=shift;put(to);dx=from.x-to.x;dy=from.y-to.y;far=Math.hypot(dx,dy);dir=dy>0?-1:1;
  up=Math.min(90,26+far*.16);out=Math.min(110,far*.3); /* up and a little to the right, so it clears the words in between */
  for(var i=0;i<=n;i++){var t=i/n,e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,s=Math.sin(Math.PI*e);k.push({transform:"translate("+(dx*(1-e)+out*s)+"px,"+(dy*(1-e)-up*s)+"px) rotate("+dir*360*e+"deg) scale("+(1+.35*s)+")"})}
  star.animate(k,{duration:HOP});
  star.firstChild.animate([{transform:"none"},{transform:"scale(1.28,.72)",offset:.3},{transform:"scale(.9,1.14)",offset:.65},{transform:"none"}],{duration:300,delay:HOP-20,easing:"ease-out"});
 }
 links.forEach(function(a){a.addEventListener("click",function(e){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;
  if(reduced||!home||!star.animate){menuOverlay.classList.remove("open");return}
  e.preventDefault();if(busy)return;busy=true;
  var here=a.pathname.replace(/index\.html$/,"")===location.pathname.replace(/index\.html$/,"")&&a.search===location.search;
  if(!here){var l=document.createElement("link");l.rel="prefetch";l.href=a.href;document.head.appendChild(l)}
  a.classList.add("picked");menuOverlay.classList.add("picking");hop(a);
  setTimeout(function(){
   if(!here){location.href=a.href;setTimeout(reset,8000);return}
   /* already on this page: move behind the lime screen to the section, or to the top, then close the menu */
   history.pushState(null,"",a.href);var to=a.hash&&document.querySelector(a.hash);to?to.scrollIntoView({behavior:"instant"}):window.scrollTo({top:0,behavior:"instant"});
   menuOverlay.classList.remove("open");setTimeout(reset,700)
  },here?HOP+200:HOP+40)})});
 addEventListener("pageshow",function(e){if(e.persisted)reset()});
 aim();addEventListener("resize",aim);addEventListener("load",aim);if(document.fonts)document.fonts.ready.then(aim);menuBtn.addEventListener("click",aim)})();
