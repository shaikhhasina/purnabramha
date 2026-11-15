var IMG={"images/products/almond-bottle.webp": "images/products/almond-bottle.webp", "images/products/mustard-bottle.webp": "images/products/mustard-bottle.webp", "images/products/coconut-bottle.webp": "images/products/coconut-bottle.webp", "images/products/safflower-bottle.webp": "images/products/safflower-bottle.webp", "images/products/flaxseed-bottle.webp": "images/products/flaxseed-bottle.webp", "images/products/groundnut-bottle.webp": "images/products/groundnut-bottle.webp", "images/products/sesame-bottle.webp": "images/products/sesame-bottle.webp", "images/products/walnut-bottle.webp": "images/products/walnut-bottle.webp", "images/ingredients/mustard.webp": "images/ingredients/mustard.webp", "images/ingredients/walnut.webp": "images/ingredients/walnut.webp", "images/ingredients/flaxseed.webp": "images/ingredients/flaxseed.webp", "images/ingredients/coconut.webp": "images/ingredients/coconut.webp", "images/ingredients/sesame.webp": "images/ingredients/sesame.webp", "images/ingredients/almond.webp": "images/ingredients/almond.webp", "images/ingredients/safflower.webp": "images/ingredients/safflower.webp", "images/ingredients/groundnut.webp": "images/ingredients/groundnut.webp"};
/* Purnabramha – scroll story, bottle carousel, product sheet, cart + WhatsApp checkout. No libraries. */
(function(){
"use strict";
var D=window.PB,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var root=document.documentElement,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 1. SCROLL STORY ---------- */
var story=$("#story"),stage=$("#stage"),steps=$$(".step",story),N=steps.length,cur=-1,ticking=false;
if(story&&!reduce){
  root.classList.add("story-on");
  var bar=$(".bar i",story);
  var frame=function(){
    ticking=false;
    var r=story.getBoundingClientRect(),span=Math.max(1,r.height-innerHeight);
    var p=Math.min(Math.max(-r.top/span,0),.9999),f=p*N,i=Math.floor(f),l=f-i;
    steps.forEach(function(s,j){
      var v=j<i?1:(j>i?0:l);
      if(s._v!==v){s._v=v;s.style.setProperty("--sp",v.toFixed(3))}
      if(j===i&&cur!==i){}
    });
    if(cur!==i){cur=i;steps.forEach(function(s,j){s.classList.toggle("on",j===i)})}
    stage.style.setProperty("--p",p.toFixed(3));
  };
  var req=function(){if(!ticking){ticking=true;requestAnimationFrame(frame)}};
  addEventListener("scroll",req,{passive:true});addEventListener("resize",req);addEventListener("orientationchange",req);
  frame();
}else{steps.forEach(function(s){s.classList.add("on")})}

/* ---------- 2. REVEALS + CAROUSEL ---------- */
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.2});
  $$(".rv,.card").forEach(function(el){io.observe(el)});
  var rail=$("#rail"),mid=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle("mid",e.intersectionRatio>.75)})},{root:rail,threshold:[.75]});
  $$(".card").forEach(function(c){mid.observe(c)});
}else{$$(".rv,.card").forEach(function(el){el.classList.add("in")})}
var railEl=$("#rail");
function slide(d){var c=$(".card",railEl);railEl.scrollBy({left:d*(c.offsetWidth+16),behavior:reduce?"auto":"smooth"})}
$("#prev").onclick=function(){slide(-1)};$("#next").onclick=function(){slide(1)};

