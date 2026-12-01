const API = "https://script.google.com/macros/s/AKfycbzkkC2opFnY6CrzO9bdnbCByRvngt0OpBNOsr6QSXO53QlZ1WBy-PL9tGupC-kJid3f/exec";
const httpsUrl = (v, fallback="") => {try{const u=new URL(String(v));return u.protocol==="https:"?u.href:fallback}catch{return fallback}};
window.carregarLoja=async()=>{
 const L={config:{whatsapp:"",email:"",instagram:"https://instagram.com/marcosdias.store",endereco:"Mirassol d'Oeste - MT",ativa:false},banners:[{titulo:"Estilo que te acompanha",texto:"Vista sua essência. Seja autêntico.",botao:"Ver coleção",link:"#colecao",imagem:""}],linhas:[],produtos:[],medidas:[],dicas:[{titulo:"Como medir o peito",texto:"Passe a fita sob as axilas, sem apertar."},{titulo:"Cuidados na lavagem",texto:"Siga as instruções da etiqueta da peça."}],sobre:{titulo:"Quem somos",texto:"A Marcos Dias Store nasceu para vestir quem tem presença. Música, identidade e personalidade em cada peça."}};
 try{
 const r=await fetch(API+"?acao=catalogo",{credentials:"omit",cache:"no-store",signal:AbortSignal.timeout(18000)}); if(!r.ok)throw Error(); const j=await r.json(); if(!j.sucesso)throw Error(); const c=j.config||{};
 L.config={whatsapp:String(c.whatsapp||"").replace(/\D/g,""),email:String(c.email||""),instagram:httpsUrl(c.instagram,L.config.instagram),endereco:c.cidade||L.config.endereco,ativa:c.loja_ativa===true};
 L.linhas=(j.categorias||[]).map(x=>({id:String(x.id),nome:x.nome}));
 L.produtos=(j.produtos||[]).filter(x=>L.linhas.some(c=>c.id===String(x.categoria))&&Number(x.preco)>0).map(x=>({id:x.id,nome:x.nome,linha:String(x.categoria),descricao:x.descricao,tamanhos:x.tamanhos,cores:x.cores,galeria:[x.imagem_principal,x.imagem_frente,x.imagem_costas,x.imagem_extra].map(v=>httpsUrl(v)).filter(Boolean),preco:Number(x.preco),promocional:Number(x.preco_promocional)>0&&Number(x.preco_promocional)<Number(x.preco)?Number(x.preco_promocional):0,imagem:httpsUrl(x.imagem_principal)}));
 L.medidas=(j.medidas||[]).map(x=>({linha:String(x.categoria),titulo:x.modelo||"Guia de medidas",imagem:httpsUrl(x.imagem)}));
 const bs=(j.banners||[]).map(b=>({titulo:b.titulo,texto:b.subtitulo,botao:b.texto_botao,link: String(b.link||"").startsWith("#")?b.link:httpsUrl(b.link,"#colecao"),imagem:httpsUrl(b.imagem_desktop||b.imagem_mobile)})); if(bs.length)L.banners=bs;
 }catch(e){L.erro="Catálogo temporariamente indisponível. Tente novamente mais tarde.";}
 return L;
};
