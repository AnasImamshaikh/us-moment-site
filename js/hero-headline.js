/* Headline switcher (Dec 31 2026, Anas is keeping it): the team's three hero headlines plus the original. Pill bottom-left, or
   ?headline=1|2|3|4. 3 is the default and is also the text in index.html (#heroTitle); the choice is remembered per browser.
   Loaded before home.js, which splits the letters. To remove it: this file, its script tag, .hero-aside in index.html, the
   usmHeroLetters hook in home.js and the "Headline switcher" rules in base.css. */
(function(){
  var t=document.getElementById("heroTitle"),aside=document.querySelector(".hero-aside");if(!t)return;
  function em(x){return'<em class="glitch" data-text="'+x+'">'+x+'</em>'}
  var H={
    1:["Great story",["Every great story","starts somewhere.","Here\u2019s your "+em("somewhere.")]],
    2:["Content help",["We heard you","needed "+em("content help"),"<small>(you\u2019re in the right place)</small>"]],
    3:["Main character",["Your brand\u2019s",em("main character"),"moment starts here."]],
    4:["Unforgettable",["We make brands",em("unforgettable.")]]
  },KEY="usm_headline",now=3;
  try{now=+localStorage.getItem(KEY)||3}catch(e){}
  now=+((location.search.match(/[?&]headline=([1-4])/)||[])[1]||now);if(!H[now])now=3;
  var pill=document.createElement("div");pill.className="pv-head";pill.setAttribute("role","group");pill.setAttribute("aria-label","Compare headlines");
  pill.innerHTML="<small>Headline</small>"+[1,2,3,4].map(function(n){return'<button type="button" data-h="'+n+'" aria-label="Headline '+n+": "+H[n][0]+'">'+n+"<span> "+H[n][0]+"</span></button>"}).join("");
  document.body.appendChild(pill);
  function put(n){now=n;t.dataset.h=n;t.innerHTML=H[n][1].map(function(l){return'<span class="line"><span>'+l+'</span></span>'}).join(" ");if(aside)aside.hidden=n!==3;
    pill.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.h===n)})}
  put(now);
  pill.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
    try{localStorage.setItem(KEY,b.dataset.h)}catch(_){}
    if(window.gsap)gsap.killTweensOf("#heroTitle .line span");put(+b.dataset.h);if(window.usmHeroLetters)usmHeroLetters();
    window.scrollTo({top:0,behavior:"smooth"});
    var s=t.querySelectorAll(".line span"),open=function(){t.querySelectorAll(".line").forEach(function(l){l.style.overflow="visible"})};
    if(window.gsap&&!matchMedia("(prefers-reduced-motion: reduce)").matches)gsap.to(s,{y:"0%",duration:.9,stagger:s.length>6?{amount:.7}:.1,ease:"power4.out",onComplete:open});
    else{s.forEach(function(x){x.style.transform="none"});open()}
  });
})();