/* ---------- 3. HELPERS ---------- */
function sz(ml){return ml>=1000?(ml/1000)+" L":ml+" ml"}
function rs(n){return "₹"+n.toLocaleString("en-IN")}
function price(id,ml){var s=D.oils[id].sizes.filter(function(x){return x.ml===ml})[0];return s?s.price:null}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var lockN=0;
function openD(d){if(d.showModal){d.showModal()}else{d.setAttribute("open","")}root.classList.add("lock")}
function closeD(d){if(d.close){d.close()}else{d.removeAttribute("open")}root.classList.remove("lock")}
$$("dialog").forEach(function(d){
  d.addEventListener("click",function(e){if(e.target===d||e.target.hasAttribute("data-close"))closeD(d)});
  d.addEventListener("close",function(){root.classList.remove("lock")});
});

/* ---------- 4. CART STATE ---------- */
var cart=[],oid="PB-"+Date.now().toString(36).toUpperCase().slice(-6),cust={name:"",area:""};
try{cart=JSON.parse(localStorage.getItem("pb_cart")||"[]").filter(function(i){return D.oils[i.id]&&i.qty>0});cust=JSON.parse(localStorage.getItem("pb_cust")||"{}")}catch(e){}
function save(){try{localStorage.setItem("pb_cart",JSON.stringify(cart))}catch(e){}}
function count(){return cart.reduce(function(a,i){return a+i.qty},0)}
function add(id,ml,q){
  var f=cart.filter(function(i){return i.id===id&&i.ml===ml})[0];
  if(f)f.qty=Math.min(f.qty+q,50);else cart.push({id:id,ml:ml,qty:q});
  save();badge();var b=$("#cartBtn");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump");
}
function badge(){$("#cartN").textContent=count()}
function total(){var t=0,all=true;cart.forEach(function(i){var p=price(i.id,i.ml);if(p==null)all=false;else t+=p*i.qty});return all?t:null}
function message(){
  var L=["Hello Purnabramha! 🙏 I'd like to place an order:",""];
  cart.forEach(function(i,k){var p=price(i.id,i.ml);L.push((k+1)+". "+D.oils[i.id].name+" Oil, "+sz(i.ml)+" x "+i.qty+(p!=null?" = "+rs(p*i.qty):""))});
  var t=total();L.push("","Total: "+(t!=null?rs(t):"to be confirmed"));
  if(cust.name)L.push("Name: "+cust.name);if(cust.area)L.push("Delivery area / pincode: "+cust.area);
  L.push("Order ID: "+oid,"","Please confirm availability and the delivery date.");return L.join("\n");
}
function waUrl(msg){return "https://wa.me/"+D.wa+(msg?"?text="+encodeURIComponent(msg):"")}
$("#waLink").href=waUrl("Hello Purnabramha! I have a question about your oils.");

/* ---------- 5. PRODUCT SHEET ---------- */
var sheet=$("#sheet"),pd=$("#pd");
function openProduct(id){
  var o=D.oils[id],sel=o.sizes[0].ml,q=1;
  pd.innerHTML="";pd.style.setProperty("--c",o.color);
  var vis=el("div","vis");vis.style.setProperty("--c",o.color);
  vis.innerHTML='<img class="b" src="'+IMG["images/products/"+id+"-bottle.webp"]+'" alt="'+o.name+' oil bottle" width="238" height="760"><img class="s" src="'+IMG["images/ingredients/"+id+".webp"]+'" alt="'+o.name+' seeds" width="720" height="503">';
  var h=el("h3",null,o.name+" Oil"),mr=el("p","mr",o.mr);mr.lang="mr";
  var d=el("p",null,o.desc),ch=el("div","chips",o.uses.map(function(u){return "<span>"+u+"</span>"}).join(""));
  var fs=el("fieldset","sizes");fs.innerHTML="<legend>Choose a size</legend>";
  o.sizes.forEach(function(s,k){
    var l=el("label");l.innerHTML='<input type="radio" name="sz" value="'+s.ml+'"'+(k===0?" checked":"")+'><span>'+sz(s.ml)+'<small>'+(s.price!=null?rs(s.price):"Price on WhatsApp")+'</small></span>';
    l.firstChild.onchange=function(){sel=s.ml;upd()};fs.appendChild(l)});
  var buy=el("div","buy"),qty=el("div","qty",'<button type="button" aria-label="Less">−</button><b aria-live="polite">1</b><button type="button" aria-label="More">+</button>'),btn=el("button","btn",""),
      qb=$$("button",qty),qn=$("b",qty);btn.type="button";
  function upd(){qn.textContent=q;var p=price(id,sel);btn.textContent="Add to cart"+(p!=null?" · "+rs(p*q):"")}
  qb[0].onclick=function(){q=Math.max(1,q-1);upd()};qb[1].onclick=function(){q=Math.min(20,q+1);upd()};
  btn.onclick=function(){add(id,sel,q);closeD(sheet);toast(q+" × "+o.name+" Oil, "+sz(sel)+" added")};
  upd();buy.appendChild(qty);buy.appendChild(btn);
  [vis,h,mr,d,ch,fs,buy].forEach(function(n){pd.appendChild(n)});
  openD(sheet);var f=$("input:checked",sheet);if(f)f.focus({preventScroll:true});
}
$$(".card").forEach(function(c){c.addEventListener("click",function(){openProduct(c.dataset.oil)})});

