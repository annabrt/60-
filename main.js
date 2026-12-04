/* ===== Renderização ===== */
function tutorialHTML(x){return `<details><summary>${esc(x.t)}</summary><p>${esc(x.d)}</p><p><span class="tag">Nível: ${x.n}</span><span class="tag">Leitura: cerca de ${x.m} min</span></p><ol>${x.p.map(p=>`<li>${esc(p)}</li>`).join("")}</ol></details>`}
let filtro="Todos";
function renderAprenda(){
 const cats=["Todos",...new Set(TUTORIAIS.map(x=>x.c))];
 $("#filtros").innerHTML=cats.map(c=>`<button class="btn ${c===filtro?"":"sec"}" data-f="${c}" aria-pressed="${c===filtro}">${c}</button> `).join("");
 const lista=TUTORIAIS.filter(x=>filtro==="Todos"||x.c===filtro);
 const grupos=[...new Set(lista.map(x=>x.c))];
 $("#listaAprenda").innerHTML=grupos.map(g=>`<h2>${g}</h2>`+lista.filter(x=>x.c===g).map(tutorialHTML).join("")).join("");
}
$("#filtros").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;filtro=b.dataset.f;renderAprenda();$(`[data-f="${filtro}"]`).focus()});
$("#listaServicos").innerHTML=SERVICOS.map(tutorialHTML).join("");
$("#exemplos").innerHTML=EXEMPLOS.map(x=>`<details><summary>${esc(x.t)}</summary><div class="golpe"><p class="alerta">⚠ Mensagem suspeita (fictícia)</p><p class="msg">${esc(x.m)}</p><p><strong>Sinais de alerta:</strong></p><ul>${x.s.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></div></details>`).join("");
$("#btnGolpe").onclick=function(){const p=$("#passosGolpe"),ab=p.hidden;p.hidden=!ab;this.setAttribute("aria-expanded",ab);if(ab)p.scrollIntoView({block:"nearest"})};

/* ===== Navegação por hash (uma "página" por vez) ===== */
const VIEWS=["inicio","aprenda","seguranca","servicos","sobre","feedback"];
function rota(primeira){
 let v=location.hash.slice(1);if(!VIEWS.includes(v))v="inicio";
 $$("section.v").forEach(s=>s.classList.toggle("ativa",s.id==="v-"+v));
 $$("#menu a").forEach(a=>a.dataset.v===v?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 document.title=$("#v-"+v+" h1").textContent+" | Conecta 60+";
 if(!primeira){window.scrollTo(0,0);$("#conteudo").focus({preventScroll:true})}
}
addEventListener("hashchange",()=>rota(false));
$$("a.card[data-cat]").forEach(a=>a.addEventListener("click",()=>{filtro=a.dataset.cat;renderAprenda()}));

/* ===== Início ===== */
lerCfg();aplica("");renderAprenda();rota(true);
