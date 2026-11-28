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
 var h=new T.Mesh(new T.CircleGeometry(4.2,48),new T.MeshBasicMaterial({color:0x4a8f6a,transparent:true,opacity:0}));h.position.set(0,2.4,-4);s.add(h);
 var gd=new T.Mesh(new T.CircleGeometry(6,48),new T.ShadowMaterial({opacity:.4}));gd.rotation.x=-PI/2;gd.position.y=.01;gd.receiveShadow=true;s.add(gd);s.userData={cam:cam,g:g};return s}
function sun(x,y,z){var g=new T.Group(),b=new T.MeshBasicMaterial({color:0xf0b94a});g.add(new T.Mesh(Sp(.6),new T.MeshBasicMaterial({color:0xe0a020})));
 for(var i=0;i<12;i++){var a=i/12*PI*2,r=new T.Mesh(Bx(.1,.4,.1),b);r.position.set(cos(a),sin(a),0);r.rotation.z=a-PI/2;g.add(r)}g.position.set(x,y,z);g.visible=false;return g}
/* characters: f=0 farmer with turban + moustache, f=1 woman with saree */
function person0(f,col,p){var g=new T.Group(),sk=0xc98b5a,w=0xf6efdc,ar=f?col||0xb5532a:w;
 if(f){mk(Cy(.2,.5,1.5),ar,0,.75,0,g);mk(Cy(.3,.24,.6),ar,0,1.5,0,g)}else{mk(Cy(.28,.4,.9),w,0,.45,0,g);mk(Cy(.3,.3,.85),w,0,1.3,0,g)}
 mk(Sp(.24),sk,0,1.95,0,g);mk(Sp(.045),0xb87a4c,0,1.92,.25,g);[-.14,.14].forEach(function(x){mk(Bx(.2,.08,.32),0x3a2216,x,.04,.08,g)});if(!f)mk(new T.TorusGeometry(.3,.05,8,24),0xb5532a,0,1.0,0,g).rotation.x=PI/2;
 [-.08,.08].forEach(function(x){mk(Sp(.03),0x3a2216,x,1.99,.21,g)});
 if(f){mk(Sp(.26),0x2a1a12,0,2.02,-.06,g).scale.set(1,.9,1);mk(Sp(.12),0x2a1a12,0,2.2,-.2,g)}
 else{var t=mk(Sp(.29),col||0xfff8e6,0,2.12,0,g);t.scale.set(1.1,.75,1.1);mk(new T.TorusGeometry(.25,.07,8,20),col||0xfff8e6,0,2.02,0,g).rotation.x=PI/2;mk(Bx(.2,.04,.04),0x2a1a12,0,1.9,.23,g)}
 g.A=[-1,1].map(function(s){var a=new T.Group();a.position.set(s*.37,1.7,0);mk(Cy(.07,.07,.7),ar,0,-.35,0,a);mk(Sp(.08),sk,0,-.72,0,a);g.add(a);return a});
 if(p)p.add(g);return g}
/* real 3D models (from your .glb files): textured meshes, feet on the ground, front = +z */
var C3=window.CHARS3D||{},TL=new T.TextureLoader(),PL=[],GC={};
function b64(s,C){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)}
function person(f,col,p){var k=f?"woman":"man",c=C3[k];if(!c)return person0(f,col,p);
 if(!GC[k]){var ge=new T.BufferGeometry();ge.setAttribute("position",new T.BufferAttribute(b64(c.p,Float32Array),3));ge.setAttribute("uv",new T.BufferAttribute(b64(c.u,Float32Array),2));ge.setIndex(new T.BufferAttribute(b64(c.i,Uint16Array),1));ge.computeBoundingSphere();
  var tx=TL.load(c.t);tx.flipY=false;GC[k]={g:ge,m:new T.MeshBasicMaterial({map:tx})}}
 var g=new T.Group(),m=new T.Mesh(GC[k].g,GC[k].m),H=f?2.4:2.5;m.scale.setScalar(H);m.castShadow=true;g.add(m);g.A=[new T.Group(),new T.Group()];g.b=new T.Group();
 PL.push({m:m,i:PL.length});if(p)p.add(g);return g}