/* ---------- 6. CART DRAWER ---------- */
var cdlg=$("#cartDlg"),cin=$("#cartIn");
function renderCart(){
  cin.innerHTML="";cin.appendChild(el("h3",null,"Your cart"));
  if(!cart.length){cin.appendChild(el("p","empty","Your cart is empty. Pick an oil to start."));var b=el("button","btn full","Browse oils");b.type="button";b.onclick=function(){closeD(cdlg);location.hash="#oils"};cin.appendChild(b);return}
  var ul=el("ul","items");
  cart.forEach(function(i,k){
    var o=D.oils[i.id],p=price(i.id,i.ml),li=el("li");
    li.innerHTML='<img src="'+IMG["images/products/"+i.id+"-bottle.webp"]+'" alt="" width="40" height="62"><div><b>'+o.name+' Oil</b><small>'+sz(i.ml)+(p!=null?" · "+rs(p):"")+'</small></div><div class="rt"><div class="qty"><button type="button" aria-label="Less">−</button><b>'+i.qty+'</b><button type="button" aria-label="More">+</button></div><button class="rm" type="button">Remove</button></div>';
    var bs=$$(".qty button",li);
    bs[0].onclick=function(){i.qty--;if(i.qty<1)cart.splice(k,1);save();badge();renderCart()};
    bs[1].onclick=function(){i.qty=Math.min(50,i.qty+1);save();badge();renderCart()};
    $(".rm",li).onclick=function(){cart.splice(k,1);save();badge();renderCart()};
    ul.appendChild(li)});
  cin.appendChild(ul);
  var f=el("div",null,'<label>Your name (optional)<input id="cName" autocomplete="name" value=""></label><label>Delivery area / pincode (optional)<input id="cArea" autocomplete="postal-code" value=""></label>');
  f.style.display="grid";f.style.gap="10px";cin.appendChild(f);
  $("#cName").value=cust.name||"";$("#cArea").value=cust.area||"";
  var t=total(),tot=el("div","tot","<span>Total</span><span>"+(t!=null?rs(t):"To be confirmed")+"</span>");cin.appendChild(tot);
  var a=el("a","btn wa full","Order on WhatsApp");a.target="_blank";a.rel="noopener";cin.appendChild(a);
  cin.appendChild(el("p","note","This opens WhatsApp with your order ready to send. We confirm availability, price and delivery date there."));
  function link(){cust.name=$("#cName").value.trim();cust.area=$("#cArea").value.trim();try{localStorage.setItem("pb_cust",JSON.stringify(cust))}catch(e){}a.href=waUrl(message())}
  $("#cName").oninput=link;$("#cArea").oninput=link;link();
}
$("#cartBtn").onclick=function(){renderCart();openD(cdlg)};


