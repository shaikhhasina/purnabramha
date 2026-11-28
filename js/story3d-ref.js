/* Purnabramha – 3D story (three.js r128). One WebGL canvas moves into the active step; scroll progress (--sp) drives each scene. */
(function(){"use strict";
var T=window.THREE;if(!T||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var story=document.getElementById("story"),steps=[].slice.call(story.querySelectorAll(".step"));if(steps.length!==9)return;
var R;try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.25;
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
 var gm=new T.SphereGeometry(5.8,72,28);gm.scale(1,.06,1);var P=gm.attributes.position,v=new T.Vector3();
 for(var i=0;i<P.count;i++){v.fromBufferAttribute(P,i);if(v.y>0)P.setY(i,v.y+.03*sin(v.x*2.3)*cos(v.z*1.9)+.015*sin(v.x*7+v.z*5))}
 gm.computeVertexNormals();mk(gm,M(0x8a5530,{roughness:1}),0,-.35,0,s);
 for(var i=0;i<34;i++){var a=i*2.4,rr=3.6+(i%5)*.35,y=-.35+.35*Math.sqrt(Math.max(0,1-rr*rr/33.6));for(var k=0;k<3;k++){var c=mk(new T.ConeGeometry(.035,.4,5),0x5f9a34,cos(a)*rr+k*.06,y+.18,sin(a)*rr,s);c.rotation.z=(k-1)*.35;c.rotation.x=(i%3-1)*.2}}s.userData={cam:cam,g:g};return s}
function sun(x,y,z){var g=new T.Group(),b=new T.MeshBasicMaterial({color:0xf0b94a});g.add(new T.Mesh(Sp(.6),new T.MeshBasicMaterial({color:0xe0a020})));
 for(var i=0;i<12;i++){var a=i/12*PI*2,r=new T.Mesh(Bx(.1,.4,.1),b);r.position.set(cos(a),sin(a),0);r.rotation.z=a-PI/2;g.add(r)}g.position.set(x,y,z);return g}
/* characters: f=0 farmer (turban, moustache, kurta, dhoti), f=1 girl (dress, bun with jasmine). Cartoon proportions, jointed arms with fingers. */
function fold(g,amp,n){var P=g.attributes.position,v=new T.Vector3();for(var i=0;i<P.count;i++){v.fromBufferAttribute(P,i);var k=1+amp*sin(Math.atan2(v.z,v.x)*n+v.y*4);P.setXYZ(i,v.x*k,v.y,v.z*k)}g.computeVertexNormals();return g}
function Lt(pts,amp,n){return fold(new T.LatheGeometry(pts.map(function(q){return new T.Vector2(q[0],q[1])}),40),amp,n)}
function hand(par,sk){var h=new T.Group();h.position.y=-.3;mk(Sp(.065),sk,0,-.04,0,h).scale.set(1,1.1,.6);
 for(var i=0;i<4;i++)mk(new T.CylinderGeometry(.014,.012,.08,6),sk,(i-1.5)*.03,-.11,0,h).rotation.x=.15;
 mk(new T.CylinderGeometry(.016,.014,.07,6),sk,.065,-.06,.02,h).rotation.z=-.7;par.add(h)}
function person(f,col,p){var g=new T.Group(),b=new T.Group(),sk=f?0xc4825a:0xb36b3e,w=0xf1e8c4,dr=f?0xc4482a:w,cloth=M(w,{roughness:1}),dh=M(0xf8f6f0,{roughness:1}),sa=M(0xe5a82a,{roughness:.8});g.add(b);g.b=b;
 if(f){mk(Lt([[0,.12],[.5,.12],[.36,.5],[.24,.85],[.19,1.02],[0,1.02]],.05,10),sa,0,0,0,b);ring(.5,.02,0xe9b73a,.14,b);
  mk(Lt([[0,1],[.2,1],[.21,1.25],[.25,1.5],[.2,1.65],[0,1.68]],.01,6),M(dr,{roughness:.9}),0,0,0,b);ring(.21,.03,0xe9b73a,1.05,b);mk(Bx(.13,1.1,.02),0xe8c15a,.03,1.2,.27,b).rotation.z=.28;mk(Bx(.04,1.1,.022),0xd98a4a,.11,1.2,.272,b).rotation.z=.28}
 else{mk(Lt([[0,.78],[.34,.78],[.34,1],[.3,1.3],[.29,1.55],[.22,1.68],[0,1.7]],.03,8),cloth,0,0,0,b);
  mk(Lt([[0,.42],[.4,.42],[.34,.6],[.36,.95],[0,.95]],.06,7),dh,0,0,.02,b);
  [-1,1].forEach(function(x){mk(Lt([[0,.4],[.14,.4],[.2,.55],[.22,.8],[.17,.98],[0,.98]],.05,6),dh,x*.14,0,0,b)})}
 [-1,1].forEach(function(x){var yy=f?.1:.4;mk(new T.CylinderGeometry(.055,.05,yy+.3,10),sk,x*.12,f?.05:.2,0,b);
  mk(Bx(.14,.03,.3),0x4a2a18,x*.12,.02,.07,b);mk(Sp(.07),sk,x*.12,.07,.06,b).scale.set(1,.5,1.7);mk(Bx(.15,.02,.06),0x6e4420,x*.12,.1,.07,b)});
 if(!f){[1.5,1.4,1.3].forEach(function(y){mk(Sp(.018),0xe8d5d5,.05,y,.31,b)});mk(Bx(.13,.15,.012),cloth,.11,1.38,.3,b);mk(Cy(.09,.09,.06),cloth,0,1.7,0,b)}
 mk(Cy(.07,.08,.14),sk,0,1.72,0,b);
 var H=new T.Group();H.position.y=1.98;b.add(H);g.Hd=H;
 mk(Sp(.3),sk,0,0,0,H).scale.set(1,1.05,1);
 [-1,1].forEach(function(x){mk(Sp(.05),sk,x*.3,0,0,H);var e=mk(Sp(.07),0xffffff,x*.1,.03,.24,H);e.scale.set(1,1.1,.5);mk(Sp(.042),0x2a1a12,x*.1,.03,.275,H);mk(Sp(.013),0xffffff,x*.1+.015,.05,.31,H);
  var br=mk(Bx(f?.11:.14,f?.025:.045,.03),0x1a1210,x*.1,.12,.27,H);br.rotation.z=x*-.12;mk(Sp(.05),0xe8806a,x*.18,-.06,.22,H).scale.set(1,.7,.4)});
 mk(Sp(.04),0xc47c4c,0,-.03,.29,H);var mo=mk(new T.TorusGeometry(.07,.014,6,14,PI),f?0xffffff:0x6a2a22,0,-.07,.27,H);mo.rotation.z=PI;if(!f)[-1,1].forEach(function(x){var m=mk(Sp(.05),0x0e0a08,x*.05,-.045,.285,H);m.scale.set(1.7,.75,.8);m.rotation.z=x*.35});
 if(f){var hc=mk(new T.SphereGeometry(.315,28,18,0,PI*2,0,PI*.52),M(0x1a1210,{roughness:.5}),0,.03,-.03,H);hc.rotation.x=-.35;mk(Sp(.3),0x1a1210,0,-.02,-.1,H);
  mk(Sp(.16),0x1a1210,0,.3,-.2,H);
  mk(Sp(.022),0xd62f2a,0,.2,.29,H);[-1,1].forEach(function(x){mk(Sp(.025),0xe9b73a,x*.3,-.1,.02,H);mk(Sp(.03),0xe9b73a,x*.3,-.18,.02,H)})}
 else{var tb=M(0xe0cc9f,{roughness:1});[[.3,.17,.1],[.27,.28,.1],[.22,.38,.09]].forEach(function(q,i){var t=mk(new T.TorusGeometry(q[0],q[2],10,30),tb,0,q[1],-.02,H);t.rotation.x=PI/2-.12+i*.07;t.rotation.z=i*.4});
  mk(Sp(.24),tb,0,.4,-.03,H).scale.set(1,.7,1);var tl=mk(Bx(.1,.4,.05),tb,.26,-.05,-.12,H);tl.rotation.z=.15;for(var q=0;q<5;q++)mk(new T.CylinderGeometry(.008,.008,.12,4),tb,.22+q*.022,-.28,-.12,H);mk(Sp(.31),0x1a1210,0,.02,-.04,H).scale.set(1,.55,1)}
 g.A=[];g.E=[];[-1,1].forEach(function(x){var a=new T.Group();a.position.set(x*.34,1.62,0);b.add(a);
  if(f)mk(Sp(.11),M(dr,{roughness:.9}),0,0,0,a);else mk(Cy(.1,.09,.3),cloth,0,-.15,0,a);
  mk(Cy(.06,.055,.34),sk,0,-.17,0,a);if(!f)mk(Cy(.1,.09,.3),cloth,0,-.15,0,a);
  var e=new T.Group();e.position.y=-.34;a.add(e);mk(Cy(.055,.045,.3),sk,0,-.15,0,e);hand(e,sk);if(f)for(var q=0;q<3;q++)ring(.058,.014,0xc9282a,-.24+q*.025,e);e.rotation.x=-.3;g.A.push(a);g.E.push(e)});
 if(p)p.add(g);return g}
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
 var f=put(g,2.7,.3,-PI/2,1),sd=[];f.b.position.y=-.5;f.b.rotation.x=.2;for(var i=0;i<10;i++)sd.push(pod(PM,.5,g));
 S.push({s:s,u:function(p,t){pd.forEach(function(o,i){o.scale.setScalar(1.3*ph(p,i*.12,i*.12+.3))});f.A[0].rotation.x=-1.5;f.A[1].rotation.x=-1;
  sd.forEach(function(o,i){var k=(t*.9+i*.1)%1;o.position.set(1.9+(i%3-1)*.12,.9-k*.85,.3+(i%2-.5)*.2);o.visible=p>.3})}})})();
