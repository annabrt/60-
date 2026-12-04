/* ===== Acessibilidade (salva no localStorage) ===== */
const cfg={tam:0,contr:false,anim:false};
function lerCfg(){try{Object.assign(cfg,JSON.parse(localStorage.getItem("c60cfg")||"{}"))}catch(e){}}
function salvaCfg(){try{localStorage.setItem("c60cfg",JSON.stringify(cfg))}catch(e){}}
function aplica(msg){
 const r=document.documentElement;
 r.style.fontSize=(112.5+cfg.tam*12.5)+"%";
 r.classList.toggle("contraste",cfg.contr);r.classList.toggle("sem-anim",cfg.anim);
 $("#aContr").textContent="Contraste elevado: "+(cfg.contr?"ligado":"desligado");$("#aContr").setAttribute("aria-pressed",cfg.contr);
 $("#aAnim").textContent="Reduzir animações: "+(cfg.anim?"ligado":"desligado");$("#aAnim").setAttribute("aria-pressed",cfg.anim);
 $("#aStatus").textContent=msg||"";salvaCfg();
}
$("#aMais").onclick=()=>{cfg.tam=Math.min(cfg.tam+1,4);aplica(cfg.tam===4?"Tamanho máximo":"Letras maiores")};
$("#aMenos").onclick=()=>{cfg.tam=Math.max(cfg.tam-1,-1);aplica(cfg.tam===-1?"Tamanho mínimo":"Letras menores")};
$("#aContr").onclick=()=>{cfg.contr=!cfg.contr;aplica("Contraste "+(cfg.contr?"ligado":"desligado"))};
$("#aAnim").onclick=()=>{cfg.anim=!cfg.anim;aplica("Animações "+(cfg.anim?"reduzidas":"normais"))};
$("#aReset").onclick=()=>{cfg.tam=0;cfg.contr=false;cfg.anim=false;aplica("Configurações originais restauradas")};
$("#btnAcess").onclick=function(){const p=$("#painel"),ab=p.hidden;p.hidden=!ab;this.setAttribute("aria-expanded",ab)};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#painel").hidden){$("#painel").hidden=true;$("#btnAcess").setAttribute("aria-expanded","false");$("#btnAcess").focus()}});