function put(g,x,z,ry,f,col){var o=person(f,col,g);o.position.set(x,0,z);o.rotation.y=ry;return o}
function pod(m,s,p){var g=new T.Group();[-.09,.09].forEach(function(x){mk(Sp(.1),m,x,0,0,g).scale.set(1,.7,.8)});g.scale.setScalar(s||1);if(p)p.add(g);return g}
var PM=M(0xb98d5a),PD=M(0x4a3320);
var LG=null;
function leafGeo(){if(LG)return LG;var U=10,V=4,pos=[],idx=[],i,j;
 for(i=0;i<=U;i++){var u=i/U,w=.34*Math.sin(PI*Math.pow(u,.7))*(1-.2*u)+.012;
  for(j=0;j<=V;j++){var v=j/V*2-1;pos.push(u,-.24*u*u+.3*Math.abs(v)*w,v*w)}}
 for(i=0;i<U;i++)for(j=0;j<V;j++){var a=i*(V+1)+j,b=a+V+1;idx.push(a,b,a+1,b,b+1,a+1)}
 LG=new T.BufferGeometry();LG.setAttribute("position",new T.BufferAttribute(new Float32Array(pos),3));LG.setIndex(idx);LG.computeVertexNormals();return LG}
var LM=[0x4f9a2c,0x5fae34,0x74c043].map(function(c){return new T.MeshStandardMaterial({color:c,roughness:.55,side:T.DoubleSide})});
/* seedling like the reference: slender stem, pairs of pointed leaves that open upward */
function plant(p,x){var g=new T.Group();g.position.x=x;
 var st=mk(Cy(.025,.05,1.9),0x6b9a3a,0,.95,0,g);st.rotation.z=-.05;
 for(var i=0;i<7;i++){var k=i/6,y=.35+i*.24,len=2.0-i*.17,
  gp=new T.Group();gp.position.set(-.05*(y/1.9),y,0);gp.rotation.y=i*2.4;
  var lf=new T.Mesh(leafGeo(),LM[i%3]);lf.castShadow=true;lf.scale.setScalar(len*.5);lf.rotation.z=.35+k*.55;gp.add(lf);g.add(gp)}
 var bud=new T.Mesh(leafGeo(),LM[2]);bud.scale.setScalar(.3);bud.position.set(-.05,1.88,0);bud.rotation.z=1.3;bud.castShadow=true;g.add(bud);
 p.add(g);return g}
function bullock(p){var X=window.OX3D;if(!X)return bullock0(p);
 var ge=new T.BufferGeometry();ge.setAttribute("position",new T.BufferAttribute(b64(X.p,Float32Array),3));ge.setAttribute("uv",new T.BufferAttribute(b64(X.u,Float32Array),2));ge.setIndex(new T.BufferAttribute(b64(X.i,Uint16Array),1));ge.computeBoundingSphere();
 var tx=TL.load(X.t);tx.flipY=false;var m=new T.Mesh(ge,new T.MeshBasicMaterial({map:tx})),g=new T.Group(),SC=2.5;
 m.scale.setScalar(SC);m.position.y=.326*SC;m.castShadow=true;g.add(m);g.m=m;p.add(g);return g}
function bullock0(p){var g=new T.Group(),w=0xf6efdc;mk(Bx(.7,.6,1.3),w,0,.9,0,g);mk(Bx(.4,.4,.5),w,0,1.15,.85,g);
 [-.2,.2].forEach(function(x){mk(Cy(.03,.05,.3),0x3a2216,x,1.45,.85,g).rotation.z=-x*2;[-.4,.4].forEach(function(z){mk(Cy(.07,.07,.6),w,x*1.4,.3,z,g)})});
 g.add(Object.assign(new T.Group(),{}));p.add(g);return g}
function ring(r,t,c,y,p){var m=mk(new T.TorusGeometry(r,t,10,48),c,0,y,0,p);m.rotation.x=PI/2;return m}

