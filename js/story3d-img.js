/* Purnabramha – 3D story (three.js r128). One WebGL canvas moves into the active step; scroll progress (--sp) drives each scene. */
(function(){"use strict";
var T=window.THREE;if(!T||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var story=document.getElementById("story"),steps=[].slice.call(story.querySelectorAll(".step"));if(steps.length!==9)return;
var R;try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;
var cv=R.domElement,PI=Math.PI,sin=Math.sin,cos=Math.cos,S=[],cam=new T.PerspectiveCamera(47,1,.1,60);
cv.style.cssText="width:100%;height:100%;display:block";cv.setAttribute("role","img");
function cl(x){return Math.max(0,Math.min(1,x))}
function lerp(a,b,t){return a+(b-a)*cl(t)}
function ph(p,a,b){return cl((p-a)/(b-a))}
var MC={};
function M(c,o){var k=c+JSON.stringify(o||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.8},o||{})))}
function mk(g,c,x,y,z,p){var m=new T.Mesh(g,typeof c=="number"?M(c):c);m.position.set(x||0,y||0,z||0);m.castShadow=m.receiveShadow=true;if(p)p.add(m);return m}
function Cy(a,b,h,o){return new T.CylinderGeometry(a,b,h,24,1,!!o)}
function Sp(r){return new T.SphereGeometry(r,18,14)}
function Bx(x,y,z){return new T.BoxGeometry(x,y,z)}
var OIL=M(0xf0b82a,{emissive:0x553300,roughness:.3}),BR=M(0xc9962b,{roughness:.4,metalness:.5,side:T.DoubleSide}),WD=0xa8743a,WD2=0x6e4420,STR=0xc9a463;
function sc(cam,lx){var s=new T.Scene(),g=new T.Group();s.add(g);
 s.add(new T.HemisphereLight(0xfff2cc,0x2b5a40,.62));
 var d=new T.DirectionalLight(0xffe2a0,.85);d.position.set(lx||-4,7,5);d.castShadow=true;d.shadow.mapSize.set(1024,1024);
 var c=d.shadow.camera;c.left=c.bottom=-8;c.right=c.top=8;s.add(d);
 var h=new T.Mesh(new T.CircleGeometry(4.2,48),new T.MeshBasicMaterial({color:0x4a8f6a,transparent:true,opacity:.35}));h.position.set(0,2.4,-4);s.add(h);
 mk(Cy(5.2,5.4,.4),0x5e4026,0,-.2,0,s);s.userData={cam:cam,g:g};return s}
function sun(x,y,z){var g=new T.Group(),b=new T.MeshBasicMaterial({color:0xf0b94a});g.add(new T.Mesh(Sp(.6),new T.MeshBasicMaterial({color:0xe0a020})));
 for(var i=0;i<12;i++){var a=i/12*PI*2,r=new T.Mesh(Bx(.1,.4,.1),b);r.position.set(cos(a),sin(a),0);r.rotation.z=a-PI/2;g.add(r)}g.position.set(x,y,z);return g}
/* characters: f=0 farmer with turban + moustache, f=1 woman with saree */
function person0(f,col,p){var g=new T.Group(),sk=0xc98b5a,w=0xf6efdc,ar=f?col||0xb5532a:w;
 if(f){mk(Cy(.2,.5,1.5),ar,0,.75,0,g);mk(Cy(.3,.24,.6),ar,0,1.5,0,g)}else{mk(Cy(.28,.4,.9),w,0,.45,0,g);mk(Cy(.3,.3,.85),w,0,1.3,0,g)}
 mk(Sp(.24),sk,0,1.95,0,g);mk(Sp(.045),0xb87a4c,0,1.92,.25,g);[-.14,.14].forEach(function(x){mk(Bx(.2,.08,.32),0x3a2216,x,.04,.08,g)});if(!f)mk(new T.TorusGeometry(.3,.05,8,24),0xb5532a,0,1.0,0,g).rotation.x=PI/2;
 [-.08,.08].forEach(function(x){mk(Sp(.03),0x3a2216,x,1.99,.21,g)});
 if(f){mk(Sp(.26),0x2a1a12,0,2.02,-.06,g).scale.set(1,.9,1);mk(Sp(.12),0x2a1a12,0,2.2,-.2,g)}
 else{var t=mk(Sp(.29),col||0xfff8e6,0,2.12,0,g);t.scale.set(1.1,.75,1.1);mk(new T.TorusGeometry(.25,.07,8,20),col||0xfff8e6,0,2.02,0,g).rotation.x=PI/2;mk(Bx(.2,.04,.04),0x2a1a12,0,1.9,.23,g)}
 g.A=[-1,1].map(function(s){var a=new T.Group();a.position.set(s*.37,1.7,0);mk(Cy(.07,.07,.7),ar,0,-.35,0,a);mk(Sp(.08),sk,0,-.72,0,a);g.add(a);return a});
 if(p)p.add(g);return g}
