/* ===== Formulário (validação demonstrativa; nada é enviado) ===== */
$("#form").addEventListener("submit",e=>{
 e.preventDefault();
 const f=e.target,erros=[];
 const regra=(ok,id,msg)=>{$("#"+id).textContent=ok?"":msg;if(!ok)erros.push(msg)};
 regra(!!$("#faixa").value,"e-faixa","Escolha a sua faixa etária na lista.");
 regra(!!f.achou.value,"e-achou","Marque uma opção: Sim, Em parte ou Não.");
 regra(!!f.facil.value,"e-facil","Marque uma opção sobre o conteúdo ser fácil de entender.");
 regra(!!$("#interesse").value,"e-interesse","Escolha qual conteúdo achou mais interessante.");
 regra(!!f.nota.value,"e-nota","Escolha uma nota para a avaliação geral.");
 const re=$("#resumoErro");
 if(erros.length){re.textContent="Faltam "+erros.length+" resposta(s). Veja as mensagens em vermelho.";re.focus();$("#confirma").hidden=true;return}
 re.textContent="";f.reset();$("#confirma").hidden=false;$("#confirma").focus();
});

