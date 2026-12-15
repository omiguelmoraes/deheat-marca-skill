// DeHeat · fundo térmico em dither (08/12/2026)
// Mesma forma do fundo térmico aprovado (semente 44), lida em pixel com trama ordenada.
// O pixel nunca fica menor que 6 px na tela, senão vira degradê. Só as miniaturas do guia (.fr e data-mini) ficam fora, porque mostram a peça inteira reduzida.
// Uso: <canvas data-t data-ramp="temp" data-g="10" data-z="1.4" data-flip="x" data-campo="vale" data-pulso></canvas>
(function(){
const RAMP={
  temp:['#0f1b24','#152d50','#5a3a6a','#9c3150','#ef7c3d','#f0c060'],
  frio:['#0f1b24','#143050','#1f508c','#4683cb','#a9c8f0'],
  quente:['#2a1411','#682a1c','#b64c2b','#ee803e','#f3b257'],
  verde:['#121c10','#2f3f27','#45603a','#5a7a49','#7fa866','#b9dba3'],
  marrom:['#1f0f0c','#63352c','#8f4e3d','#b86d56','#ca715a','#e6b89c'],
  areia:['#fbf6ec','#ecdcbf','#dfc9a3','#cdb086','#b3946a','#8f6f47'],
  claro:['#ffffff','#d5e2ea','#a9c8f0','#4683cb','#1f508c','#152d50'],
  gelo:['#eef3f6','#d5e2ea','#a9c8f0','#4683cb','#1f508c','#152d50']
};
const RITMO={temp:1,frio:.5,quente:1.35,verde:.6,marrom:.6,areia:.6,claro:.6,gelo:.6};
const L=(a,b,t)=>a+(b-a)*t, cl=x=>Math.max(0,Math.min(1,x)), TAU=6.283185, T0=-.5; // T0: quanto a forma se estende pra fora (borda suave)
function rng(seed){let s=seed;return()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296;};}
const O={seed:44,c0:[.66,1.55],c1:[.84,1.02],r0:.8,r1:.1,K:[2,3,5,7],A:[.1,.13,.09,.05],drift:3.2,sx:.8,sy:1.3};
{const R=rng(O.seed);O.ph=O.K.map(()=>R()*6.283);O.dr=O.K.map(()=>(R()-.5)*O.drift);}
const DENTRO={
  tex(tt,x,y,w,h){const dx=(x-L(O.c0[0],O.c1[0],tt)*w)/O.sx,dy=(y-L(O.c0[1],O.c1[1],tt)*h)/O.sy,th=Math.atan2(dy,dx);let m=1;
    for(let z=0;z<4;z++)m+=O.A[z]*Math.sin(O.K[z]*th+O.ph[z]+O.dr[z]*tt);return Math.hypot(dx,dy)<Math.max(w,h)*L(O.r0,O.r1,tt)*m;},
  vale(tt,x,y,w,h){const k=(tt-T0)/(1-T0),u=x/w,a=Math.min(1,Math.abs(u-.5)*2),s=Math.pow((1-Math.cos(Math.PI*a))/2,1.25),yE=h*L(.26,1,k),yC=h*L(.84,1.4,k);
    return y>yC-(yC-yE)*s+h*.018*Math.sin(u*9+tt*3.1)*(.4+.6*s);},
  // encosta: metade do vale, o calor sobe gradual por um lado
  encosta(tt,x,y,w,h){const k=(tt-T0)/(1-T0),u=x/w,a=Math.min(1,Math.max(0,u)),s=Math.pow((1-Math.cos(Math.PI*a))/2,.42),yE=h*L(-.7,.72,k),yC=h*L(1.03,1.4,k);
    return y>yC-(yC-yE)*s+h*.02*Math.sin(u*7+tt*3.1)*(.4+.6*s);},
  base(tt,x,y,w,h){const u=x/w;return y>h*(L(.5,1.04,(tt-T0)/(1-T0))+.05*Math.sin(u*5.2+1.3+tt*2.4)+.03*Math.sin(u*11.5-tt*3.1));}
};
// ruído suave (valor + oitavas), pra forma orgânica
function hsh(i,j){let n=(i*374761393+j*668265263)|0;n=(n^(n>>>13))*1274126177|0;return ((n^(n>>>16))>>>0)/4294967296;}
function vn(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return L(L(hsh(i,j),hsh(i+1,j),u),L(hsh(i,j+1),hsh(i+1,j+1),u),v);}
function fbm(x,y){return (vn(x,y)+.5*vn(x*2+11.3,y*2+4.7)+.25*vn(x*4+2.1,y*4+8.9))/1.75;}
// campos contínuos: preenchem o quadro inteiro, do frio ao quente
const CONT={
  // foco: o calor irradia de um canto (embaixo à direita) e esfria até o canto oposto
  mancha(x,y,w,h,sd){const k=1.35/1920,px=x*k+sd*7.3,py=y*k+sd*3.1,wx=px+.7*fbm(px+5.2,py+1.3),wy=py+.7*fbm(px+1.7,py+9.2),n=fbm(wx,wy),
    dx=(w-x)/w,dy=(h-y)/h,d=Math.min(1,Math.hypot(dx,dy)/1.2);return cl((n-.5)*1.7+.5+.75*(.5-d));},
  // grad: o calor sobe de baixo, em faixas levemente onduladas
  grad(x,y,w,h){const u=x/w,t=y/h;return cl(t*1.06-.04+.07*Math.sin(u*4.3+.7)+.035*Math.sin(u*9.7+2.2));},
  // teto: faixas de calor descem do topo em onda, embaixo fica liso pro texto
  teto(x,y,w,h){const U=x/h,t=y/h;return cl(.88*(1-t/(.42+.09*U+.2*Math.sin(U*1.4+.2)+.08*Math.sin(U*3.3+1.5))));},
  orla(x,y,w,h){const u=x/w,t=y/h;return cl(t*1.25-.3+.2*Math.sin(u*5.3+.7)+.11*Math.sin(u*12.7+2.2)+.05*Math.sin(u*27+1.3));},
  // pico: o calor sobe pelo meio e deixa os cantos de cima livres
  pico(x,y,w,h){const u=x/w,t=y/h,k=Math.exp(-Math.pow((u-.5)/.3,2));return cl(t+.6*k-.5+.03*Math.sin(u*9+1));},
  // faixa: uma linha de calor atravessa o quadro e deixa em cima e embaixo livres
  faixa(x,y,w,h){const u=x/w,t=y/h,c=.58+.05*Math.sin(u*4.2+.6)+.025*Math.sin(u*11+2);return cl(1-Math.abs(t-c)*2.1);},
  // lateral: o calor vem de uma parede, de um lado inteiro do quadro
  lateral(x,y,w,h){const u=x/w,t=y/h;return cl(u*1.08-.1+.06*Math.sin(t*4.1+.4)+.03*Math.sin(t*10.3+1.7));},
  // labareda: línguas de calor que sobem da base
  labareda(x,y,w,h){const t=1-y/h,u=x/w*(w/h>1?1:.62)+.05*Math.sin(t*5.2+1.1)+.16*t;
    const p=q=>1-Math.pow(Math.abs(Math.sin(q)),.8),alt=.34+.44*p(Math.PI*(u*2.3+.18))+.2*p(Math.PI*(u*5.1+.63));return cl(1.06-t/alt*.98);}
};
// nível contínuo: 0 longe da forma, 1 no núcleo
function campo(nome,x,y,w,h,sd){if(CONT[nome])return CONT[nome](x,y,w,h,sd||0);const f=DENTRO[nome]||DENTRO.tex;if(!f(T0,x,y,w,h))return 0;if(f(1,x,y,w,h))return 1;let a=T0,b=1;for(let i=0;i<13;i++){const m=(a+b)/2;f(m,x,y,w,h)?a=m:b=m;}return (a-T0)/(1-T0);}
const B8=(()=>{let m=[[0]];for(let n=1;n<8;n*=2){const r=[];for(let y=0;y<2*n;y++){r.push([]);for(let x=0;x<2*n;x++)r[y].push(4*m[y%n][x%n]+[[0,2],[3,1]][y<n?0:1][x<n?0:1]);}m=r;}return m.map(r=>r.map(v=>(v+.5)/64));})();
// data-escala: o quadro aparece reduzido na página (os modelos de slide no guia), então a tela é desenhada no tamanho que se vê
function dims(c){if(c._fix)return c._fix;const k=+(c.closest('[data-escala]')||{dataset:{escala:1}}).dataset.escala||1;return{w:c.clientWidth*k,h:c.clientHeight*k,dpr:Math.min(2,devicePixelRatio||1)};}
const chave=c=>c.width+'x'+c.height+Object.entries(c.dataset).join();
function prepara(c){const d=c.dataset,w=1920,e=c.width/w,h=c.height/e,g=+d.g||10,fr=!c._fix&&c.clientWidth&&c.closest('.fr'),qd=fr||(!c._fix&&c.clientWidth&&c.closest('.sl')),ep=qd?qd.clientWidth*c.width/c.clientWidth/w:e,px=Math.max(1,Math.round(g*ep),!c._fix&&c.clientWidth?Math.round((fr||'mini' in d?(innerWidth<700?5:0):6)*c.width/c.clientWidth):1),z=+d.z||1,fl=d.flip||'',nx=Math.ceil(c.width/px),ny=Math.ceil(c.height/px),V=new Float32Array(nx*ny),r0=+d.r0||.3,r1=+d.r1||.7;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const sx=(i+.5)*px/e,sy=(j+.5)*px/e,x=fl.includes('x')?w-sx:sx,y=fl.includes('y')?h-sy:sy;
    let v=campo(d.campo||'tex',w-(w-x)/z,h-(h-y)/z,w,h,+d.seed||0);
    if(d.respiro==='esq')v*=cl((sx/w-r0)/(r1-r0));if(d.respiro==='cima')v*=cl((sy/h-r0)/(r1-r0));
    V[j*nx+i]=v;}
  Object.assign(c,{_V:V,_px:px,_nx:nx,_ny:ny,_k:chave(c)});}