/* 1 SEED – farmer bends forward and puts the groundnut into the soil */
(function(){var s=sc([0,2.6,8.5,1.2]),g=s.userData.g,sn=sun(3.2,4.8,-2);g.add(sn);
 var XF=-.5,SC=2.5,TM=1.22,PHI=.12,BO=[0,0,0];
 function sm(x){return x*x*(3-2*x)}
 function ss(a,b,x){return sm(cl((x-a)/(b-a)))}
 /* bend the farmer mesh at the hip (norm. units: height 0..1, front=+z); arms swing so hands reach forward-down */
 function bend(x,y,z,th,be){var a=ss(.10,.13,Math.abs(x))*ss(.25,.30,y)*(1-ss(.62,.68,y)),w=Math.max(ss(.30,.45,y),a);
  if(a>0){var q=be*a,c=cos(q),n=sin(q),dy=y-.66,y1=.66+dy*c-z*n;z=dy*n+z*c;y=y1}
  var q2=th*w,c2=cos(q2),n2=sin(q2),d2=y-.38;BO[0]=x;BO[1]=.38+d2*c2-z*n2;BO[2]=d2*n2+z*c2}
 var f=put(g,XF,0,PI/2,0),fm=f.children[0],PA,P0,ok=!!(window.CHARS3D&&CHARS3D.man&&fm&&fm.geometry&&fm.geometry.attributes.position&&fm.geometry.attributes.position.count>5000);
 if(ok){fm.geometry=fm.geometry.clone();fm.frustumCulled=false;PA=fm.geometry.attributes.position;P0=PA.array.slice()}
 var hth=ok?TM:0;bend(-.17,.33,.03,hth,-(hth+PHI*(ok?1:0)));
 var WX=XF+BO[2]*SC,WY=Math.max(.5,BO[1]*SC),WZ=-BO[0]*SC;
 var mo=mk(Sp(.6),WD2,WX,0,WZ,g);mo.scale.set(1,.25,1);mo.visible=false;
 var pd1=ok?pod(PM,.6,fm):pod(PM,1.5,g),pd2=pod(PM,1.5,g);
 S.push({s:s,u:function(p,t){var k=sm(ph(p,.04,.34))*(1-sm(ph(p,.78,.98))),th=TM*k,be=-(th+PHI*k);
  if(ok){var A=PA.array,i,n=A.length;for(i=0;i<n;i+=3){var x=P0[i],y=P0[i+1],z=P0[i+2];
    if(y<.28&&(x<.1&&x>-.1)){A[i]=x;A[i+1]=y;A[i+2]=z}else{bend(x,y,z,th,be);A[i]=BO[0];A[i+1]=BO[1];A[i+2]=BO[2]}}
   PA.needsUpdate=true;bend(-.17,.33,.03,th,be);pd1.position.set(BO[0],BO[1],BO[2])}
  else{pd1.position.set(XF+.3,1,.43)}
  pd1.visible=p<.38;pd1.rotation.z=k*.8;
  var kf=ph(p,.38,.52);pd2.visible=p>=.38&&p<.58;pd2.position.set(WX,WY-(WY-.2)*kf*kf,WZ);pd2.rotation.z=kf*5;
  mo.scale.y=.25+.6*ph(p,.52,.8);sn.rotation.z=t*.3}})})();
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
  f.A[0].rotation.x=-2.3;hp.position.set(2.7,1.2+.05*sin(t*3),.85);hp.visible=p>.5}})})();
/* 4 DRYING */
(function(){var s=sc([0,3.4,10.5,.9]),g=s.userData.g,sn=sun(0,5,-2.5);g.add(sn);
 
 /* wicker drying tray (like the reference): sloped woven wall, thick rim, straw floor */
 var TW=M(0xc4924d,{side:T.DoubleSide,roughness:.85}),wl=new T.Mesh(new T.CylinderGeometry(2.4,2.05,.42,56,1,true),TW);wl.position.y=.25;wl.castShadow=wl.receiveShadow=true;g.add(wl);
 [.12,.22,.32].forEach(function(y){ring(2.05+(y-.04)/.42*.35,.026,0xa87a3a,y,g)});
 ring(2.4,.1,0xdcae62,.46,g);ring(2.33,.04,0xb98445,.48,g);
 mk(Cy(2.06,2.06,.06),0xe3cd8a,0,.08,0,g);
 for(var rr=.3;rr<2.05;rr+=.22)ring(rr,.012,0xc9ae6a,.115,g);

 var pm=new T.MeshStandardMaterial({color:0x6b4a2a,roughness:.9}),a=new T.Color(0x5a3c22),b=new T.Color(0xcfa766);
 for(var i=0;i<46;i++){var q=i*2.4,d=Math.sqrt((i+.5)/46)*1.85,o=pod(pm,1.5,g);o.position.set(cos(q)*d,.19,sin(q)*d);o.rotation.y=i}
 mk(Cy(.35,.5,.9),STR,-4.3,.45,-1,g);
 function rk(f){var r=new T.Group();r.position.set(.2,.85,.2);mk(Cy(.04,.04,2.8),0x4a2a18,0,0,1.4,r).rotation.x=PI/2;mk(Bx(.9,.05,.08),0x4a2a18,0,0,2.8,r);
  for(var i=-2;i<=2;i++)mk(Cy(.02,.02,.3),0x4a2a18,i*.2,-.12,2.85,r);r.rotation.x=.28;f.add(r);f.A[0].rotation.x=f.A[1].rotation.x=-1.2;return r}
 var r1=rk(put(g,-3.4,0,PI/2,0)),r2=rk(put(g,3.4,0,-PI/2,0));
 S.push({s:s,u:function(p,t){pm.color.lerpColors(a,b,p);sn.position.set(lerp(-3.6,3.6,p),3.8+sin(p*PI)*1.0,-2.5);sn.rotation.z=t*.3;
  r1.rotation.y=sin(t*1.6)*.3;r2.rotation.y=sin(t*1.6+PI)*.3}})})();