/* ---------- 6b. SECTION 2: OIL SHOWCASE ---------- */
(function(){
  var sec=$("#showcase"),st=$("#sstage");if(!sec||reduce)return;
  var ids=D.order,M=ids.length,cur=-1,tk=false,layers=[],btns=[],drops=[],nm=$("#sname"),zs=$("#ssize"),buy=$("#sbuy"),nv=$("#snav");
  function P(id){return ''+IMG["images/products/"+id+"-bottle.webp"]+''}
  function S(id){return ''+IMG["images/ingredients/"+id+".webp"]+''}
  ids.forEach(function(id,i){
    var o=D.oils[id],w=el("div","sword",o.name),g=el("div","sing"),b=el("div","sgrp");
    w.style.color=o.color;w.setAttribute("aria-hidden","true");
    g.innerHTML='<img src="'+S(id)+'" alt="" width="720" height="503" loading="lazy">';
    b.innerHTML='<img src="'+P(id)+'" alt="'+o.name+' oil bottle" width="238" height="760" loading="lazy">';
    st.insertBefore(w,st.firstChild);st.insertBefore(g,st.firstChild);st.insertBefore(b,st.firstChild);layers.push([w,g,b]);
    var n=el("button",null,o.name);n.type="button";
    n.onclick=function(){var r=sec.getBoundingClientRect(),top=scrollY+r.top;scrollTo({top:top+(i+.5)/M*(sec.offsetHeight-innerHeight),behavior:reduce?"auto":"smooth"})};
    nv.appendChild(n);btns.push(n)});
  for(var k=0;k<7;k++){var d=el("i","sdrop");d.style.left=(8+k*13)+"%";st.appendChild(d);drops.push(d)}
  function set(i){
    if(i===cur)return;cur=i;var id=ids[i],o=D.oils[id];st.style.setProperty("--oil",o.color);
    layers.forEach(function(a,j){a.forEach(function(e){e.classList.toggle("on",j===i)})});
    btns.forEach(function(b,j){b.setAttribute("aria-current",j===i)});var ab=btns[i];nv.scrollTo({left:ab.offsetLeft-nv.clientWidth/2+ab.offsetWidth/2,behavior:"auto"});
    nm.textContent=o.name+" Oil";zs.textContent=o.sizes.map(function(s){return sz(s.ml)}).join("  ·  ");
    buy.onclick=function(){openProduct(id)};
  }
  function fr(){
    tk=false;var r=sec.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;
    var span=Math.max(1,r.height-innerHeight),p=Math.min(Math.max(-r.top/span,0),.999),f=p*M,i=Math.floor(f),l=f-i;
    set(i);
    st.style.setProperty("--rot",((l-.5)*10)+"deg");st.style.setProperty("--ir",((l-.5)*36)+"deg");st.style.setProperty("--bob",(Math.sin(l*Math.PI)*-16)+"px");
    drops.forEach(function(d,k){var q=(p*M*1.4+k/7)%1;d.style.top=(q*115-8)+"vh";d.style.opacity=.1+.5*Math.sin(q*Math.PI)});
  }
  function rq(){if(!tk){tk=true;requestAnimationFrame(fr)}}
  addEventListener("scroll",rq,{passive:true});addEventListener("resize",rq);set(0);fr();
})();

/* ---------- 7. TOAST + MUSIC ---------- */
var tt,toastEl=$("#toast");
function toast(m){$("#toastT").textContent=m;toastEl.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){toastEl.classList.remove("show")},3800)}
$("#toastB").onclick=function(){toastEl.classList.remove("show");$("#cartBtn").click()};
var mb=$("#music"),au=$("#bgm");
if(D.music){mb.classList.add("show");mb.onclick=function(){
  if(au.paused){au.play().then(function(){mb.setAttribute("aria-pressed","true");mb.style.background="var(--gold)"}).catch(function(){})}
  else{au.pause();mb.setAttribute("aria-pressed","false");mb.style.background=""}}}
badge();
})();