/* image characters: the cut-out pictures stand in the 3D scene and always face the camera */
var CH=window.CHARS||{},TL=new T.TextureLoader(),BB=[];
function person(f,col,p){var c=CH[f?"woman":"man"];if(!c)return person0(f,col,p);
 var g=new T.Group(),H=2.55,W=H*c.w/c.h,tx=TL.load(c.src);g.A=[new T.Group(),new T.Group()];g.b=new T.Group();
 var pl=new T.Mesh(new T.PlaneGeometry(W,H).translate(0,H/2,0),new T.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.05,side:T.DoubleSide}));g.add(pl);
 var sh=new T.Mesh(new T.CircleGeometry(.62,24),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.3}));sh.rotation.x=-PI/2;sh.position.y=.02;g.add(sh);
 BB.push({pl:pl,g:g,i:BB.length});if(p)p.add(g);return g}
function put(g,x,z,ry,f,col){var o=person(f,col,g);o.position.set(x,0,z);o.rotation.y=ry;return o}
function pod(m,s,p){var g=new T.Group();[-.09,.09].forEach(function(x){mk(Sp(.1),m,x,0,0,g).scale.set(1,.7,.8)});g.scale.setScalar(s||1);if(p)p.add(g);return g}
var PM=M(0xb98d5a),PD=M(0x4a3320);
function plant(p,x){var g=new T.Group();g.position.x=x;mk(Cy(.04,.06,2),0x5f8a34,0,1,0,g);
 for(var i=0;i<6;i++){var l=mk(Sp(.28),0x5f8a34,cos(i*2.1)*.4,.5+i*.25,sin(i*2.1)*.4,g);l.scale.set(1.3,.25,.7);l.rotation.y=-i*2.1}
 p.add(g);return g}
function bullock(p){var g=new T.Group(),w=0xf6efdc;mk(Bx(.7,.6,1.3),w,0,.9,0,g);mk(Bx(.4,.4,.5),w,0,1.15,.85,g);
 [-.2,.2].forEach(function(x){mk(Cy(.03,.05,.3),0x3a2216,x,1.45,.85,g).rotation.z=-x*2;[-.4,.4].forEach(function(z){mk(Cy(.07,.07,.6),w,x*1.4,.3,z,g)})});
 g.add(Object.assign(new T.Group(),{}));p.add(g);return g}
function ring(r,t,c,y,p){var m=mk(new T.TorusGeometry(r,t,10,48),c,0,y,0,p);m.rotation.x=PI/2;return m}

/* 1 SEED */
(function(){var s=sc([0,2.6,8.5,1.2]),g=s.userData.g,sn=sun(3.2,4.8,-2);g.add(sn);
 var f=put(g,-1.8,0,PI/2,0),m=mk(Sp(.6),WD2,.8,0,0,g);m.scale.set(1,.25,1);var sd=pod(PM,1.5,g);
 S.push({s:s,u:function(p,t){var k=ph(p,.1,.7);sd.position.set(lerp(-1.1,.8,k),lerp(1,.12,k)+sin(k*PI)*.6,0);sd.rotation.z=k*6;
  f.A[1].rotation.x=-1.3-.3*sin(k*PI);m.scale.y=.25+.6*ph(p,.7,1);sn.rotation.z=t*.3}})})();
