// DeHeat · movimento pra deck e página em HTML (09/12/2026)
// Uso: <script src="deheat-motion.js"></script> no fim do <body>, e data-m nos elementos:
//   data-m="textura"  no bloco que envolve o <canvas data-t>: a textura sobe e aparece
//   data-m="sobe"     em título: sobe de trás de uma máscara (cada <br> vira uma linha)
//   data-m="palavras" em frase de reel: entra palavra por palavra
//   data-m="aparece"  em texto de apoio, rótulo, selo, card: sobe um pouco e aparece
//   data-m="conta"    em número: conta do zero até o valor escrito
//   data-m="cresce"   em fio, barra e régua: cresce da esquerda
// A ordem é a do HTML: cada elemento entra 0,12 s depois do anterior, e a textura sempre primeiro.
// data-m-d="1.2" fixa o atraso em segundos. O movimento roda quando o slide (a <section>) entra na tela.
// Não roda em impressão, em PDF nem com "reduzir movimento" ligado. DeHeatMotion.roda(slide) repete.
(function(){
const css=`
[data-m]{--md:0s}
.m-pronto [data-m="aparece"]{opacity:0}
.m-pronto [data-m="textura"]{opacity:0}
.m-pronto [data-m="cresce"]{transform:scaleX(0);transform-origin:left}
.m-l,.m-p{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.14em;margin-bottom:-.14em}.m-l{display:block}
.m-pronto .m-l>span,.m-pronto .m-p>span{display:inline-block;transform:translateY(110%)}
.m-on [data-m="aparece"]{animation:m-ap .6s cubic-bezier(.2,.7,.2,1) var(--md) both}
.m-on [data-m="textura"]{animation:m-tx 1.6s cubic-bezier(.2,.7,.2,1) var(--md) both}
.m-on [data-m="cresce"]{animation:m-cr 1.6s cubic-bezier(.3,.6,.2,1) var(--md) both}
.m-on .m-l>span{animation:m-so .7s cubic-bezier(.2,.7,.2,1) calc(var(--md) + var(--mi)*.12s) both}
.m-on .m-p>span{animation:m-so .5s cubic-bezier(.2,.7,.2,1) calc(var(--md) + var(--mi)*.15s) both}
@keyframes m-ap{from{opacity:0;transform:translateY(.6em)}to{opacity:1;transform:none}}
@keyframes m-tx{from{opacity:0;transform:translateY(28%)}to{opacity:1;transform:none}}
@keyframes m-cr{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes m-so{from{transform:translateY(110%)}to{transform:none}}
@media print{.m-pronto [data-m],.m-pronto .m-l>span,.m-pronto .m-p>span{opacity:1!important;transform:none!important;animation:none!important}}`;
const parado=matchMedia('(prefers-reduced-motion: reduce)').matches||new URLSearchParams(location.search).has('parado');
if(parado)return void(window.DeHeatMotion={roda(){}});
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));
const fatia=(el,cls,partes)=>{el.innerHTML=partes.map((t,i)=>`<span class="${cls}" style="--mi:${i}"><span>${t}</span></span>`).join(cls==='m-p'?' ':'');};
function prepara(s){
  let d=0;const els=[...s.querySelectorAll('[data-m]')];
  els.sort((a,b)=>(b.dataset.m==='textura')-(a.dataset.m==='textura')); // a textura entra primeiro
  for(const el of els){const m=el.dataset.m;
    if(m==='sobe'&&!el._m){el._m=1;fatia(el,'m-l',el.innerHTML.split(/<br\s*\/?>/i));}
    if(m==='palavras'&&!el._m){el._m=1;fatia(el,'m-p',el.textContent.trim().split(/\s+/));}
    if(m==='conta'&&!el._m){const t=el.textContent,r=t.match(/\d[\d.]*(?:,\d+)?/);if(r){const dec=(r[0].split(',')[1]||'').length;el._m={pre:t.slice(0,r.index),suf:t.slice(r.index+r[0].length),v:+r[0].replace(/\./g,'').replace(',','.'),dec,mil:r[0].includes('.')};}}
    const fixo=el.dataset.mD;el.style.setProperty('--md',(fixo!=null?+fixo:d)+'s');el._d=fixo!=null?+fixo:d;
    if(fixo==null)d+=m==='textura'?.9:m==='sobe'?.12*el.querySelectorAll('.m-l').length+.2:m==='palavras'?.15*el.querySelectorAll('.m-p').length+.2:m==='conta'?.3:.14;}
  s.classList.add('m-pronto');}
const fmt=(c,x)=>{let n=x.toFixed(c.dec).replace('.',',');if(c.mil)n=n.replace(/\B(?=(\d{3})+(?!\d))/g,'.');return c.pre+n+c.suf;};
function roda(s){s.classList.remove('m-on');void s.offsetWidth;s.classList.add('m-on');const t0=performance.now();
  const ns=[...s.querySelectorAll('[data-m="conta"]')].filter(e=>e._m&&e._m.v!=null);if(!ns.length)return;
  s._r=t0;(function q(now){if(s._r!==t0)return;let vivo=false;for(const e of ns){const k=Math.min(1,Math.max(0,((now-t0)/1000-e._d)/1.4)),v=fmt(e._m,e._m.v*(1-Math.pow(1-k,3)));if(e.textContent!==v)e.textContent=v;if(k<1)vivo=true;}if(vivo)requestAnimationFrame(q);})(t0);}
function inicia(){const slides=new Set();document.querySelectorAll('[data-m]').forEach(e=>slides.add(e.closest('[data-slide],section,.slide')||e.parentElement));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)roda(e.target);else e.target.classList.remove('m-on');}),{threshold:.4});
  slides.forEach(s=>{prepara(s);io.observe(s);});}
window.DeHeatMotion={roda,inicia};
if(document.readyState==='loading')addEventListener('DOMContentLoaded',inicia);else inicia();
})();
