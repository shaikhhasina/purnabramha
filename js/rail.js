(function(){
var r=document.getElementById("rail"),pv=document.getElementById("prev"),nx=document.getElementById("next");if(!r)return;
function step(){var c=r.querySelector(".card");return c?c.offsetWidth+16:0}
function max(){return r.scrollWidth-r.clientWidth}
function go(d){var s=step();if(!s)return;var x=Math.min(Math.max((Math.round(r.scrollLeft/s)+d)*s,0),max());r.scrollTo({left:x,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
if(pv)pv.onclick=function(){go(-1)};if(nx)nx.onclick=function(){go(1)};
function fix(){if(innerWidth<760)return;var s=step();if(!s)return;var x=Math.min(Math.round(r.scrollLeft/s)*s,max());if(Math.abs(x-r.scrollLeft)>1)r.scrollTo({left:x,behavior:"auto"})}
var t;r.addEventListener("scroll",function(){clearTimeout(t);t=setTimeout(fix,140)},{passive:true});
addEventListener("resize",fix);addEventListener("load",fix);fix();
})();
