// A Matriz X montada a partir do registro: a do grupo (caso Rede Arvena, Bloco 2) e a de cada pessoa (Bloco 3).
(function(){
function q(s,c){return (c||document).querySelector(s)}
function v(k){var el=q('[data-k="'+k+'"]');return el?el.value.trim():""}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

// opções escritas pela própria pessoa: "Objetivo anual 1" passa a mostrar o texto do objetivo
function dyn(){document.querySelectorAll("select[data-dyn]").forEach(function(s){
 var k=s.getAttribute("data-dyn"),rot=s.getAttribute("data-dyn-rot");
 for(var i=1;i<s.options.length;i++){var n=parseInt(s.options[i].value,10);if(!(n>=1))continue;var t=v(k+"."+(n-1)+".0"),txt=t?n+" · "+t:rot+" "+n+", ainda em branco";if(s.options[i].textContent!==txt)s.options[i].textContent=txt}
})}
document.addEventListener("input",function(e){if(e.target&&e.target.getAttribute&&/^e1\.(a10\.ant|a6\.t)\.\d+\.0$/.test(e.target.getAttribute("data-k")||""))dyn()});
dyn();setInterval(dyn,2500);

function quebra(t,max,nl){var w=String(t).split(/\s+/),l=[],c="";
 w.forEach(function(x){if(c&&(c+" "+x).length>max){l.push(c);c=x}else c=(c?c+" ":"")+x});if(c)l.push(c);
 if(l.length>nl){l=l.slice(0,nl);l[nl-1]=l[nl-1].replace(/\s*\S{0,3}$/,"")+"…"}return l}
function mi(s){return s&&s.length>1&&s.charAt(1)===s.charAt(1).toLowerCase()&&s.charAt(1)!==s.charAt(1).toUpperCase()?s.charAt(0).toLowerCase()+s.slice(1):s}
function mes(s){return /^(Janeiro|Fevereiro|Março|Abril|Maio|Junho|Julho|Agosto|Setembro|Outubro|Novembro|Dezembro)\b/.test(s)?s.charAt(0).toLowerCase()+s.slice(1):s}
function fim(a,b,pz,caso){var f=caso?mi:function(s){return s};var p=pz?(/^(até|em|no|na|ao|a partir)\b/i.test(pz)?", "+pz:", até "+mes(pz)):"";return (a&&b?": de "+f(a)+" para "+f(b):"")+p}

// ---------------------------------------------------------------- dados
var LPK=["1 · Primeira escolha em imagem, 15% do mercado","2 · Todo laudo em até 24 horas","3 · Dobrar a receita com empresas"];
var LPG=["Ser a primeira escolha em imagem no Nordeste, com 15% do mercado, até 2029",
 "Entregar todo laudo de imagem em até 24 horas, até 2029","Dobrar a receita com empresas clientes até 2029"];
function grupo(){
 var d={titulo:"A Matriz X do grupo",sub:"Rede Arvena de Diagnósticos, caso fictício",tom:"#2F6B6F",lp:LPG.slice(),an:[],sw:[],ini:[],nw:[],nw2:[],rgl:{},fora:v("e1.a7.fora"),ind:[],ne:[],resp:[],rg:{},itf:[]},chaves=[];
 var pos={};
 for(var r=0;r<4;r++){var b="e1.a6.t."+r+".",o=v(b+0);if(!o)continue;
  pos[r+1]=d.an.length;d.an.push(o+(/\d/.test(o)?fim("","",v(b+3)):fim(v(b+1),v(b+2),v(b+3))));chaves.push(o);
  var li=LPK.indexOf(v(b+4)),lg=v(b+5);d.sw.push(li>=0&&lg!=="Sem ligação"?{l:li,m:lg.indexOf("vazado")>=0?"v":"c"}:null)}
 for(r=0;r<6;r++){b="e1.a7.t."+r+".";var p=v(b+0);if(!p)continue;
  d.ini.push(p);var n1=parseInt(v(b+1),10),n2=parseInt(v(b+2),10);d.nw.push(n1&&pos[n1]!==undefined?pos[n1]:-1);d.nw2.push(n2&&pos[n2]!==undefined?pos[n2]:-1);
  var ind=v(b+3);if(ind){var rot=ind+(v(b+4)==="Esforço"?" · esforço":""),di=d.ind.indexOf(rot);if(di<0){d.ind.push(rot);di=d.ind.length-1}d.ne.push(di)}else d.ne.push(-1)}
 for(r=0;r<6;r++){b="e1.a8.rt."+r+".";var pr=v(b+0).split(" ")[0];if(!pr)continue;
  var ri=-1;d.ini.forEach(function(x,i){if(x.split(" ")[0]===pr)ri=i});if(ri<0)continue;
  [[v(b+1),"c"],[v(b+2),"v"]].forEach(function(z){if(!z[0]||z[0]==="Ninguém")return;var n=z[0].split(",")[0],pi=d.resp.indexOf(n);
   if(pi<0){d.resp.push(n);pi=d.resp.length-1}if(d.rg[ri+"_"+pi]!=="c"){d.rg[ri+"_"+pi]=z[1];var le=v(b+3).charAt(0);if(z[1]==="v"&&le)d.rgl[ri+"_"+pi]=le}})}
 for(r=0;r<4;r++){b="e1.a8.t."+r+".";var l=[v(b+0),v(b+1),v(b+2),v(b+3)];if(l.join(""))d.itf.push(l)}
 d.vazio=!d.an.length&&!d.ini.length;return d}
function minha(){
 var lp=v("e1.a10.lp1"),d={titulo:"A minha Matriz X",sub:v("e1.a10.org")||"O esboço da sua Matriz X",tom:"#5E7D52",lp:lp?[lp]:[],an:[],sw:[],ini:[],nw:[],ind:[],ne:[],resp:[],rg:{},itf:[]},pos={};
 for(var r=0;r<3;r++){var b="e1.a10.ant."+r+".",o=v(b+0);if(!o)continue;pos[r+1]=d.an.length;d.an.push(o+fim(v(b+1),v(b+2),v(b+3)));d.sw.push(lp?{l:0,m:"c"}:null)}
 for(r=0;r<5;r++){b="e1.a10.int."+r+".";var t=v(b+0);if(!t)continue;var ri=d.ini.length;d.ini.push(t);
  var n=parseInt(v(b+1),10);d.nw.push(n&&pos[n]!==undefined?pos[n]:-1);
  var ind=v(b+2);if(ind){var di=d.ind.indexOf(ind);if(di<0){d.ind.push(ind);di=d.ind.length-1}d.ne.push(di)}else d.ne.push(-1);
  var rs=v(b+3);if(rs){var pi=d.resp.indexOf(rs);if(pi<0){d.resp.push(rs);pi=d.resp.length-1}d.rg[ri+"_"+pi]="c"}}
 d.vazio=!d.an.length&&!d.ini.length;return d}

// ---------------------------------------------------------------- desenho
function svg(d){
 var cw=48,rh=42,S=360,M=24,F="Poppins,Arial,sans-serif",INK="#2A211C",GR="#CFC4B5";
 var nA=Math.max(d.an.length,1),nL=Math.max(d.lp.length,1),nI=Math.max(d.ini.length,1),nD=Math.max(d.ind.length,1),nR=d.resp.length;
 var W=nA*cw,H=nI*rh,x0=M,cx=x0+W,yC=M+H,xE=cx+S,xR=xE+nD*cw+(nR?12:0);
 var largura=Math.max(xR+nR*cw+M,560),altura=yC+S+nL*rh+M+78,o=[];
 function rect(x,y,w,h,f,s,sw){o.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(f||"#fff")+'" stroke="'+(s||GR)+'" stroke-width="'+(sw||1)+'"/>')}
 function txt(x,y,t,sz,cor,peso,anc){o.push('<text x="'+x+'" y="'+y+'" font-family="'+F+'" font-size="'+(sz||12)+'" fill="'+(cor||INK)+'" font-weight="'+(peso||400)+'" text-anchor="'+(anc||"start")+'">'+esc(t)+"</text>")}
 function linhas(x,y,ls,sz,anc){o.push('<text x="'+x+'" y="'+y+'" font-family="'+F+'" font-size="'+sz+'" fill="'+INK+'" text-anchor="'+(anc||"start")+'">'+ls.map(function(l,i){return '<tspan x="'+x+'" dy="'+(i?sz+3:0)+'">'+esc(l)+"</tspan>"}).join("")+"</text>")}
 function vertical(xc,yb,t,max,nl){var ls=quebra(t,max,nl||2),sz=11.5,x=xc-((ls.length-1)*(sz+3))/2+4;
  o.push('<text transform="translate('+x+","+yb+') rotate(-90)" font-family="'+F+'" font-size="'+sz+'" fill="'+INK+'">'+ls.map(function(l,i){return '<tspan x="0" dy="'+(i?sz+3:0)+'">'+esc(l)+"</tspan>"}).join("")+"</text>")}
 function marca(x,y,m){if(m==="c")o.push('<circle cx="'+x+'" cy="'+y+'" r="7.5" fill="'+INK+'"/>');else if(m==="v")o.push('<circle cx="'+x+'" cy="'+y+'" r="7" fill="#fff" stroke="'+INK+'" stroke-width="1.8"/>')}
 function num(x,y,n){o.push('<circle cx="'+x+'" cy="'+y+'" r="9" fill="'+d.tom+'"/>');txt(x,y+4,String(n),10.5,"#fff",700,"middle")}
 var mx=(S-44)/6.6|0;
 // centro: o X e as quatro seções
 var m=[cx+S/2,yC+S/2];
 o.push('<polygon points="'+cx+","+yC+" "+(cx+S)+","+yC+" "+m+'" fill="#E8EFEE"/>');
 o.push('<polygon points="'+cx+","+yC+" "+cx+","+(yC+S)+" "+m+'" fill="#F7E4D2"/>');
 o.push('<polygon points="'+cx+","+(yC+S)+" "+(cx+S)+","+(yC+S)+" "+m+'" fill="#F3DCD3"/>');
 o.push('<polygon points="'+(cx+S)+","+yC+" "+(cx+S)+","+(yC+S)+" "+m+'" fill="#E2EAF2"/>');
 o.push('<path d="M'+cx+" "+yC+"L"+(cx+S)+" "+(yC+S)+"M"+(cx+S)+" "+yC+"L"+cx+" "+(yC+S)+'" stroke="'+INK+'" stroke-width="1.4"/>');
 rect(cx,yC,S,S,"none",INK,1.6);
 txt(m[0],yC+S*.2,"INICIATIVAS",11,"#2F6B6F",700,"middle");
 txt(m[0],yC+S*.86,"OBJETIVOS DE LONGO PRAZO",11,"#9B4A2A",700,"middle");
 txt(cx+S*.2,m[1]-3,"OBJETIVOS",11,"#B04A1C",700,"middle");txt(cx+S*.2,m[1]+12,"ANUAIS",11,"#B04A1C",700,"middle");
 txt(cx+S*.8,m[1]+4,"INDICADORES",11,"#35608F",700,"middle");
 // norte: iniciativas, a primeira junto ao centro
 for(var r=0;r<nI;r++){var y=yC-(r+1)*rh;rect(cx,y,S,rh);if(d.ini[r]){num(cx+16,y+rh/2,r+1);linhas(cx+32,y+rh/2+(quebra(d.ini[r],mx,2).length>1?-3:4),quebra(d.ini[r],mx,2),11.5)}}
 // oeste: objetivos anuais, o primeiro junto ao centro
 for(var a=0;a<nA;a++){var x=cx-(a+1)*cw;rect(x,yC,cw,S);if(d.an[a]){num(x+cw/2,yC+S-16,a+1);vertical(x+cw/2,yC+S-32,d.an[a],(S-48)/6.6|0,3)}}
 // sul: objetivos de longo prazo
 for(var l=0;l<nL;l++){y=yC+S+l*rh;rect(cx,y,S,rh);if(d.lp[l]){num(cx+16,y+rh/2,l+1);linhas(cx+32,y+rh/2+(quebra(d.lp[l],mx,2).length>1?-3:4),quebra(d.lp[l],mx,2),11.5)}}
 // leste: indicadores
 for(var j=0;j<nD;j++){x=xE+j*cw;rect(x,yC,cw,S);if(d.ind[j]){num(x+cw/2,yC+S-16,j+1);vertical(x+cw/2,yC+S-32,d.ind[j],(S-48)/6.6|0)}}
 // extremo leste: responsáveis
 for(var p=0;p<nR;p++){x=xR+p*cw;rect(x,yC,cw,S,"#FBF8F3");vertical(x+cw/2,yC+S-14,d.resp[p],(S-30)/6.6|0)}
 if(nR)txt(xR+nR*cw/2,yC+S+18,"RESPONSÁVEIS",10.5,"#6E655C",700,"middle");
 // cantos
 for(r=0;r<nI;r++){y=yC-(r+1)*rh;
  for(a=0;a<nA;a++){x=cx-(a+1)*cw;rect(x,y,cw,rh,"#FBF8F3");if(d.nw[r]===a)marca(x+cw/2,y+rh/2,"c");else if(d.nw2&&d.nw2[r]===a)marca(x+cw/2,y+rh/2,"v")}
  for(j=0;j<nD;j++){x=xE+j*cw;rect(x,y,cw,rh,"#FBF8F3");if(d.ne[r]===j)marca(x+cw/2,y+rh/2,"c")}
  for(p=0;p<nR;p++){x=xR+p*cw;rect(x,y,cw,rh,"#FBF8F3");var lt=d.rgl&&d.rgl[r+"_"+p];if(lt){o.push('<circle cx="'+(x+cw/2)+'" cy="'+(y+rh/2)+'" r="11.5" fill="#fff" stroke="'+INK+'" stroke-width="1.8"/>');txt(x+cw/2,y+rh/2+4.5,lt,12.5,INK,700,"middle")}else marca(x+cw/2,y+rh/2,d.rg[r+"_"+p])}}
 for(l=0;l<nL;l++){y=yC+S+l*rh;for(a=0;a<nA;a++){x=cx-(a+1)*cw;rect(x,y,cw,rh,"#FBF8F3");var s=d.sw[a];if(s&&s.l===l)marca(x+cw/2,y+rh/2,s.m)}}
 // legenda
 var yl=yC+S+nL*rh+30;
 marca(x0+8,yl-4,"c");txt(x0+22,yl,"correlação forte · responsável principal",11.5);
 marca(x0+300,yl-4,"v");txt(x0+314,yl,"correlação fraca · apoio",11.5);
 txt(x0+2,yl+24,"Leitura: do sul, no sentido horário.",11.5,"#B04A1C",700);
 return '<svg viewBox="0 0 '+largura+" "+altura+'" width="'+largura+'" height="'+altura+'" style="width:'+largura+'px;height:'+altura+'px" role="img" aria-label="'+esc(d.titulo)+'">'+o.join("")+"</svg>"}

// ---------------------------------------------------------------- janela
var land=null;
function abrir(fn){
 var d=fn(),ov=document.createElement("div");ov.className="mx-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
 var corpo;
 if(d.vazio)corpo='<p class="mx-vazio">Registrem primeiro as fichas desta atividade. A matriz se desenha a partir delas.</p>';
 else{corpo='<div class="mx-svg">'+svg(d)+"</div>";
  if(d.itf.length)corpo+='<div class="mx-itf-w"><h4 class="mx-h">Interfaces a Pactuar</h4><table class="mx-itf"><thead><tr><th>De quem</th><th>O quê</th><th>Até quando</th><th>Aviso de atraso</th></tr></thead><tbody>'+
   d.itf.map(function(l){return "<tr>"+l.map(function(c){return "<td>"+esc(c||"")+"</td>"}).join("")+"</tr>"}).join("")+"</tbody></table></div>";
  if(d.fora)corpo+='<p class="mx-fora"><b>Fora da matriz:</b> '+esc(d.fora)+'</p>';
  corpo+='<p class="mx-nota">Desenhada a partir do que foi registrado nas fichas. Leitura: do sul, no sentido horário; os cantos ligam as seções vizinhas.</p>'}
 ov.innerHTML='<div class="mx-box" style="--mx:'+d.tom+'"><div class="mx-topo"><div><p class="mx-k">MATRIZ X</p><h3>'+esc(d.titulo)+'</h3><p class="mx-sub">'+esc(d.sub)+'</p></div><div class="mx-bts">'+
  (d.vazio?"":'<button type="button" class="btn" data-mx-pdf>Salvar em PDF</button>')+'<button type="button" class="btn btn--sec" data-mx-fechar>Fechar</button></div></div>'+corpo+"</div>";
 document.body.appendChild(ov);document.documentElement.classList.add("mx-aberta");
 function fechar(){ov.remove();document.documentElement.classList.remove("mx-aberta");document.removeEventListener("keydown",tecla)}
 function tecla(e){if(e.key==="Escape")fechar()}
 document.addEventListener("keydown",tecla);
 ov.addEventListener("click",function(e){if(e.target===ov)fechar()});
 q("[data-mx-fechar]",ov).addEventListener("click",fechar);
 var pdf=q("[data-mx-pdf]",ov);if(pdf)pdf.addEventListener("click",function(){
  document.documentElement.classList.add("mx-print");land=document.createElement("style");land.textContent="@page{size:A4 landscape;margin:10mm}";document.head.appendChild(land);
  window.print()});
}
window.addEventListener("afterprint",function(){document.documentElement.classList.remove("mx-print");if(land){land.remove();land=null}});

function chamada(depois,texto,rotulo,fn){if(!depois)return;var c=document.createElement("div");c.className="mx-chamada";
 c.innerHTML='<p>'+texto+'</p><button type="button" class="btn">'+rotulo+"</button>";depois.parentNode.insertBefore(c,depois.nextSibling);
 q("button",c).addEventListener("click",function(){abrir(fn)})}
var t8=q('[data-tabela="e1.a8.t"]');
if(t8){var w8=t8.closest(".tabela-w"),dx=w8&&w8.nextElementSibling&&w8.nextElementSibling.classList.contains("dicas-caixa")?w8.nextElementSibling:w8;
 chamada(dx,"Com os três momentos registrados, a matriz do grupo aparece montada numa página.","Ver a Matriz X do grupo",grupo)}
var t10=q('[data-tabela="e1.a10.int"]');
if(t10)chamada(t10.closest(".tabela-w"),"Com as fichas preenchidas, o seu esboço aparece montado numa página, para salvar em PDF.","Ver a minha Matriz X",minha);
})();