function ajusta(c){const D=dims(c);if(!D.w||!D.h)return false;const W=Math.round(D.w*(D.dpr||1)),H=Math.round(D.h*(D.dpr||1));
  if(c.width!==W||c.height!==H){c.width=W;c.height=H;}if(c._k!==chave(c))prepara(c);return true;}
// cor (índice na rampa) de cada célula no instante t
function niveis(c,t,cada){const d=c.dataset,r=d.ramp||'temp',N=RAMP[r].length-1,{_V:V,_nx:nx,_ny:ny}=c,pul='pulso' in d,W=TAU/7,tt=t*RITMO[r],gam=+d.gama||1.5;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let u=V[j*nx+i];if(u<=0)continue;if(pul)u+=.035*Math.sin(W*(tt-(1-u)*3.2));
    const p=Math.pow(cl(u),gam)*N,k=Math.min(N-1,Math.floor(p)),q=k+((p-k)>B8[j&7][i&7]?1:0);if(q)cada(i,j,q);}}
function pinta(c,t){if(!ajusta(c))return;const d=c.dataset,an=RAMP[d.ramp||'temp'],N=an.length-1,px=c._px,ctx=c.getContext('2d'),pt=d.forma==='ponto';
  ctx.setTransform(1,0,0,1,0,0);if('vazio' in d)ctx.clearRect(0,0,c.width,c.height);else{ctx.fillStyle=an[0];ctx.fillRect(0,0,c.width,c.height);}
  const cam=[];for(let j=1;j<=N;j++)cam.push(new Path2D());
  niveis(c,t,(i,j,q)=>{if(pt){cam[q-1].moveTo((i+.9)*px,(j+.5)*px);cam[q-1].arc((i+.5)*px,(j+.5)*px,px*.4,0,TAU);}else cam[q-1].rect(i*px,j*px,px,px);});
  for(let j=1;j<=N;j++){ctx.fillStyle=an[j];ctx.fill(cam[j-1]);}}