/* 4 DRYING */
(function(){var s=sc([0,3.4,10.5,.9]),g=s.userData.g,sn=sun(0,5,-2.5);g.add(sn);
 mk(Cy(2.3,2.3,.14),0xb5532a,0,.07,0,g);mk(Cy(2.1,2.1,.12),0xe8d49a,0,.14,0,g);ring(2.2,.1,0xb5532a,.2,g);
 var pm=new T.MeshStandardMaterial({color:0x6b4a2a,roughness:.9}),a=new T.Color(0x5a3c22),b=new T.Color(0xcfa766);
 for(var i=0;i<42;i++){var q=i*2.4,d=Math.sqrt((i+.5)/42)*1.8,o=pod(pm,1.2,g);o.position.set(cos(q)*d,.24,sin(q)*d);o.rotation.y=i}
 mk(Cy(.35,.5,.9),STR,-4.3,.45,-1,g);
 function rk(f){var r=new T.Group();r.position.set(0,1.15,.25);mk(Cy(.04,.04,2.8),0x4a2a18,0,0,1.4,r).rotation.x=PI/2;mk(Bx(.9,.05,.08),0x4a2a18,0,0,2.8,r);
  for(var i=-2;i<=2;i++)mk(Cy(.02,.02,.3),0x4a2a18,i*.2,-.12,2.85,r);r.rotation.x=.35;f.add(r);f.A[0].rotation.x=f.A[1].rotation.x=-1.2;return r}
 var r1=rk(put(g,-3.4,0,PI/2,0)),r2=rk(put(g,3.4,0,-PI/2,0));
 S.push({s:s,u:function(p,t){pm.color.lerpColors(a,b,p);sn.position.set(lerp(-3.6,3.6,p),3.8+sin(p*PI)*1.0,-2.5);sn.rotation.z=t*.3;
  r1.rotation.y=sin(t*1.6)*.3;r2.rotation.y=sin(t*1.6+PI)*.3}})})();
