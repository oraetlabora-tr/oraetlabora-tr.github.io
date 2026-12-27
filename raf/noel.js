/* Ora et labora - Noel suslemesi. Rabbin Vaftizi bayraminin (10 Ocak 2027) sonunda kendiliginden kalkar. */
(function(){
if(!window.NOEL_HEP&&Date.now()>=Date.parse('2027-01-11T00:00:00+03:00'))return;
var N='http://www.w3.org/2000/svg',say=7;
function R(){say=(say*16807)%2147483647;return say/2147483647}
function ar(a,b){return a+(b-a)*R()}
function f(n){return n.toFixed(1)}
var YES=['#16301f','#234a2f','#35663f','#5b8a55'];
var TANIM='<defs>'+
 '<radialGradient id="nb" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#e9909a"/><stop offset=".28" stop-color="#a3202f"/><stop offset=".75" stop-color="#6e1423"/><stop offset="1" stop-color="#3f0a13"/></radialGradient>'+
 '<radialGradient id="na" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff6d2"/><stop offset=".3" stop-color="#e3bd5c"/><stop offset=".75" stop-color="#a87d28"/><stop offset="1" stop-color="#6d4d12"/></radialGradient>'+
 '<radialGradient id="ni"><stop offset="0" stop-color="#fffbe6"/><stop offset=".22" stop-color="#ffe9a3" stop-opacity=".95"/><stop offset="1" stop-color="#ffcf66" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="ny" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#e0b84f"/><stop offset="1" stop-color="#a67a24"/></linearGradient>'+
 '<linearGradient id="nh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f8a52"/><stop offset="1" stop-color="#17402a"/></linearGradient></defs>';
function top(x,y,r,t){return '<rect x="'+f(x-r*.2)+'" y="'+f(y-r*1.28)+'" width="'+f(r*.4)+'" height="'+f(r*.36)+'" rx=".6" fill="#c79a3e"/><circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="url(#'+(t||'nb')+')"/>'}
function isik(x,y,r,i){return '<circle class="is i'+(i%4)+'" cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="url(#ni)"/>'}
function yildiz(x,y,r){var d='',i,a,q;for(i=0;i<16;i++){a=Math.PI*i/8-Math.PI/2;q=i%2?r*.2:(i%4?r*.52:r);d+=(i?'L':'M')+f(x+q*Math.cos(a))+' '+f(y+q*Math.sin(a))}
  return '<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r*1.5)+'" fill="url(#ni)" opacity=".75"/><path d="'+d+'Z" fill="url(#ny)" stroke="#8a6420" stroke-width=".5" stroke-linejoin="round"/><circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r*.13)+'" fill="#fffbe6"/>'}
function yaprak(x,y,a,L){ // disbudak: coban puskulu yapragi
  var d='M0 0Q'+f(L*.1)+' '+f(-L*.3)+' '+f(L*.24)+' '+f(-L*.22)+'Q'+f(L*.36)+' '+f(-L*.38)+' '+f(L*.5)+' '+f(-L*.25)+'Q'+f(L*.64)+' '+f(-L*.34)+' '+f(L*.76)+' '+f(-L*.17)+'Q'+f(L*.88)+' '+f(-L*.14)+' '+f(L)+' 0Q'+f(L*.88)+' '+f(L*.14)+' '+f(L*.76)+' '+f(L*.17)+'Q'+f(L*.64)+' '+f(L*.34)+' '+f(L*.5)+' '+f(L*.25)+'Q'+f(L*.36)+' '+f(L*.38)+' '+f(L*.24)+' '+f(L*.22)+'Q'+f(L*.1)+' '+f(L*.3)+' 0 0Z';
  return '<g transform="translate('+f(x)+' '+f(y)+') rotate('+f(a)+')"><path d="'+d+'" fill="url(#nh)" stroke="#123021" stroke-width=".5"/><path d="M1 0H'+f(L*.92)+'" stroke="#8fbf86" stroke-width=".6" opacity=".8"/></g>'}
function demet(x,y,s){var o='';[-158,-22,95].forEach(function(a){o+=yaprak(x,y,a,17*s)});[[-3,-1],[3.2,-2],[.3,3.4]].forEach(function(p){o+='<circle cx="'+f(x+p[0]*s)+'" cy="'+f(y+p[1]*s)+'" r="'+f(3*s)+'" fill="url(#nb)"/>'});return o}
// bir egri boyunca cam ignesi
function cam(nokta,kal,sik){
  var P=['','','',''],i,k,n=nokta.length;
  for(i=0;i<n-1;i++){var p=nokta[i],q=nokta[i+1],dx=q[0]-p[0],dy=q[1]-p[1],u=Math.sqrt(dx*dx+dy*dy)||1,yon=Math.atan2(dy,dx),kk=kal*(p[2]||1);
    for(k=0;k<sik;k++){var t=R(),x=p[0]+dx*t,y=p[1]+dy*t,ya=R()<.5?-1:1,a=yon+ya*ar(.25,1.25),L=kk*ar(.6,1.1),c=k/sik;c=c<.34?0:c<.66?1:c<.9?2:3;if(c>1)L*=.82;
      P[c]+='M'+f(x)+' '+f(y)+'l'+f(L*Math.cos(a))+' '+f(L*Math.sin(a)+L*.12)}}
  return P.map(function(d,i){return '<path d="'+d+'" stroke="'+YES[i]+'" stroke-width="'+[1.5,1.2,1,.8][i]+'" stroke-linecap="round" fill="none"/>'}).join('')}
function sark(x1,y1,x2,y2,s,n){var o=[],i,t;for(i=0;i<=n;i++){t=i/n;o.push([x1+(x2-x1)*t,y1+(y2-y1)*t+s*4*t*(1-t)])}return o}

function girland(W,dar){ // W: yazinin eni; tuval yazinin iki yanina tasar
  say=11;var y=dar?20:58,T=W+2*y,H=dar?96:128,u=dar?7:11,m=T/2,ust=dar?20:21,sol=dar?12:34,sag=T-sol,sar=dar?14:25,o='',k,i;
  var A=sark(sol,ust,m,ust,sar,dar?26:44),B=sark(m,ust,sag,ust,sar,dar?26:44);
  var inis=dar?32:72;function kuyruk(x,ye){var o=[],i,n=dar?9:15;for(i=0;i<=n;i++){var t=i/n;o.push([x+ye*Math.sin(t*2.6)*(dar?3:7),ust+t*inis,1-.62*t])}return o}
  var C=kuyruk(sol,-1),D=kuyruk(sag,1);
  o+=cam(A,u,dar?15:17)+cam(B,u,dar?15:17)+cam(C,u*1.05,dar?17:20)+cam(D,u*1.05,dar?17:20);
  // altin serit
  function serit(P,g){var d='';P.forEach(function(p,i){var z=Math.sin(i*g)*u*.5;d+=(i?'L':'M')+f(p[0])+' '+f(p[1]+z)});return '<path d="'+d+'" fill="none" stroke="#8a6420" stroke-width="'+(dar?1.7:2.3)+'"/><path d="'+d+'" fill="none" stroke="#ecd08a" stroke-width="'+(dar?.9:1.3)+'"/>'}
  o+=serit(A,.62)+serit(B,.62);
  var r=dar?3.6:5.6;[A,B].forEach(function(P,j){[.2,.5,.8].forEach(function(t,i){var p=P[Math.round(t*(P.length-1))];o+=top(p[0],p[1]+r*1.5,r*(i===1?1.15:.9),(i+j)%2?'na':'nb')});
    [.1,.35,.65,.9].forEach(function(t,i){var p=P[Math.round(t*(P.length-1))];o+=isik(p[0],p[1]+(i%2?-2:3),dar?5:7.5,i+j)})});
  [C,D].forEach(function(P,j){var p=P[Math.round(P.length*.55)],q=P[P.length-1];o+=isik(p[0]+(j?3:-3),p[1]-5,dar?5:7.5,j+2)+top(p[0]+(j?-2:2),p[1]+6,r*.85,'na')+top(q[0],q[1]+r*1.3,r*1.05,'nb')});
  o+=demet(sol,ust,dar?.62:1)+demet(sag,ust,dar?.62:1)+yildiz(m,ust-(dar?1:0),dar?12:16);
  return {w:T,h:H,s:'<svg xmlns="'+N+'" viewBox="0 0 '+f(T)+' '+H+'" width="'+f(T)+'" height="'+H+'" aria-hidden="true">'+TANIM+o+'</svg>'}
}
function agac(){
  say=23;var o='',W=200,m=100,i,j,kat=9,ustY=36,altY=208;
  o+='<ellipse cx="104" cy="240" rx="82" ry="7" fill="#29180a" opacity=".22"/>';
  o+='<path d="M93 200h14l2 26H91z" fill="#4a2f1c"/><path d="M95 200h4l-1 26h-5z" fill="#7a5233"/>';
  o+='<path d="M79 219h42l-5 21a3 3 0 0 1-3 2H87a3 3 0 0 1-3-2z" fill="#6e1423"/><path d="M79 219h12l1 23h-5a3 3 0 0 1-3-2z" fill="#9c2a3b" opacity=".6"/><rect x="76" y="215" width="48" height="6.5" rx="1.5" fill="url(#ny)"/>';
  var top_=[],isk=[],zin='';
  for(i=kat;i>=0;i--){ // alttan uste
    var t=i/kat,y=ustY+(altY-ustY)*Math.pow(t,.92),g=8+72*Math.pow(t,.9),d=4+Math.round(9*t);
    for(j=0;j<d;j++){var z=d===1?0:(j/(d-1))*2-1,ex=m+g*z,ey=y+7+(1-z*z)*12*t+4*t,P=[],n=7,k;
      for(k=0;k<=n;k++){var q=k/n;P.push([m+(ex-m)*q*.98,(y-15-6*t)+(ey-(y-15-6*t))*Math.pow(q,.72),.75+.35*q])}
      o+=cam(P.slice(i<3?0:2),9*(.55+.5*t),9)}
    if(i>0&&i<kat+1){var c=Math.max(1,Math.round(5*t));for(j=0;j<c;j++){var x=m+g*.86*(c===1?(i%2?.35:-.35):((j+(i%2?.25:.75))/c*2-1)),yy=y+6+(1-Math.pow((x-m)/g,2))*11*t;((i+j)%2?top_:isk).push([x,yy,t,i+j])}}
    if(i===8||i===6||i===4||i===2){var gg=g*.74,yb=y-2;zin+='';for(k=0;k<=Math.round(gg/3.1);k++){var qq=k/Math.round(gg/3.1),xx=m-gg+2*gg*qq,yz=yb-8*t+qq*7*t+Math.sin(qq*Math.PI)*15*t;zin+='<circle cx="'+f(xx)+'" cy="'+f(yz)+'" r="1.45" fill="url(#na)"/>'}}
  }
  o+=zin;
  isk.forEach(function(p,i){o+=isik(p[0],p[1],8,i)});
  top_.forEach(function(p,i){o+=top(p[0],p[1]+3,4+2*p[2],i%3===1?'na':'nb')});
  o+=yildiz(m,27,19);
  // ahir: Meryem, Yusuf ve yemlikteki Isa
  o+='<g transform="translate(6 184)"><path d="M4 22h56v34H4z" fill="#2a190e"/><circle cx="33" cy="43" r="21" fill="url(#ni)" opacity=".85"/>'+
     '<path d="M32 0L-1 22l3 4L32 7l30 19 3-4z" fill="#7a5233"/><path d="M32 0L-1 22l1.4 1.9L32 3l31.600 20.900L65 22z" fill="#a97c50"/><path d="M4 23h4v33H4zM56 23h4v33h-4z" fill="#6b4527"/>'+
     '<circle cx="18" cy="31" r="5.600" fill="none" stroke="#f3d58a" stroke-width="1"/><path d="M18 27c-3.700 0-4.700 3.300-4.900 6.500C12.500 41 11 48 10 56h15c.6-6-1-10-2.300-14 .8-4 .5-15-4.700-15z" fill="#38598c"/><path d="M18 28.500c-2 0-2.900 1.600-2.900 3.500s1.200 3.500 2.900 3.500 2.900-1.600 2.900-3.500-.9-3.500-2.900-3.500z" fill="#efcfae"/><path d="M19 41l6.500 4.500-1.500 2-7-3z" fill="#4d73ab"/>'+
     '<circle cx="47" cy="28" r="5.600" fill="none" stroke="#f3d58a" stroke-width="1"/><path d="M47 24c-4.300 0-5 4-4.900 9C41.500 41 40 48 39.500 56H55c-.5-9-2-16-3.200-22 .2-6-.8-10-4.800-10z" fill="#7b4a2a"/><path d="M47 25.500c-2 0-2.900 1.500-2.900 3.400 0 2.600 1.200 5.100 2.900 5.100s2.900-2.500 2.900-5.100c0-1.900-.9-3.400-2.900-3.400z" fill="#e3bd98"/><path d="M44.200 30c.2 3.200 1.300 5.400 2.800 5.400s2.600-2.200 2.800-5.400c-1.500 1.500-4 1.500-5.600 0z" fill="#5a3a20"/><path d="M46 39l-6 6 1.500 1.800 6.500-4z" fill="#95603a"/>'+
     '<circle cx="32.500" cy="44" r="4.300" fill="none" stroke="#fff0b8" stroke-width=".9"/><path d="M25 46.500h15l-2 5.500H27z" fill="#8a5c34"/><path d="M27 52l-2 4M38 52l2 4" stroke="#8a5c34" stroke-width="1.600"/><path d="M24.500 46.500l3-2 2 1.500 3-1.500 3 1.500 2-1.500 3 2z" fill="#e6c368"/><path d="M28 46c1-2.500 8-3 9.500-.3z" fill="#fffaf0"/><circle cx="32.500" cy="43.600" r="2.100" fill="#f2d2b2"/></g>';
  return '<svg xmlns="'+N+'" viewBox="0 0 '+W+' 250" aria-hidden="true">'+TANIM+o+'</svg>'
}
var CSS='.noel-g{position:absolute;pointer-events:none;z-index:21;line-height:0}.noel-g svg,.noel-a svg{display:block;overflow:visible;filter:drop-shadow(0 2px 2px rgba(40,25,8,.28))}'+
 '.noel-a{position:fixed;right:22px;bottom:14px;width:158px;z-index:90;padding:0;margin:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;outline-offset:4px}.noel-a svg{width:100%;height:auto}'+
 '.noel-a span{position:absolute;right:0;bottom:calc(100% + 8px);padding:9px 16px 10px;white-space:nowrap;background:#fffdf7;color:#6e1423;font:italic 400 19px/1.2 "EB Garamond",Georgia,serif;box-shadow:0 0 0 1px #b0924a,0 0 0 3px #fffdf7,0 0 0 4px #b0924a,0 10px 22px -8px rgba(40,25,8,.5);opacity:0;visibility:hidden;transform:translateY(5px);transition:opacity .25s,transform .25s,visibility .25s}'+
 '.noel-a:hover span,.noel-a:focus span{opacity:1;visibility:visible;transform:none}'+
 '@media (max-width:1240px){.noel-a{width:104px;right:12px;bottom:10px}}@media (max-width:640px){.noel-a{width:78px;right:8px;bottom:8px}.noel-a span{font-size:17px}}'+
 '@keyframes noel-i{0%,100%{opacity:1}50%{opacity:.35}}.noel-g .is,.noel-a .is{animation:noel-i 4.8s ease-in-out infinite}.i1{animation-delay:-1.2s!important}.i2{animation-delay:-2.400s!important}.i3{animation-delay:-3.600s!important}'+
 '@media (max-width:1240px){.noel-a.okur{width:64px;pointer-events:none}}'+
 '@media (prefers-reduced-motion:reduce){.noel-g .is,.noel-a .is{animation:none}}@media print{.noel-g,.noel-a{display:none}}';
function kur(){
  var h=document.querySelector('.Header h1,.Header .title,#noel-baslik');if(document.querySelector('.noel-a'))return;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var b=document.createElement('button');b.type='button';b.className='noel-a';b.setAttribute('aria-label','Mutlu Noeller');b.innerHTML=agac()+'<span>Mutlu Noeller</span>';document.body.appendChild(b);
  if(document.querySelector('.post-body iframe'))b.classList.add('okur');
  if(!h)return;var g=document.createElement('div');g.className='noel-g';document.body.appendChild(g);var son='';
  function yer(){
    var r=document.createRange();r.selectNodeContents(h);var k=r.getBoundingClientRect(),en=k.width,dar=innerWidth<700,an=[en|0,k.left|0,(k.top+scrollY)|0,dar].join();if(!en||an===son)return;son=an;
    var s=girland(en,dar);g.innerHTML=s.s;
    var orta=k.top+scrollY+k.height/2;g.style.left=(k.left+scrollX-(s.w-en)/2)+'px';g.style.top=Math.max(dar?0:2,orta-(dar?62:93))+'px'}
  yer();if(document.fonts)document.fonts.ready.then(yer);addEventListener('load',yer);addEventListener('resize',yer);
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',kur):kur();
})();