/* 2 PLANT */
(function(){var s=sc([0,2.8,9,1.4]),g=s.userData.g,sn=sun(-3.4,4.8,-2);g.add(sn);
 var pl=plant(g,.8),f=put(g,-2,0,PI/2,0),dr=[];
 for(var i=0;i<14;i++)dr.push(mk(Sp(.05),M(0x6fb3e0),.8+(i%7-3)*.28,0,(i%3-1)*.3,g));
 S.push({s:s,u:function(p,t){pl.scale.set(.2+.8*p,.1+.9*p,.2+.8*p);f.A[0].rotation.x=-2.6+.4*sin(t*4);sn.rotation.z=t*.3;
  dr.forEach(function(d,i){d.position.y=4-((t*1.5+i*.31)%1)*3.9})}})})();
/* 3 NEW SEEDS */
(function(){var s=sc([0,2.8,9,1.3]),g=s.userData.g;plant(g,0);
 var P=[[-1.3,.5],[1.2,.6],[-.5,1.4],[.7,1.3],[0,-.9]],pd=P.map(function(q){var o=pod(PM,1.3,g);o.position.set(q[0],.08,q[1]);return o});
 var f=put(g,2.7,.3,-PI/2,1,0x8e2f55),hp=pod(PM,1.2,g);
 S.push({s:s,u:function(p,t){pd.forEach(function(o,i){o.scale.setScalar(1.3*ph(p,i*.12,i*.12+.3))});
  f.A[0].rotation.x=-2.3;hp.position.set(2.1,1.25+.05*sin(t*3),.5);hp.visible=p>.5}})})();
/* 4 DRYING */
(function(){var s=sc([0,3.4,10.5,.9]),g=s.userData.g,sn=sun(0,5,-2.5);g.add(sn);
 mk(Cy(2.3,2.3,.14),0xb5532a,0,.07,0,g);mk(Cy(2.1,2.1,.12),0xe8d49a,0,.14,0,g);ring(2.2,.1,0xb5532a,.2,g);
 var pm=new T.MeshStandardMaterial({color:0x6b4a2a,roughness:.9}),a=new T.Color(0x5a3c22),b=new T.Color(0xcfa766);
 for(var i=0;i<42;i++){var q=i*2.4,d=Math.sqrt((i+.5)/42)*1.8,o=pod(pm,1.2,g);o.position.set(cos(q)*d,.24,sin(q)*d);o.rotation.y=i}
 mk(Cy(.35,.5,.9),STR,-4.3,.45,-1,g);
 function rk(f){var r=new T.Group();r.position.set(0,.95,.3);mk(Cy(.04,.04,2.8),0x4a2a18,0,0,1.4,r).rotation.x=PI/2;mk(Bx(.9,.05,.08),0x4a2a18,0,0,2.8,r);
  for(var i=-2;i<=2;i++)mk(Cy(.02,.02,.3),0x4a2a18,i*.2,-.12,2.85,r);r.rotation.x=.3;f.add(r);f.A[0].rotation.x=f.A[1].rotation.x=-1.2;return r}
 var r1=rk(put(g,-3.4,0,PI/2,0)),r2=rk(put(g,3.4,0,-PI/2,0));
 S.push({s:s,u:function(p,t){pm.color.lerpColors(a,b,p);sn.position.set(lerp(-3.6,3.6,p),3.8+sin(p*PI)*1.0,-2.5);sn.rotation.z=t*.3;
  r1.rotation.y=sin(t*1.6)*.3;r2.rotation.y=sin(t*1.6+PI)*.3}})})();