/* 5 SORTING */
(function(){var s=sc([0,2.8,9,1.2]),g=s.userData.g,f=put(g,0,-.5,0,1),tr=new T.Group();tr.position.set(0,1.05,.8);g.add(tr);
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
 var f=put(g,2.8,.3,-PI/2,1,0xc2187a),la=mk(Cy(.04,.04,.6),WD2,2.1,2.05,.3,g);
 S.push({s:s,u:function(p,t){oil.position.y=lerp(.35,.8,p);f.A[0].rotation.x=-1.6-.15*sin(t*3);la.rotation.z=PI/2+.4*sin(t*3);
  d.forEach(function(o,i){var k=(t*1.2+i*.5)%1;o.position.y=1.95-k*1.1})}})})();
/* 8 VESSEL */
(function(){var s=sc([0,3,9,1.2]),g=s.userData.g,v=mk(Cy(1,.8,1.5,1),BR,1.2,.75,0,g),oil=mk(Cy(.85,.85,.04),OIL,1.2,.2,0,g);
 var f=put(g,3.1,0,-PI/2,0),P=new T.Group();P.position.set(1.95,2.1,0);g.add(P);
 mk(Cy(.45,.35,.6,1),BR,0,0,0,P);mk(Bx(.5,.12,.12),BR,-.5,.3,0,P);
 var st=mk(Cy(.035,.035,1),OIL,1.25,1,0,g);
 S.push({s:s,u:function(p,t){var y=lerp(.2,1.35,p),k=ph(p,.05,.15);P.rotation.z=lerp(0,.7,ph(p,0,.2));f.A[0].rotation.x=-1.9;oil.position.y=y;
  var top=2.0-.2*ph(p,0,.2);st.scale.set(1,top-y,1);st.position.y=(top+y)/2;st.visible=k>.5}})})();