// o mesmo quadro em vetor, pra impressão
function svg(c,t){if(!ajusta(c))return'';const an=RAMP[c.dataset.ramp||'temp'],N=an.length-1,px=c._px,D=Array.from({length:N},()=>[]);let li=-2,lj=-1,lq=0,ini=0;
  const fecha=()=>{if(lq)D[lq-1].push(`M${ini*px} ${lj*px}h${(li-ini+1)*px}v${px}h${-(li-ini+1)*px}z`);};
  niveis(c,t,(i,j,q)=>{if(j===lj&&i===li+1&&q===lq){li=i;return;}fecha();ini=li=i;lj=j;lq=q;});fecha();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${c.width} ${c.height}" width="${c.width}" height="${c.height}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="${an[0]}"/>${D.map((p,k)=>`<path fill="${an[k+1]}" d="${p.join('')}"/>`).join('')}</svg>`;}
const q=new URLSearchParams(location.search),parado=q.has('t');let tAc=+q.get('t')||0,t0=performance.now(),CS=[];
function tudo(){CS=[...document.querySelectorAll('canvas[data-t]')];CS.forEach(c=>pinta(c,tAc));}
// O pulso é lento (ciclo de 5 a 14 s), então 12 quadros por segundo bastam. A 60 a página engasga quando há várias texturas na tela.
let tP=0;
function quadro(now){tAc+=Math.min(.1,(now-t0)/1000);t0=now;if(now-tP>=80){tP=now;for(const c of CS)if('pulso' in c.dataset){const b=c.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight)pinta(c,tAc);}}requestAnimationFrame(quadro);}
window.Termico={RAMP,RITMO,pinta,svg,tudo,tempo:()=>tAc};
addEventListener('resize',tudo);
addEventListener('DOMContentLoaded',()=>{tudo();if(!parado)requestAnimationFrame(quadro);});
})();