/* 5 SORTING – girl at a low wooden table, green pods in the left basket, selected pods in the right one (like the reference) */
(function(){var s=sc([0,2.8,9,1.2]),g=s.userData.g,f=put(g,0,-.05,0,1),tr=new T.Group();tr.position.set(0,0,1.1);g.add(tr);
 var PS=M(0xe0b27a),GP=M(0x8a7360);
 mk(Cy(1.3,1.3,.1),0xd9a05a,0,.95,0,tr);ring(1.3,.06,0xb47a3c,.95,tr);
 for(var li=0;li<3;li++){var la=PI/2+li*PI*2/3+PI/3;mk(Cy(.07,.09,.92),0xb47a3c,cos(la)*.85,.46,sin(la)*.85,tr)}
 for(var ti=0;ti<9;ti++){var ta=ti*2.4,td=Math.sqrt((ti+.5)/9)*1.0,tp=pod(ti%3?PS:GP,1,tr);tp.position.set(cos(ta)*td,1.03,sin(ta)*td);tp.rotation.y=ti*1.7}
 function bsk(x,col,pc){var b=new T.Group();b.position.set(x,0,.7);g.add(b);
  mk(new T.CylinderGeometry(1.0,.72,.62,28,1,true),M(0xd2b36a,{side:T.DoubleSide,roughness:.9}),0,.31,0,b);
  [.12,.26,.4,.54].forEach(function(y){ring(.72+y/.62*.28,.02,0xa9833a,y,b)});
  ring(1.0,.06,0xb88a3e,.62,b);mk(Cy(.9,.7,.04),0x8a6a30,0,.1,0,b);
  mk(Sp(.9),col,0,.5,0,b).scale.set(1,.28,1);
  for(var i=0;i<18;i++){var a=i*2.4,d=Math.sqrt((i+.5)/18)*.78,o=pod(pc,1,b);o.position.set(cos(a)*d,.52+.25*Math.sqrt(Math.max(0,1-d*d/.81)),sin(a)*d);o.rotation.y=i*1.3}}
 bsk(-2.9,0x7a6552,GP);bsk(2.9,0xe8b88a,PS);
 [[-1.5,1.9],[1.6,1.7],[1.2,2.3]].forEach(function(q,i){var o=pod(PS,.9,g);o.position.set(q[0],.07,q[1]);o.rotation.y=i*2})
 var fl=[];for(var i=0;i<8;i++){var good=i%3!=0,o=pod(good?PS:GP,1.2,g);fl.push({o:o,good:good,i:i})}
 S.push({s:s,u:function(p,t){f.A[0].rotation.x=-1.2+.15*sin(t*4);f.A[1].rotation.x=-1.2-.15*sin(t*4);
  fl.forEach(function(q){var k=ph(p,.08+q.i*.08,.4+q.i*.08),X=q.good?2.9:-2.9,o=q.o;o.visible=k>0;o.position.set(lerp(0,X+(q.i%3-1)*.18,k),lerp(1.1,.78,k)+sin(k*PI)*.9,lerp(1.1,.75,k));o.rotation.z=k*8})}})})();
