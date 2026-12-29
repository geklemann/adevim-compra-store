// © 2026 GK Soluções Empresariais LTDA (CNPJ 60.180.675/0001-91) · Todos os direitos reservados. Veja LICENSE e AUTORIA.md.
'use strict';
// O conforto de uso no Jarvis E-Commerce (27/12/2026, pedido do dono: o que os outros apps ganharam na leva 4 da evolução,
// aqui na estrutura clássica dele): a tela compacta, o modo apresentação, as telas recentes (Ctrl+E), o "continuar de onde
// parou" e a tela dividida. Só apresentação e navegação: nenhum dado passa por aqui, e a tela que a pessoa não vê não
// aparece. Guarda por pessoa no navegador; no site da GK, também na conta dela (padrao-loja-gk.js › prefs), para valer nos
// outros aparelhos. Diário: docs/modulos/ecommerce-padrao.md › Conforto de uso. Teste: testes/ecom_conforto.test.mjs.
(()=>{
const doc=typeof document!=='undefined'?document:null;
const DIAS=14,MAX=10,LARGURA=1100;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inicio=()=>{try{return window.Perfis?.inicio?.()||'resumo'}catch{return 'resumo'}};
const nome=id=>(typeof navItems!=='undefined'&&navItems.find(n=>n[0]===id)?.[2])||'';
const vejo=id=>!!nome(id)&&window.Perfis?.paginaVisivel?.(id)!==false;
const empresa=()=>window.Cloud?.ws||'local';
const chave=()=>`jv-ecom-conforto:${window.Cloud?.session?.user?.id||'local'}`;
/** Este é o lado de uma tela dividida? (o quadro é sempre do mesmo site e marcado aqui) */
const noLado=(w=window)=>{try{return w.top!==w&&w.frameElement?.dataset?.jarvisLado==='1'}catch{return false}};

// ── O que fica guardado: { em, densidade, telas: { <empresa>: { ultima: { id, em }, recentes: [ids] } } } ──
const vazio=()=>({em:0,densidade:'confortavel',telas:{}});
function valido(d){const v=vazio();if(!d||typeof d!=='object')return v;v.em=Number(d.em)||0;v.densidade=d.densidade==='compacta'?'compacta':'confortavel';
 for(const [k,t] of Object.entries(d.telas||{}).slice(-12)){const r=(Array.isArray(t?.recentes)?t.recentes:[]).filter(x=>typeof x==='string'&&/^[a-z0-9]{2,30}$/i.test(x)).slice(0,MAX);v.telas[k]={ultima:r.includes(t?.ultima?.id)?{id:t.ultima.id,em:Number(t.ultima.em)||0}:null,recentes:r}}
 return v}
function ler(){try{return valido(JSON.parse(localStorage.getItem(chave())||'null'))}catch{return vazio()}}
let timer=null;
function gravar(d){if(noLado())return;d.em=Date.now();try{localStorage.setItem(chave(),JSON.stringify(d))}catch{/* sem armazenamento */}
 if(!nuvem())return;clearTimeout(timer);timer=setTimeout(()=>{Promise.resolve(nuvem()?.gravar(ler())).catch(()=>{})},1500);timer?.unref?.()}
const nuvem=()=>(!window.JARVIS_DEMO&&window.Cloud?.session&&window.JarvisLojaGk?.prefs)||null;
/** Entre o deste aparelho e o da conta, vale o mais novo. */
const maisNovo=(a,b)=>(Number(b?.em)||0)>(Number(a?.em)||0)?valido(b):a;
let buscada='';
async function sincronizar(){const n=nuvem(),k=chave();if(!n||noLado()||buscada===k)return;buscada=k;
 try{const daConta=await n.ler();if(chave()!==k||!daConta)return;const aqui=ler(),v=maisNovo(aqui,daConta);if(v===aqui)return;try{localStorage.setItem(k,JSON.stringify(v))}catch{/* ok */}vestir();cartao()}catch{/* fica o deste aparelho */}}

/** A tela aberta entra nas recentes e vira a última. O início não conta. */
function anotar(d,id,ws,agora=Date.now()){if(!id||id===inicio())return d;const t=d.telas[ws]||{recentes:[]};d.telas[ws]={ultima:{id,em:agora},recentes:[id,...t.recentes.filter(x=>x!==id)].slice(0,MAX)};return d}
const recentes=()=>(ler().telas[empresa()]?.recentes||[]).filter(vejo);
/** Oferece a volta? Só ao abrir no início, com uma tela de até 14 dias que a pessoa ainda vê. */
function retomar(d,ws,agora=Date.now()){const u=d.telas[ws]?.ultima;if(!u||!vejo(u.id))return null;const idade=agora-u.em;return idade>=0&&idade<=DIAS*864e5?u.id:null}

// ── Densidade e apresentação ──
const vestir=()=>{const b=doc?.body;if(!b)return;b.classList.toggle('conf-compacta',ler().densidade==='compacta');b.classList.toggle('conf-no-lado',noLado())};
function densidade(){const d=ler();d.densidade=d.densidade==='compacta'?'confortavel':'compacta';gravar(d);vestir();toast(d.densidade==='compacta'?'Tela compacta: mais linhas de uma vez.':'Tela confortável.')}
function apresentar(ligar=!doc.body.classList.contains('conf-apres')){doc.body.classList.toggle('conf-apres',ligar);doc.querySelector('.conf-sair')?.remove();if(!ligar)return;
 const b=doc.createElement('button');b.type='button';b.className='conf-sair';b.dataset.conf='apresentar';b.textContent='Sair da apresentação';doc.body.append(b)}

// ── Continuar de onde parou ──
let abriu=false,oferta=null;
function cartao(){const v=doc?.getElementById('view');doc?.querySelector('.conf-retomar')?.remove();if(!v||page!==inicio()||noLado()||oferta==='fechada')return;const id=retomar(ler(),empresa());if(!id)return;
 const c=doc.createElement('div');c.className='conf-retomar';c.setAttribute('role','region');c.setAttribute('aria-label','Continuar de onde parou');
 c.innerHTML=`<span>Você parou em <b>${e(nome(id))}</b></span><button type="button" class="primary small" data-conf="ir" data-id="${e(id)}">Continuar</button><button type="button" class="quiet small" data-conf="dispensar" aria-label="Dispensar">✕</button>`;v.before(c)}

// ── Telas recentes e a tela dividida ──
const larga=()=>window.innerWidth>=LARGURA;
const cabe=()=>larga()&&!noLado()&&(!!window.Cloud?.ws||!!window.LojaModelo); // sem a nuvem, dois quadros gravariam por cima um do outro
function abrirRecentes(){const l=recentes();modal('Telas recentes',l.length?`<div class="conf-rec">${l.map(id=>`<div><button type="button" class="dropitem" data-conf="ir" data-id="${e(id)}"><span><strong>${e(nome(id))}</strong></span></button>${cabe()?`<button type="button" class="small" data-conf="lado" data-id="${e(id)}" aria-label="Abrir ${e(nome(id))} ao lado">Ao lado</button>`:''}</div>`).join('')}</div>`:'<p class="caption">As telas que você abrir aparecem aqui.</p>');doc.querySelector('.conf-rec [data-conf="ir"]')?.focus()}
const lado=()=>doc.querySelector('.conf-lado');
function fecharLado(){lado()?.remove();doc.body.classList.remove('conf-dividida')}
function alinhar(){const l=lado();if(!l)return;const f=[...doc.querySelectorAll('.erp>main>header,.erp.topo>aside.side')].map(x=>x.getBoundingClientRect()).filter(r=>r.height&&r.height<140);if(f.length)l.style.top=`${Math.max(0,Math.round(Math.max(...f.map(r=>r.bottom))))}px`}
function dividir(id){if(!cabe()){toast(!larga()?'A tela dividida precisa de uma janela mais larga.':'A tela dividida precisa da empresa na nuvem.');return}
 id=vejo(id)?id:recentes().find(x=>x!==page)||inicio();const q=lado()?.querySelector('iframe');if(q){try{q.contentWindow.ConfortoLoja.ir(id);return}catch{/* ainda carregando: abre de novo */}fecharLado()}
 const s=doc.createElement('section');s.className='conf-lado';s.setAttribute('aria-label','Segunda tela');
 s.innerHTML='<div class="conf-cab"><b>Ao lado</b><button type="button" class="small" data-conf="principal">Abrir na principal</button><button type="button" class="quiet small" data-conf="fechar-lado" aria-label="Fechar a segunda tela">✕</button></div><iframe title="Segunda tela do Jarvis" data-jarvis-lado="1"></iframe>';
 try{sessionStorage.setItem('jarvis_manter_tela','1')}catch{/* abre no início */} // o cloud.js fica na tela do endereço
 s.querySelector('iframe').src=`${location.pathname}${location.search}#${encodeURIComponent(id)}`;doc.body.append(s);doc.body.classList.add('conf-dividida');alinhar()}
function ir(id){if(vejo(id))navigate(id)}

doc?.addEventListener?.('click',ev=>{const b=ev.target.closest?.('[data-conf]');if(!b)return;const a=b.dataset.conf,id=b.dataset.id;const d=doc.getElementById('erpdrop');if(d&&b.closest('#erpdrop'))d.innerHTML='';
 if(b.closest('#overlay'))closeModal();
 if(a==='ir')ir(id);if(a==='lado')dividir(id);if(a==='recentes')abrirRecentes();if(a==='densidade')densidade();if(a==='apresentar')apresentar();if(a==='dividir')lado()?fecharLado():dividir();
 if(a==='dispensar'){oferta='fechada';cartao()}if(a==='fechar-lado')fecharLado();
 if(a==='principal'){let p=null;try{p=lado().querySelector('iframe').contentWindow.ConfortoLoja.pagina()}catch{/* ainda abrindo */}fecharLado();if(p)ir(p)}});
doc?.addEventListener?.('keydown',ev=>{if(ev.key==='Escape'&&doc.body.classList.contains('conf-apres')&&!doc.getElementById('overlay')?.children.length)return apresentar(false);
 if((ev.ctrlKey||ev.metaKey)&&!ev.altKey&&!ev.shiftKey&&String(ev.key).toLowerCase()==='e'&&doc.querySelector('.erp')){ev.preventDefault();abrirRecentes()}});
if(typeof addEventListener==='function'){addEventListener('scroll',alinhar,{passive:true});addEventListener('resize',()=>{if(lado()&&!larga())fecharLado();else alinhar()})}

/** Os itens do menu da pessoa (erp.js). */
function menu(){const it=(a,ic,t,s)=>`<button class="dropitem" type="button" data-conf="${a}">${icon(ic)}<span><strong>${t}</strong><small>${s}</small></span></button>`;
 return it('recentes','clock','Telas recentes','Voltar a uma tela aberta há pouco · Ctrl+E')+(cabe()?it('dividir','grid',lado()?'Fechar a segunda tela':'Dividir a tela','Duas telas lado a lado'):'')+
  (ler().densidade==='compacta'?it('densidade','menu','Tela confortável','Mais espaço entre as linhas'):it('densidade','menu','Tela compacta','Mais linhas de uma vez'))+it('apresentar','grid','Modo apresentação','Só a tela, maior, para uma reunião')}
let anterior=null;
function depois(){if(!doc?.querySelector?.('.erp #view'))return;if(!abriu){abriu=true;vestir()}sincronizar();
 if(page!==anterior){if(anterior!==null&&anterior===inicio())oferta='fechada';anterior=page;if(vejo(page)&&page!==inicio()&&!noLado())gravar(anotar(ler(),page,empresa()))}
 cartao();if(lado())alinhar()}
if(typeof render==='function'){const r0=render;render=function(){const r=r0.apply(this,arguments);try{depois()}catch{/* nunca atrapalha a tela */}return r}}
window.ConfortoLoja={menu,ir,pagina:()=>page,recentes,dividir,apresentar,noLado,anotar,retomar,valido,maisNovo};
})();
