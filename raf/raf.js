(function(){
var CSS=":host{all:initial;display:block;margin:0;color:#29231a;font:400 18px/1.4 \"EB Garamond\",Georgia,serif}.raf{color:#29231a;font:400 18px/1.4 \"EB Garamond\",Georgia,serif;text-align:left;--ahsap:#4a2f1c;position:relative;padding:14px 14px 0;border-radius:3px;background:linear-gradient(90deg,#3a2415,#5b3b24 1.2%,#4a2f1c 2%,#4a2f1c 98%,#5b3b24 98.8%,#3a2415);box-shadow:0 22px 44px -18px rgba(50,30,12,.55),inset 0 1px 0 rgba(255,225,170,.25);-webkit-tap-highlight-color:transparent}.raf *{box-sizing:border-box}.kat{position:relative;height:308px;perspective:1500px;perspective-origin:50% 12%;background:radial-gradient(90% 120% at 50% 100%,rgba(255,205,130,.16),transparent 70%),linear-gradient(#170d06 0,#2a190e 26%,#38230f 100%);box-shadow:inset 14px 0 18px -10px #0c0603,inset -14px 0 18px -10px #0c0603}.kat.one{z-index:5}.sira{position:absolute;inset:0 0 0 0;display:flex;align-items:flex-end;justify-content:center;transform-style:preserve-3d;margin:0;padding:0;list-style:none}.yer{position:relative;flex:none;transform-style:preserve-3d;margin:0;padding:0}.yer.ilk{margin-left:26px}.yer a{position:absolute;inset:-10px 0 0;z-index:2;outline:0;transform:translateZ(1px);cursor:pointer}.kitap{position:absolute;inset:0;transform-style:preserve-3d;pointer-events:none;transition:transform .5s cubic-bezier(.2,.75,.25,1)}.yer.acik .kitap{transform:translate3d(var(--kay,0px),-20px,150px) rotateY(-56deg)}.sirt,.kapak,.ust{position:absolute;backface-visibility:hidden}.sirt{inset:0;border-radius:3px 3px 1px 1px;background:linear-gradient(90deg,rgba(0,0,0,.42),rgba(255,255,255,.2) 22%,rgba(255,255,255,.05) 48%,rgba(0,0,0,.4)),var(--r);color:var(--yazi);overflow:hidden;box-shadow:inset 0 0 1px rgba(0,0,0,.6)}.sirt:before,.sirt:after{content:\"\";position:absolute;left:0;right:0;height:7px;border:solid var(--yazi);border-width:1px 0;opacity:.75}.sirt:before{top:15px}.sirt:after{bottom:15px}.sirt span{position:absolute;inset:30px 0;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;text-orientation:sideways;white-space:nowrap;font-weight:500;line-height:1;letter-spacing:.01em}.kapak{left:100%;top:0;bottom:0;width:var(--d);transform-origin:0 50%;transform:rotateY(90deg);background:var(--r);overflow:hidden;border-radius:0 2px 2px 0}.kapak img{position:absolute;inset:0;width:100%;height:100%;display:block}.kapak b{position:absolute;inset:9px;border:1px solid var(--yazi);outline:1px solid var(--yazi);outline-offset:-4px;padding:34px 14px;font-weight:500;font-size:20px;line-height:1.15;text-align:center;color:var(--yazi)}.kapak b i{display:block;margin-top:16px;font-size:15px;font-weight:400}.kapak:after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.28),rgba(255,255,255,.22) 4%,rgba(0,0,0,.1) 7%,transparent 12%),linear-gradient(105deg,transparent 42%,rgba(255,250,225,.6) 50%,transparent 58%);background-size:100% 100%,320% 100%;background-position:0 0,120% 0;background-repeat:no-repeat}.yer.acik .kapak:after{background-position:0 0,-60% 0;transition:background-position .95s .16s ease-out}.kapak:before{content:\"\";position:absolute;inset:0;z-index:2;background:#1a0e05;opacity:.5;transition:opacity .4s}.yer.acik .kapak:before{opacity:0}.kapak,.sirt{transition:box-shadow .4s}.yer.acik .kapak{box-shadow:0 0 0 1.5px #f3d58a,0 0 34px 10px rgba(255,205,110,.75)}.yer.acik .sirt{box-shadow:0 0 0 1px #f3d58a,0 0 26px 6px rgba(255,205,110,.55)}.ust{left:0;right:0;bottom:100%;height:var(--d);transform-origin:50% 100%;transform:rotateX(90deg);background:repeating-linear-gradient(90deg,#efe5cd 0 1px,#d9cba9 1px 2px);border:solid var(--r);border-width:0 2px}.golge{position:absolute;left:-6px;right:-6px;bottom:-3px;height:10px;background:radial-gradient(50% 50%,rgba(0,0,0,.65),transparent);pointer-events:none}.tahta{position:relative;height:30px;margin:0 -14px;background:linear-gradient(rgba(255,220,160,.35),transparent 2px),linear-gradient(#6d4729,#4a2f1c 60%,#33200f);box-shadow:0 9px 14px -5px rgba(0,0,0,.55)}.kat+.tahta+.kat{margin-top:0}.levha{position:absolute;top:5px;transform:translateX(-50%);padding:0 12px;height:20px;border-radius:2px;white-space:nowrap;font-size:14.5px;font-weight:500;line-height:20px;color:#3a2609;background:linear-gradient(#ecd595,#c49d4b);box-shadow:0 1px 2px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,246,210,.55)}.not{position:absolute;z-index:20;width:236px;padding:15px 18px 14px;background:#fffdf7;color:#29231a;box-shadow:0 0 0 1px #b0924a,0 0 0 4px #fffdf7,0 0 0 5px #b0924a,0 16px 30px -8px rgba(0,0,0,.65);opacity:0;visibility:hidden;transform:translateY(6px);transition:opacity .22s,transform .22s,visibility .22s;pointer-events:none}.not.var{opacity:1;visibility:visible;transform:none;transition-delay:.14s}.not strong{display:block;font-weight:500;font-size:21px;line-height:1.16;color:#6e1423;text-wrap:balance}.not span{display:block;margin-top:7px;font-size:17px;line-height:1.25}.not em{display:block;margin-top:3px;font-size:16px;color:#6f6553}.not a{display:none;margin-top:9px;color:#6e1423;font-weight:500;font-size:18px;text-underline-offset:3px;text-decoration-color:#b0924a;padding:4px 0}@media (hover:none){.not.var{pointer-events:auto}.not a{display:inline-block}}@media (max-width:640px){.raf{padding:10px 10px 0}.tahta{margin:0 -10px}.not{width:auto;left:16px!important;right:16px}}@media (prefers-reduced-motion:reduce){.kitap,.not,.yer.acik .kapak:after{transition:none}}";
var ev=document.getElementById('oel-raf');if(!ev||ev.shadowRoot)return;
var S='https://www.oraetlaboratr.org/p/',KOK='https://oraetlabora-tr.github.io/raf/';
// no|bolum|ad|sirttaki ad|yazar|yil|sayfa|renk|adres (D: Drive, F: FlipHTML5)
var K=`30|0|Katolik Kilisesi Din ve Ahlak İlkeleri (1. Kısım)|Din ve Ahlak İlkeleri 1. Kısım|Çeviren: Dominik Pamir|2000|358|#7d1f2c|katolik-kilisesi-din-ve-ahlak-ilkeleri_1
31|0|Katolik Kilisesi Din ve Ahlak İlkeleri (2. Kısım)|Din ve Ahlak İlkeleri 2. Kısım|Çeviren: Dominik Pamir|2000|358|#7d1f2c|katolik-kilisesi-din-ve-ahlak-ilkeleri_1
32|0|YOUCAT: Gençler İçin Katolik Kilisesi Din ve Ahlak İlkeleri|YOUCAT|Papa XVI. Benedikt’in önsözüyle|2020|311|#c9b98e|katolik-kilisesi-din-ve-ahlak-ilkeleri
1|0|Hristiyanlığa Giriş||Thomas Michel|2024|126|#7d6312|hristiyanlga-giris-thomas-michel
2|0|Didake: En Eski Hristiyan İbadet Kılavuzu|Didake|Marc Madrigal|2015|39|#6e1423|didake-en-eski-hristiyan-ibadet-klavuzu
3|0|Efkaristiya: Ayini Kutlamak|Efkaristiya|Vigilio Covi|2006|50|#e6dcc3|efkaristiya-ayini-kutlamak_27
4|0|Nasıralı İsa||Papa XVI. Benedikt (Joseph Ratzinger)|2010|335|#8a3a1c|nasral-isa-papa-xvi-benedikt_27
5|0|Türkçe Katolik Kilise Duaları||Derleyen: Petrus Antonius||130|#efe6d0|turkce-katolik-kilise-dualar
6|0|Yetmiş Kere Yedi Kez||Aziz Pavlus Katolik Kilisesi, Konya|2010|18|#2f6b4f|yetmis-kere-yedi-kez-affedin-ve
7|0|İman Açıklaması||Papa VI. Paulus|2013|12|#34302b|iman-acklamas-papa-vi-paulus
8|0|Sorabilir miyiz?||Xavier Jacob|2015|60|#24405a|sorabilir-miyiz-xaver-jacob
9|0|Rab’bin Duası||Arhimandrit Yeorgios|2022|60|#5a6b34|kitaplar-rabbin-duas
10|0|Bizdeki Umut||Pietro Rossano|1983|46|#6d6a66|kitaplr-bizdeki-umut
11|0|Kutsal Sırlar||||38|#e9dcae|kitaplar-kutsal-srlar
12|0|Tanrı’nın İsteğini Bilmek||Steve Clark|1985|46|#1f2430|kitaplar-tanrnn-istegini-bilmek
13|0|Yaşam Ekmeği||David A. Rosage|1985|80|#c49a12|kitaplar-yasam-ekmegi-david-e-rosage
33|0|Aziz Pederlerin Sesi 1: Dua|Aziz Pederlerin Sesi 1: Dua|Münzevi Aziz Nilos|2008|18|#3c5a4a|kitaplar-aziz-pederlerin-sesi-1-dua
14|0|Aziz Pederlerin Sesi 3: Ölülerin Dirilişi|Aziz Pederlerin Sesi 3|Kudüslü Aziz Kirillos|2008|16|#4a2a4d|kitaplar-aziz-pederlerin-sesi-3
15|0|Mukaddes İkonalar Üzerine Üç Risâle|Mukaddes İkonalar|Aziz Şamlı Yuhanna||18|#8c4a1e|kitaplar-mukaddes-ikonalar-uzerine-uc
16|0|Katekümenlere Yönelik Talimatlar||Aziz Altınağızlı Yuhanna||13|#27507a|kitaplar-katekumenlere-yonelik
17|1|Bizans’tan Günümüze İstanbul Latin Cemaati ve Kilisesi|İstanbul Latin Cemaati|Rinaldo Marmara|2006|261|#8b4a55|bizans-imparatorlugundan-gunumuze
18|1|Kilise Babaları||Marc Madrigal|2015|70|#6e1423|kilise-babalar-marc-madrigal
19|1|Konsiller Tarihi: İznik’ten II. Vatikan’a|Konsiller Tarihi|Francis Dvornik|1990|118|#3f8f98|konsiller-tarihi-iznikten-ii-vatikana
20|1|Batı Felsefesi Tarihi: Katolik Felsefesi|Batı Felsefesi Tarihi|Bertrand Russell||218|#2b3a2f|bat-felsefesi-tarihi-katolik-felsefesi
21|2|Hristiyan Türkler||Marc Madrigal|2015|38|#6e1423|hristiyan-turkler-marc-madrigal
34|2|Büyük Şehit Aziz Georgios||||25|#7a4a1c|azizler-buyuk-sehit-aziz-georgios
22|2|İtiraflar||Aziz Augustinus|2010|509|#2450a0|itiraflar-augustinus
23|2|Türk Dostu Papa Roncalli||Rinaldo Marmara|2006|30|#8d7a68|D1XJ4gWNh0lUNCpTCtrJxmqw8PQLvckbR9
24|2|Roma Tatlı Yuva||Scott ve Kimberly Hahn|2025|108|#1d2d4a|roma-tatl-yuva-ceviri-nihad-nicolas
25|2|Aziz Antuan’ın Hayatı||Giovanni Colasanti|1988|53|#5b3a22|aziz-antuann-hayat-giovanni-colasanti
26|3|Ruhsal Egzersizler||Loyolalı Aziz Ignatius|2010|260|#7a1c1c|ruhsal-egzersizler-aziz-ignatus-loyola
27|3|Bir Rus Gezgincinin Anıları||||96|#34506b|D1jOk7qvTUE3gy5ZHh0nckP3ncEWmSlFHd
28|3|Mesih’e Benzemek||Thomas à Kempis||288|#4b2e1a|D1-CZXEqmcQG_g94nhtkYudO0kqiLkLHgC
29|3|Ruhumun Öyküsü||Lisieuxlü Azize Tereza||796|#8a5a63|D18TfkFZA7AKOFc4JTOhqU-ozqw7L4ls3p`.split('\n').map(function(l){var p=l.split('|'),a=p[8],n=+p[0];return {b:+p[1],ad:p[2],s:p[3]||p[2],y:p[4],t:p[5],n:+p[6],r:p[7],dis:/^[DF]/.test(a),
a:a[0]==='D'?'https://drive.google.com/file/d/'+a.slice(1)+'/view':a[0]==='F'?'https://online.fliphtml5.com/oraetlabora-turkce/'+a.slice(1)+'/':S+a+'.html',
k:n===20||n===27||n===34?'':KOK+'kapak/'+(n===31?30:n)+'.webp'}});
var B=['İlahiyat','Tarih & Felsefe','Biyografi','Mistik & Ruhsallık'];
var golge=ev.attachShadow({mode:'open'}),stil=document.createElement('style');stil.textContent=CSS;
var raf=document.createElement('div'),not=document.createElement('div'),acik=null,son=0,dokun=false,D=168;
raf.className='raf';golge.append(stil,raf);not.className='not';not.setAttribute('role','status');
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function parlak(h){var n=parseInt(h.slice(1),16);return ((n>>16)*299+(n>>8&255)*587+(n&255)*114)/1000}
var olc=document.createElement('canvas').getContext('2d');
K.forEach(function(k,i){
  k.g=Math.round(Math.max(27,Math.min(62,24+Math.sqrt(k.n)*1.75)));
  k.h=232+[14,0,22,8,30,4,18][i%7];
});
function yap(){
  kapat();raf.textContent='';son=raf.clientWidth;
  var en=son-parseFloat(getComputedStyle(raf).paddingLeft)*2-24,sat=[],s=null,w=0;
  // satirlara dengeli dagit
  function ekle(L,en,bosluk){
    var top=L.reduce(function(a,k){return a+k.g},0)+bosluk,adet=Math.ceil(top/en),R;
    do{R=[];s=null;var hedef=Math.min(en,top/adet+22);
      L.forEach(function(k){var bos=s&&s[s.length-1].b!==k.b?26:0;if(!s||w+bos+k.g>hedef){s=[];R.push(s);w=0;bos=0}s.push(k);w+=bos+k.g});
    }while(R.length>adet&&++adet<L.length);
    sat=sat.concat(R);
  }
  if(en<520)B.forEach(function(_,b){ekle(K.filter(function(k){return k.b===b}),en,0)});else{ekle(K.filter(function(k){return !k.b}),en,0);ekle(K.filter(function(k){return k.b}),en,52)}
  var genis=Math.max.apply(0,sat.map(function(s){return s.reduce(function(a,k,j){return a+k.g+(j&&s[j-1].b!==k.b?26:0)},0)})),kat0=Math.min(1.32,(en-10)/genis);
  sat.forEach(function(s){
    var kat=el('div','kat'),ul=el('ul','sira'),tah=el('div','tahta');
    s.forEach(function(k,j){
      var li=el('li','yer'+(j&&s[j-1].b!==k.b?' ilk':'')),a=el('a'),kt=el('div','kitap'),sr=el('div','sirt'),sp=el('span','',k.s),kp=el('div','kapak'),b=el('b','',k.ad);
      var g=li.g=Math.round(k.g*kat0);
      li.style.cssText='width:'+g+'px;height:'+k.h+'px;--r:'+k.r+';--d:'+D+'px;--yazi:'+(parlak(k.r)>150?'#5a2a12':'#f0d9a0');
      olc.font='500 20px "EB Garamond",Georgia,serif';
      sp.style.fontSize=Math.min(23,g*.6,20*(k.h-68)/olc.measureText(k.s).width).toFixed(1)+'px';
      a.href=k.a;if(k.dis){a.target='_blank';a.rel='noopener'}a.setAttribute('aria-label',[k.ad,k.y,k.t].filter(Boolean).join(', '));
      if(k.y)b.appendChild(el('i','',k.y));kp.appendChild(b);
      if(k.k){var im=el('img');im.alt='';im.onerror=function(){im.remove()};im.src=k.k;kp.appendChild(im)}
      sr.appendChild(sp);kt.append(el('div','golge'),el('div','ust'),kp,sr);li.append(kt,a);ul.appendChild(li);
      li.k=k;
      li.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')ac(li)});
      li.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')kapat()});
      a.addEventListener('pointerdown',function(e){dokun=e.pointerType!=='mouse'});
      a.addEventListener('focus',function(){if(!dokun)ac(li)});
      a.addEventListener('blur',function(){if(!dokun)kapat()});
      a.addEventListener('click',function(e){if(dokun&&acik!==li){e.preventDefault();ac(li)}});
    });
    kat.appendChild(ul);raf.append(kat,tah);
    var gr={};[].forEach.call(ul.children,function(li){(gr[li.k.b]=gr[li.k.b]||[]).push(li)});
    Object.keys(gr).forEach(function(b){var f=gr[b][0],l=gr[b][gr[b].length-1],p=el('div','levha',B[b]);p.style.left=(f.offsetLeft+l.offsetLeft+l.offsetWidth)/2+(tah.offsetWidth-kat.offsetWidth)/2+'px';tah.appendChild(p);
      var tas=p.offsetWidth-(l.offsetLeft+l.offsetWidth-f.offsetLeft);if(tas>20)p.style.fontSize='12px'});
  });
  raf.appendChild(not);
}
function ac(li){
  if(acik===li)return;if(acik)birak();acik=li;
  var k=li.k,W=raf.clientWidth,kat=li.parentNode.parentNode,dar=W<600,x=li.offsetLeft+kat.offsetLeft,m=W/2;
  // acilan kapagin perdedeki yeri: one gelince yaklasik 1,11 kat buyur
  var o=1500/(1500-150),c=x+li.g/2,sol=(c-m)*o+m-li.g*.35,sag=sol+li.g*.6+D*.93,kay=0,n=236,ara=24;
  if(dar){if(sag>W-12)kay=W-12-sag;if(sol+kay<12)kay=12-sol}
  else{var sagda=sag+ara+n<W-8;if(!sagda&&sag>W-14)kay=W-14-sag}
  li.style.setProperty('--kay',kay/o+'px');li.classList.add('acik');kat.classList.add('one');
  not.textContent='';not.appendChild(el('strong','',k.ad));if(k.y)not.appendChild(el('span','',k.y));if(k.t)not.appendChild(el('em','','Basım: '+k.t));
  var a=el('a','','Kitabı aç');a.href=k.a;if(k.dis){a.target='_blank';a.rel='noopener'}not.appendChild(a);
  if(dar){not.style.top=kat.offsetTop+kat.offsetHeight+22+'px'}
  else{not.style.left=(sagda?sag+ara:sol+kay-ara-n)+'px';not.style.top=kat.offsetTop+Math.max(20,(kat.offsetHeight-not.offsetHeight)/2+10)+'px'}
  not.classList.add('var');
}
function birak(){acik.classList.remove('acik');acik.parentNode.parentNode.classList.remove('one')}
function kapat(){if(acik)birak();acik=null;not.classList.remove('var')}
document.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'&&e.target!==ev)kapat()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')kapat()});
yap();if(document.fonts)document.fonts.ready.then(yap);
addEventListener('resize',function(){if(Math.abs(raf.clientWidth-son)>4)yap()});
})();
