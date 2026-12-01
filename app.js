async function iniciar(){
const L=await window.carregarLoja(),$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const brl=n=>Number(n).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const zap=t=>/^\d{12,15}$/.test(L.config.whatsapp)?`https://wa.me/${L.config.whatsapp}?text=${encodeURIComponent(t)}`:L.config.instagram;
const img=(src,alt,ph)=>src?`<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`:esc(ph);

/* banners */
let cur=0,timer;
$("slides").innerHTML=L.banners.map(b=>`<div class="slide ${b.imagem?"":"noimg"}" style="${b.imagem?`background-image:url('${esc(b.imagem)}')`:""}"><div class="wrap"><h1 class="foil">${esc(b.titulo)}</h1><p>${esc(b.texto)}</p>${b.botao?`<a class="btn" href="${esc(b.link)}">${esc(b.botao)}</a>`:""}</div></div>`).join("");
$("dots").innerHTML=L.banners.map((_,i)=>`<button class="dot" aria-label="Banner ${i+1}" data-i="${i}"></button>`).join("");
const S=[...document.querySelectorAll(".slide")],D=[...document.querySelectorAll(".dot")];
function go(i){cur=(i+S.length)%S.length;S.forEach((s,k)=>s.classList.toggle("on",k==cur));D.forEach((d,k)=>d.classList.toggle("on",k==cur))}
function play(){clearInterval(timer);if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&S.length>1)timer=setInterval(()=>go(cur+1),7000)}
$("prev").onclick=()=>{go(cur-1);play()};$("next").onclick=()=>{go(cur+1);play()};
D.forEach(d=>d.onclick=()=>{go(+d.dataset.i);play()});
go(0);play();

/* linhas */
function tabs(el,all,sel,fn){el.innerHTML=(all?[{id:"todas",nome:"Todas"}]:[]).concat(L.linhas).map(l=>`<button class="${l.id==sel?"on":""}" data-id="${esc(l.id)}">${esc(l.nome)}</button>`).join("");
 el.querySelectorAll("button").forEach(c=>c.onclick=()=>fn(c.dataset.id))}
let linha="todas";
function prods(){tabs($("chips"),true,linha,id=>{linha=id;prods()});
 const list=L.produtos.filter(p=>linha=="todas"||p.linha==linha);
 $("prods").innerHTML=list.length?list.map(p=>{const nl=(L.linhas.find(l=>l.id==p.linha)||{}).nome||"";
 const href=zap(`Olá! Gostaria de consultar o frete de ${p.nome}.`);
 return `<article class="card"><div class="arco"><div class="ph">${img(p.imagem,p.nome,"foto em breve")}</div></div><small>${esc(nl)} · ${esc(p.tamanhos)}</small><h3>${esc(p.nome)}</h3><p>${esc(p.descricao)}</p><div class="preco">${p.promocional?`<del>${brl(p.preco)}</del>${brl(p.promocional)}`:brl(p.preco)}</div><p>Frete sob consulta</p>${L.config.ativa?`<button class="btn" data-produto="${esc(p.id)}">Escolher peça</button>`:`<button class="btn" disabled>Em breve</button>`}</article>`}).join(""):`<p class="sub">${esc(L.erro || "Nenhuma peça nesta linha ainda.")}</p>`}
prods();
window.iniciarCarrinho(L);
let ml=L.linhas[0]?.id;
function medidas(){tabs($("mchips"),false,ml,id=>{ml=id;medidas()});
 $("med").innerHTML=L.medidas.filter(m=>m.linha==ml).map(m=>`<figure><div class="ph">${img(m.imagem,m.titulo,"tabela de medidas em breve")}</div><figcaption>${esc(m.titulo)}</figcaption></figure>`).join("")||'<p class="sub">Tabela de medidas em breve.</p>'}
medidas();

/* resto */
$("dicasl").innerHTML=L.dicas.map(d=>`<div class="dica"><h3>${esc(d.titulo)}</h3><p>${esc(d.texto)}</p></div>`).join("");
$("sobreT").textContent=L.sobre.titulo;$("sobreP").textContent=L.sobre.texto;
$("end").textContent=L.config.endereco;
$("ct").innerHTML=`${L.config.whatsapp?`<a target="_blank" rel="noopener" href="${esc(zap("Olá! Vim pelo site da Marcos Dias Store."))}">WhatsApp<small>Atendimento</small></a>`:""}<a target="_blank" rel="noopener" href="${esc(L.config.instagram)}">Instagram<small>Novidades e bastidores</small></a>${L.config.email?`<a href="mailto:${esc(L.config.email)}">E-mail<small>${esc(L.config.email)}</small></a>`:""}`;
$("zap").hidden=!L.config.whatsapp; $("zap").style.display=L.config.whatsapp?"":"none"; $("zap").href=zap("Olá! Vim pelo site da Marcos Dias Store.");
$("statusLoja").textContent=L.erro || (!L.config.ativa?"Vitrine em preparação. Compras ainda não habilitadas.":"Frete sempre sob consulta.");
$("ano").textContent=new Date().getFullYear();
$("menu").onclick=()=>$("nav").classList.toggle("open");
$("nav").onclick=()=>$("nav").classList.remove("open");
const hd=$("hd"),sc=()=>hd.classList.toggle("s",scrollY>40);sc();addEventListener("scroll",sc,{passive:true});

}
iniciar().catch(()=>{document.getElementById("statusLoja").textContent="Não foi possível carregar a loja. Atualize a página.";});