/* 5 SORTING */
(function(){var s=sc([0,2.8,9,1.2]),g=s.userData.g,f=put(g,0,-.5,0,1,0xb5532a),tr=new T.Group();tr.position.set(0,1.05,.8);g.add(tr);
 mk(Cy(1,.9,.1),STR,0,0,0,tr);ring(1,.06,0xa8743a,.05,tr);
 var bs=[-3,3].map(function(x){var b=mk(Cy(.9,.65,.5,1),M(STR,{side:T.DoubleSide}),x,.25,.8,g);return x});
 var fl=[];for(var i=0;i<8;i++){var good=i%3!=0,o=pod(good?PM:PD,1.2,g);fl.push({o:o,good:good,i:i})}
 var ok=mk(Sp(.25),0x5f8a34,3,1.5,.8,g),no=mk(Sp(.25),0xb5532a,-3,1.5,.8,g);
 S.push({s:s,u:function(p,t){tr.rotation.x=.25+.1*sin(t*4);f.A[0].rotation.x=-1.2+.15*sin(t*4);f.A[1].rotation.x=-1.2-.15*sin(t*4);
  fl.forEach(function(q){var k=ph(p,.08+q.i*.08,.4+q.i*.08),X=q.good?3:-3,o=q.o;o.visible=k>0;o.position.set(lerp(0,X+(q.i%3-1)*.2,k),lerp(1.2,.55,k)+sin(k*PI)*.9,.8);o.rotation.z=k*8});
  ok.scale.setScalar(ph(p,.7,.9)+.001);no.scale.setScalar(ph(p,.75,.95)+.001)}})})();
/* 6 WOOD PRESS */
(function(){var s=sc([0,3.4,10.5,1.4]),g=s.userData.g;mk(Cy(1.1,1.3,1.2),WD,0,.6,0,g);mk(Cy(.9,.9,.05),0x4a2a18,0,1.22,0,g);
 mk(Bx(.9,.1,.1),WD2,-1.3,.8,0,g);var pot=mk(Cy(.5,.35,.5,1),BR,-2.1,.25,0,g),oil=mk(Cy(.4,.4,.04),OIL,-2.1,.3,0,g),dp=mk(Sp(.05),OIL,-1.7,.7,0,g);
 var B=new T.Group();B.position.y=3.1;g.add(B);mk(Bx(3.8,.14,.14),WD2,1.9,0,0,B);var pe=mk(Cy(.13,.13,2.1),WD2,0,-1,0,B);
 var bl=bullock(B);bl.position.set(3.4,-3.1,0);bl.rotation.y=0;put(g,3.8,2.4,-PI*.7,0);
 S.push({s:s,u:function(p,t){B.rotation.y=-p*PI*4-t*.15;oil.position.y=lerp(.3,.45,p);var k=(t*1.3)%1;dp.position.y=.78-k*.4;dp.visible=k<.9;
  pe.rotation.z=sin(t*3)*.05}})})();
/* 7 CLOTH FILTER */
(function(){var s=sc([0,3.4,10.5,1.9]),g=s.userData.g;[-1.8,1.8].forEach(function(x){mk(Cy(.1,.1,3.8),WD2,x,1.9,0,g)});mk(Bx(4,.18,.18),WD,0,3.8,0,g);
 mk(Cy(.9,.3,1.6,1),M(0xfff8e6,{side:T.DoubleSide}),0,2.8,0,g);
 var pot=mk(Cy(.9,.6,.9,1),M(0xb5532a,{side:T.DoubleSide}),0,.45,0,g),oil=mk(Cy(.8,.8,.04),OIL,0,.35,0,g),d=[mk(Sp(.07),OIL,0,2,0,g),mk(Sp(.07),OIL,0,2,0,g)];
 var f=put(g,2.8,.3,-PI/2,1,0x8e2f55),la=mk(Cy(.04,.04,.6),WD2,2.0,1.35,.5,g);
 S.push({s:s,u:function(p,t){oil.position.y=lerp(.35,.8,p);f.A[0].rotation.x=-1.6-.15*sin(t*3);la.rotation.z=PI/2+.4*sin(t*3);
  d.forEach(function(o,i){var k=(t*1.2+i*.5)%1;o.position.y=1.95-k*1.1})}})})();
/* 8 VESSEL */
(function(){var s=sc([0,3,9,1.2]),g=s.userData.g,v=mk(Cy(1,.8,1.5,1),BR,1.2,.75,0,g),oil=mk(Cy(.85,.85,.04),OIL,1.2,.2,0,g);
 var f=put(g,3.1,0,-PI/2,0),P=new T.Group();P.position.set(1.85,1.55,.2);g.add(P);
 mk(Cy(.45,.35,.6,1),BR,0,0,0,P);mk(Bx(.5,.12,.12),BR,-.5,.3,0,P);
 var st=mk(Cy(.035,.035,1),OIL,1.25,1,.2,g);
 S.push({s:s,u:function(p,t){var y=lerp(.2,1.35,p),k=ph(p,.05,.15);P.rotation.z=lerp(0,.7,ph(p,0,.2));f.A[0].rotation.x=-1.9;oil.position.y=y;
  var top=1.75-.15*ph(p,0,.2);st.scale.set(1,top-y,1);st.position.y=(top+y)/2;st.visible=k>.5}})})();