/* 9 BOTTLE */
(function(){var s=sc([0,3,10,1.7]),g=s.userData.g,b=new T.Group();b.scale.setScalar(1.35);g.add(b);
 var gl=M(0xdff0e6,{transparent:true,opacity:.35,roughness:.1});mk(Cy(.55,.55,1.8),gl,0,1,0,b);mk(Cy(.2,.55,.4),gl,0,2.1,0,b);mk(Cy(.2,.2,.3),gl,0,2.45,0,b);
 var oil=mk(Cy(.5,.5,1.7),OIL,0,1,0,b);mk(Cy(.24,.24,.25),0xd62f2a,0,2.7,0,b);for(var i=0;i<4;i++)ring(.56,.015,0xffffff,1.55+i*.1,b);
 var c=document.createElement("canvas");c.width=256;c.height=128;var x=c.getContext("2d");x.fillStyle="#e9c88e";x.fillRect(0,0,256,128);x.fillStyle="#b5532a";x.fillRect(0,0,256,12);x.fillRect(0,116,256,12);
 x.fillStyle="#3a2216";x.textAlign="center";x.font="bold 40px \"Nirmala UI\",Mangal,\"Noto Sans Devanagari\",sans-serif";x.fillText("\u092a\u0942\u0930\u094d\u0923\u092c\u094d\u0930\u0939\u094d\u092e",128,62);x.font="italic 24px Georgia,serif";x.fillStyle="#b5532a";x.fillText("Groundnut Oil",128,96);
 var lb=mk(Cy(.56,.56,.8,1),new T.MeshStandardMaterial({map:new T.CanvasTexture(c)}),0,1,0,b);
 var f1=put(g,-3,0,PI/2,0),f2=put(g,3,0,-PI/2,1,0xc2187a),sp=[];for(var i=0;i<8;i++)sp.push(mk(Sp(.07),M(0xf0b94a,{emissive:0x886611}),0,0,0,g));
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
 cam.position.set(c[0]*.78,c[3]+(c[1]-c[3])*.78,c[2]*.78);cam.lookAt(0,c[3],0);o.u(p,ms/1000);R.render(o.s,cam)}
requestAnimationFrame(loop);
})();
