// Dicas do caso Rede Arvena: o botão "Pedir dicas" aponta o que não combina com os dados do caso.
// Nunca diz se a resposta está certa: devolve uma pergunta ou a página onde olhar.
(function(){
if(!document.querySelector('[data-tabela="e1.a6.t"]'))return;
function v(k){var el=document.querySelector('[data-k="'+k+'"]');return el?el.value.trim():""}
function linhas(k,n,c){var o=[];for(var r=0;r<n;r++){var l=[];for(var j=0;j<c;j++)l.push(v(k+"."+r+"."+j));if(l.join(""))o.push({n:r+1,c:l})}return o}

var LP1="1 · Primeira escolha em imagem, 15% do mercado",LP2="2 · Todo laudo em até 24 horas",LP3="3 · Dobrar a receita com empresas";
// os objetivos anuais são escritos pelo grupo: o tema de cada um se reconhece pelas palavras, e os números pelos fatos de 2027
function sem(s){return (s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function nums(s){return ((s||"").match(/\d+(?:[.,]\d+)?/g)||[]).map(function(x){return parseFloat(x.replace(",","."))})}
var TEMA={
 laudo:{re:/laudo/,p:[52],ch:[36],c29:[24],lp:[LP2],ini:["P2"],conselho:1},
 contratos:{re:/contrat|corporativ|empresa/,p:[41],ch:[55],c29:[90],lp:[LP3],ini:["P5"],conselho:1},
 recoleta:{re:/recolet|amostra|laborat/,p:[4.1],ch:[],c29:[],lp:[],ini:["P8","P6"]},
 reclamacoes:{re:/reclama|ouvidoria/,p:[38],ch:[],c29:[],lp:[LP1],ini:["P1"]},
 agendamento:{re:/agend|on-?line|whatsapp/,p:[12],ch:[],c29:[],lp:[LP1],ini:["P1"]},
 unidade:{re:/unidade|caruaru|joao pessoa|agreste/,p:[14,9],ch:[],c29:[],lp:[LP1],ini:["P3","P4"]},
 mercado:{re:/mercado|participa/,p:[9,14],ch:[],c29:[],lp:[LP1],ini:["P3","P4"]}};
function temas(s){var x=sem(s),o=[];Object.keys(TEMA).forEach(function(k){if(TEMA[k].re.test(x))o.push(k)});
 if(o.indexOf("reclamacoes")>=0){var a=o.indexOf("agendamento");if(a>=0&&!/on-?line|whatsapp/.test(x))o.splice(a,1)}return o}
function uniao(ts,c){var o=[];ts.forEach(function(k){TEMA[k][c].forEach(function(z){if(o.indexOf(z)<0)o.push(z)})});return o}
var IND={P1:["Agendamentos on-line (% do total)","Reclamações sobre agendamento (%)"],P2:["Tempo médio do laudo de imagem (horas)"],
 P3:["Unidades em operação","Participação de mercado (%)"],P4:["Unidades em operação","Participação de mercado (%)"],
 P5:["Contratos corporativos ativos","Receita com empresas (R$ milhões)"],P6:["Taxa de recoleta (%)","Tempo médio do laudo de imagem (horas)"],
 P8:["Taxa de recoleta (%)"]};
var AREA={P1:["Paula Menezes","Helena Barros"],P2:["André Falcão","Helena Barros"],P3:["Marcos Lira","Helena Barros"],P4:["Marcos Lira","Helena Barros"],
 P5:["Rodrigo Siqueira"],P6:["Paula Menezes","Júlia Amaral"],P8:["Júlia Amaral","Helena Barros"]};
var DEP={"Integração do sistema de imagens, para o P2":{de:"Paula Menezes",ate:"Abril de 2027",p:"P2"},
 "Agenda única dos equipamentos, para o P1":{de:"Helena Barros",ate:"Março de 2027",p:"P1"},
 "Agendamento on-line para empresas, do P1 para o P5":{de:"P1",ate:"Junho de 2027",p:"P5"},
 "Equipe contratada e treinada, para o P3":{de:"Helena Barros",ate:"60 dias antes da abertura",p:"P3"}};
function cod(x){return (x||"").split(" ")[0]}
function pessoa(x){return (x||"").split(",")[0]}
function iniciativas(){return linhas("e1.a7.t",6,5).map(function(l){return cod(l.c[0])}).filter(Boolean)}

var R={
"e1.a6.t":function(){var d=[],ls=linhas("e1.a6.t",4,6),vistos={},conselho={};
 if(!ls.length)return null;
 ls.forEach(function(l){var t="Objetivo anual "+l.n+": ",o=l.c[0],ts=temas(o);
  if(!o){d.push(t+"qual objetivo do ano esta linha registra? Escrevam a partir de um fato de 2027, na página 1 do caso.");return}
  var ch_=sem(o).replace(/\s+/g," ");if(vistos[ch_])d.push(t+"esse objetivo já aparece em outra linha.");vistos[ch_]=1;
  ts.forEach(function(k){if(TEMA[k].conselho)conselho[k]=1});
  if(!/^[a-z]+(ar|er|ir)\b/.test(sem(o))&&!/\d/.test(o))d.push(t+"comecem com um verbo: reduzir, ampliar, abrir.");
  var pt=nums(l.c[1]).concat(/\d/.test(o)?nums(o).slice(0,1):[]),ch=nums(l.c[2]).concat(/\d/.test(o)?nums(o).slice(1,2):[]);
  if(!pt.length)d.push(t+"falta o número de partida. Onde a Rede Arvena está hoje?");
  else if(ts.length&&!uniao(ts,"p").some(function(z){return pt.indexOf(z)>=0}))d.push(t+"essa partida não bate com o número de hoje. Confiram em Os fatos de 2027, na página 1 do caso.");
  if(!ch.length)d.push(t+"falta o número de chegada. Aonde a Rede Arvena quer chegar em 2027? Onde o caso não dá esse número, o grupo decide.");
  else if(uniao(ts,"c29").some(function(z){return ch.indexOf(z)>=0})||(ts.indexOf("mercado")>=0&&/15\s*%/.test(l.c[2]+" "+o)))d.push(t+"essa chegada é a meta de 2029. Qual é o passo que cabe em 2027?");
  else if(ts.length&&uniao(ts,"ch").length&&!uniao(ts,"ch").some(function(z){return ch.indexOf(z)>=0}))d.push(t+"o conselho já fixou a chegada de 2027 para esse tema. Releiam a página 1 do caso.");
  if(!l.c[3])d.push(t+"falta o prazo. Até quando?");
  if(!l.c[4]||l.c[4]==="Nenhum dos três"||l.c[5]==="Sem ligação")d.push(t+"a que objetivo do conselho ele serve? Objetivo do ano sem ligação com o longo prazo não aproxima a organização de lugar algum.");
  else{var lp=uniao(ts,"lp");if(lp.length&&lp.indexOf(l.c[4])<0)d.push(t+"releiam os três objetivos do conselho: qual deles esse objetivo do ano aproxima mais diretamente?")}
  if(l.c[4]&&l.c[4]!=="Nenhum dos três"&&!l.c[5])d.push(t+"falta marcar a ligação: círculo cheio ou vazado?");
 });
 if(Object.keys(conselho).length<2)d.push("O caso traz duas metas de 2027 já definidas pelo conselho. As duas estão entre os objetivos do grupo?");
 return d},
"e1.a7.t":function(){var d=[],ls=linhas("e1.a7.t",6,5),vistos={},realiza={};
 if(!ls.length)return null;
 var objs={};for(var r=0;r<4;r++){var o=v("e1.a6.t."+r+".0");if(o)objs[r+1]=o}
 ls.forEach(function(l){var c=cod(l.c[0]),ob=l.c[1],tb_=l.c[2],t="Iniciativa "+l.n+": ";
  if(!l.c[0]){d.push(t+"qual projeto esta linha registra?");return}
  if(vistos[c])d.push(t+"esse projeto já aparece em outra linha.");vistos[c]=1;
  if(!ob)d.push(t+"que objetivo do ano ela realiza? É o canto noroeste da matriz.");
  else if(ob==="0")d.push(t+"um projeto que não realiza nenhum objetivo do ano pertence a esta matriz? Linha vazia no canto noroeste.");
  else if(!objs[ob])d.push(t+"esse objetivo do ano está em branco no primeiro momento.");
  else{realiza[ob]=1;var ts=temas(objs[ob]);
   if(ts.length&&uniao(ts,"ini").indexOf(c)<0)d.push(t+"esse projeto realiza mesmo esse objetivo do ano? Releiam a descrição dos projetos na página 2 do caso.")}
  if(tb_){if(objs[tb_])realiza[tb_]=1;if(tb_===ob)d.push(t+"o objetivo em que ela também contribui é o mesmo que ela realiza.")}
  if(c==="P7"||c==="P9")return;
  if(!l.c[3])d.push(t+"falta o indicador. Como saber, mês a mês, que ela está funcionando?");
  else if(IND[c]&&IND[c].indexOf(l.c[3])<0)d.push(t+"esse indicador mostra, mês a mês, se essa iniciativa está funcionando? Releiam os Indicadores possíveis na página 2 do caso.");
  if(l.c[3]&&!l.c[4])d.push(t+"o indicador mede esforço ou resultado?");
  else if(l.c[3]&&((l.c[3]==="Unidades em operação")!==(l.c[4]==="Esforço")))d.push(t+"esse indicador conta o que a equipe fez ou informa o que mudou para a Rede Arvena? A apostila, na página 5, separa os dois.");
 });
 Object.keys(objs).forEach(function(k){if(!realiza[k])d.push("O objetivo do ano “"+objs[k]+"” ainda não tem nenhuma iniciativa que o realize. Coluna vazia no canto noroeste: qual projeto do caso o realiza?")});
 return d},
"e1.a8.rt":function(){var d=[],ls=linhas("e1.a8.rt",6,3),conta={},ini=iniciativas();
 if(!ls.length)return null;
 ls.forEach(function(l){var c=cod(l.c[0]),t="Iniciativa "+l.n+": ";
  if(!l.c[0]){d.push(t+"qual projeto esta linha registra?");return}
  if(ini.length&&ini.indexOf(c)<0)d.push(t+"esse projeto não está entre as iniciativas do segundo momento.");
  if(!l.c[1]){d.push(t+"falta quem responde, com um único círculo cheio.");return}
  var p=pessoa(l.c[1]);conta[p]=(conta[p]||0)+1;
  if(l.c[2]&&pessoa(l.c[2])===p)d.push(t+"a mesma pessoa responde e apoia. Quem mais participa dessa entrega?");
  if(AREA[c]&&AREA[c].indexOf(p)<0)d.push(t+"a área de quem responde é a mais próxima dessa entrega? Releiam os cargos na página 2 do caso.");
 });
 Object.keys(conta).forEach(function(p){if(conta[p]>2)d.push(p+" responde por "+conta[p]+" iniciativas. Há pessoa com mais de dois círculos cheios? A primeira iniciativa a atrasar está aqui.")});
 return d},
"e1.a8.t":function(){var d=[],ls=linhas("e1.a8.t",4,4),vistos={},ini=iniciativas();
 if(!ls.length)return null;
 var resp1="";linhas("e1.a8.rt",6,3).forEach(function(l){if(cod(l.c[0])==="P1")resp1=pessoa(l.c[1])});
 ls.forEach(function(l){var t="Interface "+l.n+": ",dp=DEP[l.c[1]];
  if(!l.c[1]){d.push(t+"qual entrega esta interface registra?");return}
  if(vistos[l.c[1]])d.push(t+"essa dependência já aparece em outra interface.");vistos[l.c[1]]=1;
  if(!l.c[0])d.push(t+"falta de quem: quem entrega?");
  if(dp){
   if(ini.length&&ini.indexOf(dp.p)<0)d.push(t+"essa dependência é de um projeto que não está entre as iniciativas do grupo.");
   var de=dp.de==="P1"?resp1:dp.de;
   if(l.c[0]&&de&&pessoa(l.c[0])!==de)d.push(t+(dp.de==="P1"?"quem entrega é quem responde pelo P1. Confiram a ficha de responsáveis.":"quem entrega isso, segundo a página 2 do caso?"));
   if(l.c[2]&&l.c[2]!==dp.ate)d.push(t+"confiram o prazo dessa dependência na página 2 do caso.");
  }
  if(!l.c[2])d.push(t+"falta até quando.");
  if(!l.c[3])d.push(t+"se essa entrega atrasar na outra área, quando o responsável fica sabendo?");
 });
 return d}
};

Object.keys(R).forEach(function(k){
 var tb=document.querySelector('[data-tabela="'+k+'"]');if(!tb)return;
 var w=tb.closest(".tabela-w")||tb,box=document.createElement("div");box.className="dicas-caixa";
 box.innerHTML='<button type="button" class="btn btn--sec">Pedir dicas</button><div class="dicas" aria-live="polite" hidden></div>';
 w.parentNode.insertBefore(box,w.nextSibling);
 var out=box.querySelector(".dicas");
 box.querySelector("button").addEventListener("click",function(){
  var d=R[k]();out.hidden=false;
  if(d===null){out.innerHTML="<p>Registrem primeiro o que o grupo escreveu na matriz da mesa. Depois, peçam as dicas.</p>";return}
  if(!d.length){out.innerHTML="<p><b>Nenhuma dica a acrescentar.</b> Comparem o registro com a matriz da mesa; a resposta possível vem logo depois.</p>";return}
  out.innerHTML="<p><b>Dicas para o grupo</b></p><ul>"+d.map(function(x){var i=x.indexOf(": ");return "<li>"+(i>0&&i<22?"<b>"+x.slice(0,i+1)+"</b>"+x.slice(i+1):x)+"</li>"}).join("")+"</ul>";
 });
});
})();