/* 6 WOOD PRESS */
(function(){var s=sc([0,3.4,10.5,1.4]),g=s.userData.g;
 /* wooden ghani like the reference: stump base, stave barrel with bands, twin pestle posts, long lever beam, brass pot under a spout */
 mk(Cy(1.45,1.55,.5),0x9a6a3a,0,.25,0,g);ring(1.5,.045,0x6e4420,.18,g);ring(1.47,.04,0x6e4420,.38,g);
 mk(Cy(1.14,1.14,1.0),0xb08048,0,1.05,0,g);
 for(var si=0;si<30;si++){var sa=si/30*PI*2;var st=mk(Bx(.05,.96,.19),si%2?0x9a6a3a:0xc0905a,cos(sa)*1.15,1.05,sin(sa)*1.15,g);st.rotation.y=-sa}
 ring(1.17,.05,0x5a3a1e,.7,g);ring(1.17,.05,0x5a3a1e,1.4,g);ring(1.12,.07,0xa8743a,1.56,g);
 mk(Cy(1.02,1.02,.06),0x6b4a2a,0,1.56,0,g);
 mk(Cy(.07,.07,.9),WD2,-1.5,1.0,0,g).rotation.z=PI/2;mk(Bx(.5,.16,.3),WD2,-1.15,1.0,0,g);
 var pot=mk(Sp(.4),BR,-2.0,.36,0,g);pot.scale.set(1,.85,1);mk(Cy(.2,.26,.2,1),BR,-2.0,.72,0,g);ring(.21,.035,0xe3a72f,.82,g).position.x=-2.0;
 var oil=mk(Cy(.2,.2,.03),OIL,-2.0,.76,0,g),dp=mk(Sp(.05),OIL,-2.0,.9,0,g);mk(Cy(.03,.03,.16),OIL,-2.0,.96,0,g);
 var B=new T.Group();B.position.y=3.1;g.add(B);
 var bm=mk(Cy(.15,.2,4.5),WD2,2.25,0,0,B);bm.rotation.z=PI/2;mk(Bx(.5,.3,.7),0x5a3a1e,0,0,0,B);
 var pe=new T.Group();B.add(pe);[-.2,.2].forEach(function(z){mk(Cy(.17,.17,2.3),0xa8743a,0,-.75,z,pe)});
 var bl=bullock(B);bl.position.set(3.4,-3.1,0);bl.rotation.y=0;var blY=-3.1;put(g,3.8,2.4,-PI*.7,0);
 S.push({s:s,u:function(p,t){B.rotation.y=-p*PI*4-t*.15;oil.position.y=lerp(.76,.82,p);var k=(t*1.3)%1;dp.position.y=.9-k*.1;dp.visible=k<.9;
  pe.rotation.z=sin(t*3)*.05;bl.position.y=blY+Math.abs(sin(t*4.5))*.06;if(bl.m){bl.m.rotation.z=sin(t*4.5)*.025;bl.m.rotation.x=sin(t*4.5+1)*.02}}})})();
/* 7 CLOTH FILTER – wooden frame, hanging cloth cone, copper pot, clay pot and groundnut sack (like the reference) */
(function(){var s=sc([0,3.4,10.5,1.9]),g=s.userData.g;
 [-1.8,1.8].forEach(function(x){mk(Cy(.12,.14,3.8),WD2,x,1.9,0,g);ring(.14,.03,0xc9a463,3.62,g).position.x=x;ring(.14,.03,0xc9a463,3.5,g).position.x=x});
 mk(Cy(.1,.1,4.3),0x8a5a2b,0,3.8,0,g).rotation.z=PI/2;
 var CL=M(0xf3e6c4,{side:T.DoubleSide,roughness:.95});
 mk(Cy(.95,.05,1.5,1),CL,0,2.9,0,g);ring(.95,.04,0xe2d2a6,3.65,g);
 [.5,.9,1.3].forEach(function(h){ring(.95-h/1.5*.9,.012,0xd8c590,3.65-h,g)});
 [-.75,.75].forEach(function(x){mk(Cy(.015,.015,.2),0xc9a463,x,3.72,0,g)});
 var CP=M(0xc87533,{side:T.DoubleSide,metalness:.65,roughness:.35,emissive:0x2a1204});
 var pb=new T.Mesh(new T.SphereGeometry(.85,28,18,0,PI*2,.55,PI-.55),CP);pb.position.y=.68;pb.scale.y=.78;pb.castShadow=true;g.add(pb);
 ring(.45,.05,0xe3a72f,1.24,g);
 [-1,1].forEach(function(sx){var h=mk(new T.TorusGeometry(.14,.03,8,16),CP,sx*.88,1.0,0,g);h.rotation.y=PI/2});
 var oil=mk(Cy(.43,.43,.03),OIL,0,1.0,0,g),d=[mk(Sp(.06),OIL,0,2,0,g),mk(Sp(.06),OIL,0,2,0,g)];
 var cp=mk(Sp(.45),0xb5532a,-3.1,.4,.3,g);cp.scale.set(1,.92,1);mk(Cy(.2,.28,.2,1),0xb5532a,-3.1,.88,.3,g);ring(.2,.035,0x9a4020,.98,g).position.set(-3.1,.98,.3);
 var sk=mk(Sp(.6),0xc9a463,4.1,.5,.2,g);sk.scale.set(1,1.05,.9);mk(Cy(.3,.4,.2),0xb89450,4.1,1.0,.2,g);
 for(var gi=0;gi<7;gi++){var go=pod(M(0xe0b27a),.8,g);go.position.set(4.1+cos(gi*2.4)*.2,1.12,.2+sin(gi*2.4)*.15);go.rotation.y=gi}
 var f=put(g,2.8,.3,-PI/2,1,0x8e2f55);
 S.push({s:s,u:function(p,t){oil.position.y=lerp(1.0,1.18,p);f.A[0].rotation.x=-1.6-.15*sin(t*3);
  d.forEach(function(o,i){var k=(t*1.2+i*.5)%1;o.position.y=2.1-k*.85})}})})();
