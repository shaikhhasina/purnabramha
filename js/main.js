(function(){
var oils=[
 {
  "n": "Coconut",
  "c": "#f2ecd6",
  "s": "1000 ml",
  "i": "images/ingredients/coconut.webp",
  "b": [
   "images/products/coconut-bottle.webp"
  ]
 },
 {
  "n": "Groundnut",
  "c": "#e0a93a",
  "s": "1000 ml",
  "i": "images/ingredients/groundnut.webp",
  "b": [
   "images/products/groundnut-bottle.webp"
  ]
 },
 {
  "n": "Almond",
  "c": "#d9b27a",
  "s": "50 ml",
  "i": "images/ingredients/almond.webp",
  "b": [
   "images/products/almond-bottle.webp"
  ]
 },
 {
  "n": "Sesame",
  "c": "#e6cf8a",
  "s": "100 ml",
  "i": "images/ingredients/sesame.webp",
  "b": [
   "images/products/sesame-bottle.webp"
  ]
 },
 {
  "n": "Mustard",
  "c": "#c9a227",
  "s": "200 ml",
  "i": "images/ingredients/mustard.webp",
  "b": [
   "images/products/mustard-bottle.webp"
  ]
 },
 {
  "n": "Flaxseed",
  "c": "#d9862a",
  "s": "200 ml",
  "i": "images/ingredients/flaxseed.webp",
  "b": [
   "images/products/flaxseed-bottle.webp"
  ]
 },
 {
  "n": "Safflower",
  "c": "#e8742a",
  "s": "1000 ml",
  "i": "images/ingredients/safflower.webp",
  "b": [
   "images/products/safflower-bottle.webp"
  ]
 },
 {
  "n": "Walnut",
  "c": "#b98c5a",
  "s": "100 ml",
  "i": "images/ingredients/walnut.webp",
  "b": [
   "images/products/walnut-bottle.webp"
  ]
 }
],IMG={"seal": "images/brand/seal.jpg", "logo": "images/brand/logo.webp", "banner": "images/brand/banner.jpg"};
function wa(n,z){return "https://wa.me/919175592433?text="+encodeURIComponent("Hello Purnabramha, I would like to order "+n+" Oil ("+z+"). Please share the price and delivery details.")}
var icart=document.getElementById("icart"),grid=document.getElementById("grid");
document.getElementById("seal").src=IMG.seal;document.getElementById("logo").src=IMG.logo;document.getElementById("banner").src=IMG.banner;
oils.forEach(function(o){var c=document.createElement("div");c.className="card";c.style.setProperty("--c",o.c);
var p=document.createElement("div");p.className="pic";o.b.forEach(function(s){var m=new Image();m.src=s;m.alt=o.n+" oil bottle";p.appendChild(m)});
var t=document.createElement("b");t.textContent="Cold Pressed "+o.n+" Oil";var z=document.createElement("span");z.textContent=o.s;
var a=document.createElement("a");a.href=wa(o.n,o.s);a.target="_blank";a.rel="noopener";a.textContent="Add to cart";
c.appendChild(p);c.appendChild(t);c.appendChild(z);c.appendChild(a);grid.appendChild(c)});
var stage=document.getElementById("stage"),track=document.querySelector(".track"),nav=document.getElementById("nav"),
iname=document.getElementById("iname"),isize=document.getElementById("isize"),
reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,N=oils.length,cur=-1,els=[],btns=[],drops=[],tick=false;
function mk(t,c){var e=document.createElement(t);e.className=c;return e}
oils.forEach(function(o,i){
var w=mk("div","word");w.textContent=o.n;w.style.color=o.c;w.setAttribute("aria-hidden","true");
var g=mk("div","ing"),im=new Image();im.src=o.i;im.alt=o.n+" seeds";im.style.width="100%";g.appendChild(im);
var b=mk("div","grp");o.b.forEach(function(s){var x=new Image();x.src=s;x.alt=o.n+" oil bottle";b.appendChild(x)});
stage.insertBefore(w,stage.firstChild);stage.insertBefore(g,stage.firstChild);stage.insertBefore(b,stage.firstChild);
els.push([w,g,b]);
var n=mk("button","");n.type="button";n.textContent=o.n;
n.addEventListener("click",function(){window.scrollTo({top:track.offsetTop+(i+.5)/N*(track.offsetHeight-innerHeight),behavior:reduce?"auto":"smooth"})});
nav.appendChild(n);btns.push(n);
});
for(var k=0;k<7;k++){var d=mk("i","drop");d.style.left=(8+k*13)+"%";stage.appendChild(d);drops.push(d)}
var scene,camera,renderer,T=[];
function init3(){
renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputEncoding=THREE.sRGBEncoding;
var c=renderer.domElement;c.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none";stage.appendChild(c);
scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(30,1,.1,100);camera.position.set(0,0,14.9);
scene.add(new THREE.AmbientLight(0xffffff,.95));
var d=new THREE.DirectionalLight(0xffffff,.75);d.position.set(3,4,6);scene.add(d);
var e=new THREE.DirectionalLight(0xffe2b0,.4);e.position.set(-4,1,-3);scene.add(e);
size3();}
function size3(){if(!renderer)return;var w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
function bottle(i){return new Promise(function(res,rej){
var im=new Image();im.onerror=rej;im.onload=function(){
var W=im.width,H=im.height,cv=document.createElement("canvas");cv.width=W;cv.height=H;
var g=cv.getContext("2d");g.drawImage(im,0,0);var px=g.getImageData(0,0,W,H).data,L=[],R=[],y,x,t,top=-1,bot=-1;
for(y=0;y<H;y++){var l=-1,r=-1;for(x=0;x<W;x++){if(px[(y*W+x)*4+3]>128){if(l<0)l=x;r=x}}L[y]=l;R[y]=r;if(l>=0){if(top<0)top=y;bot=y}}
var Hc=bot-top+1,TW=512,out=new Uint8ClampedArray(TW*Hc*4),ty;
for(ty=0;ty<Hc;ty++){y=top+ty;var l2=L[y]<0?W/2-1:L[y],r2=R[y]<0?W/2+1:R[y],c=(l2+r2)/2,rad=(r2-l2)/2;
for(t=0;t<TW;t++){var th=t/TW*Math.PI*2,sn=Math.sin(th),sx=Math.cos(th)>=0?c+rad*sn:c+rad*(sn<0?-.92:.92);
sx=Math.max(0,Math.min(W-1,Math.round(sx)));var si=(y*W+sx)*4,oi=(ty*TW+t)*4;out[oi]=px[si];out[oi+1]=px[si+1];out[oi+2]=px[si+2];out[oi+3]=255}}
var tc=document.createElement("canvas");tc.width=TW;tc.height=Hc;tc.getContext("2d").putImageData(new ImageData(out,TW,Hc),0,0);
var tex=new THREE.CanvasTexture(tc);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=4;
var n=150,pts=[],k,k2=4/(Hc-1);
for(k=0;k<n;k++){var yy=Math.round(bot-k*(Hc-1)/(n-1));pts.push(new THREE.Vector2(Math.max((R[yy]-L[yy])/2*k2,.02),(k/(n-1)-.5)*4))}
var grp=new THREE.Group();
grp.add(new THREE.Mesh(new THREE.LatheGeometry(pts,96),new THREE.MeshStandardMaterial({map:tex,roughness:.4,metalness:.02,side:THREE.DoubleSide})));
function disk(row,yp,rx){var q=(row*W+Math.round((L[row]+R[row])/2))*4,m=new THREE.Mesh(new THREE.CircleGeometry(pts[rx].x,48),new THREE.MeshStandardMaterial({color:new THREE.Color(px[q]/255,px[q+1]/255,px[q+2]/255),roughness:.5}));m.rotation.x=yp>0?-Math.PI/2:Math.PI/2;m.position.y=yp;grp.add(m)}
disk(top+2,2,n-1);disk(bot-2,-2,0);
grp.position.y=.8;grp.visible=false;scene.add(grp);res(grp)};
im.src=oils[i].b[0]})}
function set(i){
if(i===cur)return;cur=i;var o=oils[i];stage.style.setProperty("--oil",o.c);
els.forEach(function(a,j){a[0].classList.toggle("on",j===i);a[1].classList.toggle("on",j===i);a[2].classList.toggle("on",j===i&&!oils[j].three)});
T.forEach(function(m,j){if(m)m.visible=j===i});
btns.forEach(function(b,j){b.setAttribute("aria-current",j===i);if(j===i)b.style.setProperty("--oil",o.c)});
iname.textContent=o.n+" Oil";isize.textContent=o.s;icart.href=wa(o.n,o.s);
}
function frame(){
tick=false;var r=track.getBoundingClientRect(),span=r.height-innerHeight;
var p=Math.min(Math.max(-r.top/span,0),.999),i=Math.floor(p*N),l=p*N-i;
set(i);
if(T[i]){T[i].rotation.y=reduce?0:l*Math.PI*2;T[i].rotation.x=reduce?0:(l-.5)*.12;T[i].position.y=.8+(reduce?0:Math.sin(l*Math.PI)*.12)}
if(renderer)renderer.render(scene,camera);
if(!reduce){
stage.style.setProperty("--rot",((l-.5)*10)+"deg");
stage.style.setProperty("--ir",((l-.5)*36)+"deg");
stage.style.setProperty("--bob",(Math.sin(l*Math.PI)*-16)+"px");
drops.forEach(function(d,k){var q=(p*N*1.4+k/7)%1;d.style.top=(q*115-8)+"vh";d.style.opacity=.15+.6*Math.sin(q*Math.PI)});
}}
function on(){if(!tick){tick=true;requestAnimationFrame(frame)}}
addEventListener("scroll",on,{passive:true});addEventListener("resize",on);
set(0);frame();
addEventListener("resize",size3);
try{init3();Promise.all([0,1].map(function(i){return bottle(i).then(function(m){T[i]=m;oils[i].three=true})})).then(function(){cur=-1;frame()}).catch(function(){})}catch(e){}
})();