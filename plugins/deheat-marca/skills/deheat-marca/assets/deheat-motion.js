// DeHeat · movimento pra deck e página em HTML (09/12/2026)
// Uso: <script src="deheat-motion.js"></script> no fim do <body>, e data-m nos elementos:
//   data-m="textura"  no bloco que envolve o <canvas data-t>: a textura sobe e aparece
//   data-m="sobe"     em título: sobe de trás de uma máscara, linha por linha (as linhas são as que o navegador quebrou; não precisa de <br>)
//   data-m="palavras" em frase de reel: entra palavra por palavra
//   data-m="aparece"  em texto de apoio, rótulo, selo, card: sobe um pouco e aparece
//   data-m="conta"    em número: conta do zero até o valor escrito
//   data-m="cresce"   em fio, barra e régua: cresce da esquerda
//   data-m="nitido"   no bloco que envolve o <canvas data-t>: a textura começa em pixel grosso e fica nítida em 4 degraus
//                     (data-m-de="60" muda o pixel do começo; precisa do termico.js na página)
// A ordem é a do HTML: cada elemento entra 0,12 s depois do anterior, e a textura sempre primeiro.
// data-m-d="1.2" fixa o atraso em segundos. O movimento roda quando o slide (a <section>) entra na tela: 40% dele à vista, ou 40% da altura da tela quando a seção é mais alta que ela.
// Roda uma vez, na primeira vez que a seção aparece. Não roda em impressão, em PDF nem com "reduzir movimento" ligado. DeHeatMotion.roda(slide) repete.
(function(){
const css=`
[data-m]{--md:0s}
.m-pronto [data-m="aparece"]{opacity:0}
.m-pronto [data-m="textura"]{opacity:0}
.m-pronto [data-m="cresce"]{transform:scaleX(0);transform-origin:left}
.m-l,.m-p,.m-w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.14em;margin-bottom:-.14em}.m-l{display:block}
.m-pronto .m-l>span,.m-pronto .m-p>span,.m-pronto .m-w>span{display:inline-block;transform:translateY(110%)}
.m-on [data-m="aparece"]{animation:m-ap .6s cubic-bezier(.2,.7,.2,1) var(--md) both}
.m-on [data-m="textura"]{animation:m-tx 1.6s cubic-bezier(.2,.7,.2,1) var(--md) both}
.m-on [data-m="cresce"]{animation:m-cr 1.6s cubic-bezier(.3,.6,.2,1) var(--md) both}
.m-on .m-l>span{animation:m-so .7s cubic-bezier(.2,.7,.2,1) calc(var(--md) + var(--mi)*.12s) both}
.m-on .m-w>span{animation:m-so .7s cubic-bezier(.2,.7,.2,1) calc(var(--md) + var(--mi)*.12s) both}
.m-on .m-p>span{animation:m-so .5s cubic-bezier(.2,.7,.2,1) calc(var(--md) + var(--mi)*.15s) both}
@keyframes m-ap{from{opacity:0;transform:translateY(.6em)}to{opacity:1;transform:none}}
@keyframes m-tx{from{opacity:0;transform:translateY(28%)}to{opacity:1;transform:none}}
@keyframes m-cr{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes m-so{from{transform:translateY(110%)}to{transform:none}}
@media print{.m-pronto [data-m],.m-pronto .m-l>span,.m-pronto .m-p>span,.m-pronto .m-w>span{opacity:1!important;transform:none!important;animation:none!important}}`;
const parado=matchMedia('(prefers-reduced-motion: reduce)').matches||new URLSearchParams(location.search).has('parado');
if(parado)return void(window.DeHeatMotion={roda(){}});
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));
const fatia=(el,cls,partes)=>{el.innerHTML=partes.map((t,i)=>`<span class="${cls}" style="--mi:${i}"><span>${t}</span></span>`).join(cls==='m-p'?' ':'');};
// título sem <br>: cada palavra ganha a própria máscara, e o atraso vem da linha em que o navegador a pôs
function palavras(el,cls='m-w'){let i=0;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);
  for(const n of ns){if(!n.textContent.trim())continue;const f=document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p))return f.appendChild(document.createTextNode(p));const o=document.createElement('span');o.className=cls;if(cls==='m-p')o.style.setProperty('--mi',i++);o.appendChild(document.createElement('span')).textContent=p;f.appendChild(o);});
    n.replaceWith(f);}}