/* 8 VESSEL */
(function(){var s=sc([0,3,9,1.2]),g=s.userData.g,v=mk(Cy(1,.8,1.5,1),BR,1.4,.75,.45,g),oil=mk(Cy(.85,.85,.04),OIL,1.4,.2,.45,g);
 var f=put(g,2.9,0,-PI/2,0),P=new T.Group();P.position.set(2.65,1.15,.45);g.add(P);
 mk(Cy(.45,.35,.6,1),BR,0,0,0,P);mk(Bx(.5,.12,.12),BR,-.5,.3,0,P);
 var st=mk(Cy(.035,.035,1),OIL,2.1,1,.45,g);
 S.push({s:s,u:function(p,t){var y=lerp(.2,1.35,p),k=ph(p,.05,.15);P.rotation.z=lerp(0,.7,ph(p,0,.2));f.A[0].rotation.x=-1.9;oil.position.y=y;
  var top=1.4-.1*ph(p,0,.2);st.scale.set(1,top-y,1);st.position.y=(top+y)/2;st.visible=k>.5}})})();
/* 9 BOTTLE – real product photo (images/products/groundnut-bottle.webp), filled bottom-to-top */
(function(){var s=sc([0,2.5,7.4,2.0]),g=s.userData.g;
 var src=window.BOTTLE3D||(window.IMG&&IMG["images/products/groundnut-bottle.webp"])||"images/products/groundnut-bottle.webp";
 var tx=new T.TextureLoader().load(src);tx.anisotropy=4;
 var mat=new T.ShaderMaterial({transparent:true,uniforms:{map:{value:tx},reveal:{value:0}},
  vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:"uniform sampler2D map;uniform float reveal;varying vec2 vUv;void main(){if(vUv.y>reveal)discard;vec4 c=texture2D(map,vUv);if(c.a<.04)discard;gl_FragColor=c;}"});
 var BH=4.3,BW=BH*300/905,bt=new T.Group();g.add(bt);
 var pl=new T.Mesh(new T.PlaneGeometry(BW,BH),mat);pl.position.y=BH/2+.05;bt.add(pl);
 var sh=new T.Mesh(new T.CircleGeometry(.75,32),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.28}));sh.rotation.x=-PI/2;sh.position.y=.06;sh.scale.set(1,.45,1);g.add(sh);
 /* characters: front-facing, larger, turned slightly toward the bottle; woman gets jewellery + arms brought in */
 function sm9(x){return x*x*(3-2*x)}function ss9(a,b,x){return sm9(cl((x-a)/(b-a)))}
 function armPt(x,y){var a=ss9(.10,.13,Math.abs(x))*ss9(.36,.42,y)*(1-ss9(.62,.67,y));if(a>0){var sx=x>0?.09:-.09,dx=x-sx,dy=y-.63,an=(x>0?-.6:.6)*a,c=cos(an),n=sin(an);return[sx+dx*c-dy*n,.63+dx*n+dy*c]}return[x,y]}
 var f1=put(g,-2.4,.8,0,0),f2=put(g,2.4,.8,0,1,0x8e2f55),m1=f1.children[0],m2=f2.children[0];
 [m1,m2].forEach(function(m){if(m&&m.material&&m.material.clone){m.material=m.material.clone();m.material.color.setHex(0xfff3e2)}});
 var haveW=!!(window.CHARS3D&&CHARS3D.woman&&m2&&m2.geometry&&m2.geometry.attributes.position&&m2.geometry.attributes.position.count>3000);
 if(haveW){var gm=m2.geometry=m2.geometry.clone(),A=gm.attributes.position.array;for(var q=0;q<A.length;q+=3){var r=armPt(A[q],A[q+1]);A[q]=r[0];A[q+1]=r[1]}gm.attributes.position.needsUpdate=true;gm.computeBoundingSphere();
  var GD=M(0xe3a72f,{metalness:.6,roughness:.35,emissive:0x3a2500}),RD=M(0xc4161c,{emissive:0x550000,roughness:.5});
  }
 var sh1=new T.Mesh(new T.CircleGeometry(.62,28),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.34})),sh2=sh1.clone();
 [sh1,sh2].forEach(function(o){o.rotation.x=-PI/2;o.position.y=.07;o.scale.set(1,.5,1);g.add(o)});
 var glow=new T.Mesh(new T.CircleGeometry(1.5,40),new T.MeshBasicMaterial({color:0xf0b94a,transparent:true,opacity:.14}));glow.rotation.x=-PI/2;glow.position.y=.065;g.add(glow);
 var sp=[];for(var i=0;i<8;i++)sp.push(mk(Sp(.07),M(0xf0b94a,{emissive:0x886611}),0,0,0,g));
 S.push({s:s,u:function(p,t){var h=ph(p,0,.55);mat.uniforms.reveal.value=h*h*(3-2*h);
  bt.rotation.y=sin(t*.8)*.12;bt.position.y=sin(t*1.4)*.03;
  var hw=cam.aspect*.435*6.6,gs=Math.min(1.25,Math.max(.8,hw/2)),ch=.48*gs,xx=Math.min(Math.max(.66+ch+.2,.62*hw),Math.max(.66+ch+.2,hw-ch-.1));
  f1.position.set(-xx,0,.8);f2.position.set(xx,0,.8);f1.scale.setScalar(gs);f2.scale.setScalar(gs);f1.rotation.y=.42;f2.rotation.y=-.42;
  sh1.position.set(-xx,.07,.8);sh2.position.set(xx,.07,.8);sh1.scale.set(gs,.5*gs,1);sh2.scale.set(gs,.5*gs,1);glow.position.x=0;
  var q=ph(p,.7,1);
  sp.forEach(function(o,i){var a=t*1.5+i*PI/4;o.position.set(cos(a)*1.0,1.9+sin(a*2)*.7,sin(a)*.3+.2);o.scale.setScalar(q+.001)})}})})();

/* wire up */
steps.forEach(function(st){var a=st.querySelector(".art");a.style.cssText="position:relative;width:min(100%,560px);height:min(58svh,440px);margin:auto";[].forEach.call(a.querySelectorAll("svg"),function(v){v.style.display="none"})});
var cur=-1,W=0,H=0;
function loop(ms){requestAnimationFrame(loop);var r=story.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 var i=steps.findIndex(function(e){return e.classList.contains("on")});if(i<0)return;var st=steps[i],a=st.querySelector(".art");
 if(cv.parentNode!==a){a.appendChild(cv);cv.setAttribute("aria-label",(st.querySelector("svg").getAttribute("aria-label")||"Scene")+" (3D)");cur=-1}
 if(cv.clientWidth!==W||cv.clientHeight!==H||cur!==i){W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();cur=i}
 var p=parseFloat(st.style.getPropertyValue("--sp"));if(isNaN(p))p=.85;var o=S[i],c=o.s.userData.cam;
 cam.position.set(c[0],c[1],c[2]);cam.lookAt(0,c[3],0);PL.forEach(function(q){q.m.rotation.z=sin(ms/700+q.i)*.02});o.u(p,ms/1000);R.render(o.s,cam)}
requestAnimationFrame(loop);
})();
