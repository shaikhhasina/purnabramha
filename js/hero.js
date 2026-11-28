(function(){
var hx=document.getElementById("hx"),D=window.PB;if(!hx||!D)return;
var root=document.documentElement,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var pre=document.getElementById("pre");
if(pre){var im=document.querySelector(".brand img");if(im)pre.querySelector("img").src=im.src;
 if(reduce)pre.remove();else setTimeout(function(){pre.classList.add("out");setTimeout(function(){pre.remove()},700)},1700)}
[].forEach.call(document.querySelectorAll(".story .step .no"),function(n,i){n.textContent=("0"+(i+1)).slice(-2)});
var g=D.oils.groundnut,ml=g.sizes[1].ml,chips=document.getElementById("hxChips"),wa=document.getElementById("hxWa");
function sz(m){return m>=1000?(m/1000)+" L":m+" ml"}
function link(){wa.href="https://wa.me/"+D.wa+"?text="+encodeURIComponent("Hello Purnabramha! I'd like to order Groundnut Oil, "+sz(ml)+".");wa.querySelector("span").textContent="Order "+sz(ml)+" on WhatsApp"}
g.sizes.forEach(function(s){var b=document.createElement("button");b.type="button";b.className="hx-chip";b.textContent=sz(s.ml);b.setAttribute("aria-pressed",s.ml===ml?"true":"false");
 b.onclick=function(){ml=s.ml;[].forEach.call(chips.children,function(c){c.setAttribute("aria-pressed",c===b?"true":"false")});link()};chips.appendChild(b)});
link();
var A=[18,53,36],B=[243,227,189],C0=[244,236,210],C1=[58,34,22];
function mix(a,b,t){return"rgb("+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join(",")+")"}
function cl(x){return Math.min(1,Math.max(0,x))}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
var bt=document.getElementById("hxBottle"),pn=document.getElementById("hxPanel"),hd=hx.querySelector(".hx-h"),fade=hx.querySelectorAll(".hx-h,.hx-sub,.hx-badge"),pods=hx.querySelector(".hx-pods"),tk=false;
var tabs=[].slice.call(document.querySelectorAll(".tabs a")),secs=tabs.map(function(a){return document.querySelector(a.getAttribute("href"))});
function frame(force){
 tk=false;var r=hx.getBoundingClientRect(),span=Math.max(1,r.height-innerHeight),p=force?1:cl(-r.top/span),W=innerWidth,H=innerHeight,d=W>=800;
 var t=ease(cl(p/.7)),mv=ease(cl(p/.8)),f=cl(p/.35),pa=cl((p-.45)/.3);
 hx.style.backgroundColor=mix(A,B,t);hx.style.setProperty("--bgo",1-t);bt.style.setProperty("--cap",ease(cl((p-.1)/.3)));hx.style.color=mix(C0,C1,t);
 [].forEach.call(fade,function(e){e.style.opacity=1-f});hd.style.transform="translateY("+(-50*f)+"px)";
 hx.style.setProperty("--sc",t);
 if(d){var bh=bt.offsetHeight||1,tg=Math.max(bh,Math.min(H*.8,900,(.701*W-pn.offsetWidth+20)/.847)),s=1+(tg/bh-1)*mv;bt.style.transformOrigin="50% 100%";
  bt.style.transform="translate("+(mv*W*.246)+"px,"+(-mv*H*.05)+"px) scale("+s+")"}
 else{bt.style.transformOrigin="50% 50%";bt.style.transform="translateY("+(-mv*H*.1)+"px) scale("+(1-.15*mv)+")"}
 pods.style.opacity=pa;
 pn.style.opacity=pa;pn.style.transform="translateY("+((1-pa)*40)+"px)";pn.style.pointerEvents=pa>.5?"auto":"none";
 root.classList.toggle("hx-on",r.bottom>60);
 var k=0;secs.forEach(function(e,i){if(e&&e.getBoundingClientRect().top<H*.4)k=i});
 tabs.forEach(function(a,i){a.classList.toggle("on",i===k)});
}
function req(){if(!tk){tk=true;requestAnimationFrame(function(){frame(false)})}}
if(reduce){hx.style.height="auto";hx.style.minHeight="100svh";frame(true);return}
addEventListener("scroll",req,{passive:true});addEventListener("resize",req);frame(false);
})();