function linhas(el){let top=null,i=-1;el.querySelectorAll('.m-w').forEach(s=>{const t=s.getBoundingClientRect().top;if(top===null||Math.abs(t-top)>4){i++;top=t;}s.style.setProperty('--mi',i);});return i+1;}
function prepara(s){
  let d=0;const els=[...s.querySelectorAll('[data-m]')];
  const fundo=e=>e.dataset.m==='textura'||e.dataset.m==='nitido';els.sort((a,b)=>fundo(b)-fundo(a)); // a textura entra primeiro
  for(const el of els){const m=el.dataset.m;
    if(m==='sobe'&&!el._m){el._m=1;if(/<br/i.test(el.innerHTML))fatia(el,'m-l',el.innerHTML.split(/<br\s*\/?>/i));else{palavras(el);el._w=1;}}
    if(m==='nitido'&&!el._m){el._m=1;el.querySelectorAll('canvas[data-t]').forEach(c=>{c._gFim=+c.dataset.g||10;c.dataset.g=+(el.dataset.mDe||60);if(window.Termico)Termico.pinta(c,Termico.tempo());});}
    if(m==='palavras'&&!el._m){el._m=1;palavras(el,'m-p');}
    if(m==='conta'&&!el._m){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,r;while((n=w.nextNode())&&!(r=n.textContent.match(/\d[\d.]*(?:,\d+)?/)));if(r){const t=n.textContent;const dec=(r[0].split(',')[1]||'').length;el._m={n,pre:t.slice(0,r.index),suf:t.slice(r.index+r[0].length),v:+r[0].replace(/\./g,'').replace(',','.'),dec,mil:r[0].includes('.')};}}
    const fixo=el.dataset.mD;el.style.setProperty('--md',(fixo!=null?+fixo:d)+'s');el._d=fixo!=null?+fixo:d;
    if(fixo==null)d+=m==='textura'||m==='nitido'?.9:m==='sobe'?.12*(el._w?linhas(el):el.querySelectorAll('.m-l').length)+.2:m==='palavras'?.15*el.querySelectorAll('.m-p').length+.2:m==='conta'?.3:.14;}
  s.classList.add('m-pronto');}
const fmt=(c,x)=>{let n=x.toFixed(c.dec).replace('.',',');if(c.mil)n=n.replace(/\B(?=(\d{3})+(?!\d))/g,'.');return c.pre+n+c.suf;};
function nitido(s,t0){s.querySelectorAll('[data-m="nitido"]').forEach(el=>{const cs=[...el.querySelectorAll('canvas[data-t]')];if(!cs.length||!window.Termico)return;
  cs.forEach(c=>{if(c._gFim==null)c._gFim=+c.dataset.g||10;const de=+(el.dataset.mDe||60),fim=c._gFim,passos=[de,de+(fim-de)/3,de+2*(fim-de)/3,fim].map(Math.round);
    passos.forEach((g,k)=>setTimeout(()=>{if(s._r!==t0)return;c.dataset.g=g;Termico.pinta(c,Termico.tempo());},(el._d+k*.5)*1000));});});}
function roda(s){s.classList.remove('m-on');void s.offsetWidth;s.querySelectorAll('[data-m="sobe"]').forEach(e=>{if(e._w)linhas(e);});s.classList.add('m-on');const t0=performance.now();s._r=t0;nitido(s,t0);
  const ns=[...s.querySelectorAll('[data-m="conta"]')].filter(e=>e._m&&e._m.v!=null);if(!ns.length)return;
  (function q(now){if(s._r!==t0)return;let vivo=false;for(const e of ns){const k=Math.min(1,Math.max(0,((now-t0)/1000-e._d)/1.4)),v=fmt(e._m,e._m.v*(1-Math.pow(1-k,3)));if(e._m.n.textContent!==v)e._m.n.textContent=v;if(k<1)vivo=true;}if(vivo)requestAnimationFrame(q);})(t0);}
function inicia(){const slides=new Set();document.querySelectorAll('[data-m]').forEach(e=>slides.add(e.closest('[data-slide],section,.slide')||e.parentElement));
  const io=new IntersectionObserver(es=>es.forEach(e=>{const s=e.target,ve=e.isIntersecting&&(e.intersectionRatio>=.4||e.intersectionRect.height>=innerHeight*.4);
    if(ve&&!s.classList.contains('m-on'))roda(s);}),{threshold:[0,.1,.2,.3,.4]});
  slides.forEach(s=>{prepara(s);io.observe(s);});}
window.DeHeatMotion={roda,inicia};
if(document.readyState==='loading')addEventListener('DOMContentLoaded',inicia);else inicia();
})();