/* 9 BOTTLE */
(function(){var s=sc([0,3,10,1.7]),g=s.userData.g,b=new T.Group();b.scale.setScalar(1.35);g.add(b);
 var gl=M(0xdff0e6,{transparent:true,opacity:.35,roughness:.1});mk(Cy(.55,.55,1.8),gl,0,1,0,b);mk(Cy(.2,.55,.4),gl,0,2.1,0,b);mk(Cy(.2,.2,.3),gl,0,2.45,0,b);
 var oil=mk(Cy(.5,.5,1.7),OIL,0,1,0,b);mk(Cy(.24,.24,.25),0xd99a1f,0,2.7,0,b);
 var c=document.createElement("canvas");c.width=256;c.height=128;var x=c.getContext("2d");x.fillStyle="#fff8e6";x.fillRect(0,0,256,128);x.fillStyle="#2a6a46";x.fillRect(0,0,256,14);x.fillRect(0,114,256,14);
 x.fillStyle="#3a2216";x.textAlign="center";x.font="bold 30px Georgia,serif";x.fillText("PURNABRAMHA",128,60);x.font="italic 24px Georgia,serif";x.fillStyle="#b5532a";x.fillText("Groundnut Oil",128,96);
 var lb=mk(Cy(.56,.56,.8,1),new T.MeshStandardMaterial({map:new T.CanvasTexture(c)}),0,1,0,b);
 var f1=put(g,-3,0,PI/2,0),f2=put(g,3,0,-PI/2,1,0x8e2f55),sp=[];for(var i=0;i<8;i++)sp.push(mk(Sp(.07),M(0xf0b94a,{emissive:0x886611}),0,0,0,g));
 S.push({s:s,u:function(p,t){var h=ph(p,0,.55);oil.scale.y=.05+.95*h;oil.position.y=.15+.85*oil.scale.y;lb.visible=p>.55;lb.scale.setScalar(ph(p,.55,.7)+.001);
  f1.A[1].rotation.x=-1.5;f2.A[0].rotation.x=-1.5;var q=ph(p,.7,1);
  sp.forEach(function(o,i){var a=t*1.5+i*PI/4;o.position.set(cos(a)*1.4,1.6+sin(a*2)*.5,sin(a)*.4);o.scale.setScalar(q+.001)})}})})();

/* wire up */
steps.forEach(function(st){var a=st.querySelector(".art");a.style.cssText="position:relative;width:min(100%,560px);height:min(58svh,440px);margin:auto";[].forEach.call(a.querySelectorAll("svg"),function(v){v.style.display="none"})});
var cur=-1,W=0,H=0;
function loop(ms){requestAnimationFrame(loop);var r=story.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 var i=steps.findIndex(function(e){return e.classList.contains("on")});if(i<0)return;var st=steps[i],a=st.querySelector(".art");
 if(cv.parentNode!==a){a.appendChild(cv);cv.setAttribute("aria-label",(st.querySelector("svg").getAttribute("aria-label")||"Scene")+" (3D)");cur=-1}
 if(cv.clientWidth!==W||cv.clientHeight!==H||cur!==i){W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();cur=i}
 var p=parseFloat(st.style.getPropertyValue("--sp"));if(isNaN(p))p=.85;var o=S[i],c=o.s.userData.cam;
 cam.position.set(c[0],c[1],c[2]);cam.lookAt(0,c[3],0);BB.forEach(function(q){var gg=q.g;q.pl.rotation.y=Math.atan2(cam.position.x-gg.position.x,cam.position.z-gg.position.z)-gg.rotation.y;q.pl.rotation.z=sin(ms/700+q.i)*.025});o.u(p,ms/1000);R.render(o.s,cam)}
requestAnimationFrame(loop);
})();
