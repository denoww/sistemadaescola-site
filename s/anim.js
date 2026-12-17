/* Sistema da Escola: animações da página (JS puro, sem biblioteca).
   Regras: só transform/opacity; pausa fora da tela; com "reduzir movimento" ou sem JS fica o estado final. */
(function(){
'use strict';
var d=document,H=d.documentElement;
var MOV=H.classList.contains('mov');
var IO='IntersectionObserver' in window;

function $(s,c){return (c||d).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))}
function liga(el,v){if(el)el.classList.toggle('on',v!==false)}
function roteiro(){var ts=[];return{em:function(ms,f){ts.push(setTimeout(f,Math.max(0,ms)))},parar:function(){ts.forEach(clearTimeout);ts=[]}}}
function semTrans(raiz,f){raiz.classList.add('sem-trans');f();void raiz.offsetWidth;raiz.classList.remove('sem-trans')}

/* número que rola (odômetro): cada dígito é uma coluna 0-9 movida com translateY */
function odoMontar(el){
  if(el._odo)return;var txt=el.textContent.trim();el.textContent='';el._odo=[];
  txt.split('').forEach(function(ch){
    if(/\d/.test(ch)){
      var col=d.createElement('span');col.className='col';var tira=d.createElement('span');
      for(var n=0;n<10;n++){var i=d.createElement('i');i.textContent=n;tira.appendChild(i)}
      col.appendChild(tira);el.appendChild(col);el._odo.push(tira);
    }else{var s=d.createElement('span');s.textContent=ch;el.appendChild(s)}
  });
  odoValor(el,txt,true);
}
function odoValor(el,txt,instantaneo){
  if(!el._odo){el.textContent=txt;return}
  var dig=txt.replace(/\D/g,'').split('');
  el._odo.forEach(function(tira,k){
    var n=+dig[k]||0;
    if(instantaneo){tira.style.transition='none'}
    tira.style.transform='translateY('+(-n*10)+'%)';
    if(instantaneo){void tira.offsetWidth;tira.style.transition=''}
  });
}

/* observa entrada/saída da tela */
function vigiar(el,entra,sai,limiar){
  if(!IO){entra();return}
  new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?entra():(sai&&sai())})},{threshold:limiar||0.3}).observe(el);
}

/* cena que roda uma vez ao aparecer; se sair no meio, vai direto ao estado final */
function cenaUmaVez(raiz,armar,rodar,finalizar){
  if(!raiz||!MOV)return;
  var R=roteiro(),estado='parada';
  raiz.classList.add('armado');armar();
  vigiar(raiz,function(){if(estado==='parada'){estado='rodando';rodar(R,function(){estado='feita'})}},
    function(){if(estado==='rodando'){R.parar();estado='feita';finalizar&&finalizar();raiz.classList.remove('armado')}},0.35);
}

/* ================= A1: topo em loop + demo viva ================= */
(function(){
  var raiz=$('#a1');if(!raiz)return;
  var palco=$('.a1-palco',raiz),aluno=$('.a1-aluno',raiz),crach=$('.crach',raiz),braco=$('.a1-braco',raiz),
      mB=$('.a1-mold .branca',raiz),mV=$('.a1-mold .verde',raiz),ok=$('.a1-ok',raiz),rel=$('.a1-relogio',raiz),
      cont=$('.a1-cont .odo',raiz),lista=$('.a1-lista',raiz),ul=$('.a1-lista ul',raiz),cham=$('.a1-chamada',raiz),
      turma=$('.a1-turma',raiz),ps=$$('.a1-chamada .p',raiz),pronta=$('.a1-pronta',raiz),
      nomes=[$('.n1',raiz),$('.n2',raiz),$('.n3',raiz),$('.n4',raiz),$('.n5',raiz)],fila=$('.a1-fila',raiz),
      cel=$('.a1-cel',raiz),bolha=$('.a1-bolha',raiz),curto=$('.a1-curto',raiz),hora=$('.a1-hora',raiz),hora2=$('.a1-hora2',raiz),
      semfoto=$('.a1-semfoto',raiz),demo=$('.a1-demo',raiz),voz=$('#a1-voz'),bts=$$('.a1-demo button',raiz);
  var ALUNOS=[{n:'Ana L.',t:'7º A',c:'Ana',h:'07:02'},{n:'Pedro S.',t:'6º B',c:'Pedro',h:'07:04'},
              {n:'Bruno S.',t:'7º A',c:'Bruno',h:'07:05'},{n:'Carla D.',t:'7º A',c:'Carla',h:'07:07'}];
  var TURMAS={'7º A':['Ana L.','Bruno S.','Carla D.','Eduarda P.','Diego M.'],'6º B':['Pedro S.','Júlia R.','Rafael T.','Lia F.','Marina C.']};
  var BASE=105,dentro={},R=roteiro(),idx=0,visivel=false,rodando=false,demoAtivo=false;
  function qtd(){return BASE+Object.keys(dentro).length}
  function menos1(h){var m=+h.slice(3)-1;return h.slice(0,3)+(m<10?'0':'')+m}
  function chamada(a){turma.textContent=a.t;TURMAS[a.t].forEach(function(n,k){nomes[k].textContent=n})}
  function mensagem(a){curto.textContent=a.c;hora.textContent=a.h;hora2.textContent=a.h}
  function falar(a){if(voz)voz.textContent='Exemplo: '+a.n+', '+a.t+', entrou às '+a.h+'. Na escola agora: '+qtd()+'. A família recebeu texto e hora, sem foto.'}
  function marcarBotao(i){bts.forEach(function(b,k){b.setAttribute('aria-pressed',k===i?'true':'false')})}
  demo.hidden=false;
  function mostrarPalco(){ /* no celular os botões ficam abaixo do painel: leva a catraca para a tela */
    var r=palco.getBoundingClientRect();
    if(r.top<70||r.top>window.innerHeight*0.5)palco.scrollIntoView({block:'start',behavior:MOV?'smooth':'auto'});
  }

  if(!MOV){ /* sem movimento: o toque mostra direto o estado final com aquele aluno */
    bts.forEach(function(b){b.addEventListener('click',function(){
      var i=+b.dataset.aluno,a=ALUNOS[i];dentro[i]=1;
      rel.textContent=a.h;cont.textContent=qtd();chamada(a);mensagem(a);marcarBotao(i);falar(a);mostrarPalco();
    })});
    return;
  }

  raiz.classList.add('armado');odoMontar(cont);
  /* o celular e a mensagem anterior ficam sempre visíveis: nenhum quadro nasce vazio */
  semTrans(raiz,function(){liga(cel);liga(bolha);mensagem({c:'Júlia',h:'06:58'})});

  function novaLinha(a){
    var li=d.createElement('li');li.className='nova';
    var b=d.createElement('b');b.textContent=a.n+' · '+a.t;var s=d.createElement('span');s.textContent=a.h+' · Entrada · rosto';
    li.appendChild(b);li.appendChild(s);li.style.opacity='0';
    ul.insertBefore(li,ul.firstChild);
    ul.style.transition='none';ul.style.transform='translateY(-'+li.offsetHeight+'px)';void ul.offsetWidth;
    ul.style.transition='';ul.style.transform='';li.style.opacity='1';
    while(ul.children.length>6)ul.removeChild(ul.lastChild);
  }
  function zerar(a){
    semTrans(raiz,function(){
      [fila,mB,mV,ok,cham,pronta].concat(ps).forEach(function(e){liga(e,false)});
      liga(lista);liga(aluno);aluno.classList.remove('passa');aluno.classList.add('chega');braco.classList.remove('aberto');
      $$('li.nova',ul).forEach(function(li){li.classList.remove('nova')});
      crach.textContent=a.n+' · '+a.t;rel.textContent=menos1(a.h);odoValor(cont,String(qtd()),true);
    });
    palco.classList.remove('esmaece');
  }
  function ciclo(i,viaDemo){
    R.parar();rodando=true;idx=i;var a=ALUNOS[i];
    if(!viaDemo&&i===0)dentro={};
    zerar(a);var t=viaDemo?-200:0;
    R.em(t+1100,function(){liga(mB)});
    R.em(t+2000,function(){liga(mB,false);liga(mV);liga(ok)});
    R.em(t+2900,function(){braco.classList.add('aberto');aluno.classList.add('passa');liga(aluno,false)});
    R.em(t+3300,function(){liga(mV,false);liga(ok,false);liga(fila)});
    R.em(t+3600,function(){rel.textContent=a.h;dentro[i]=1;odoValor(cont,String(qtd()));novaLinha(a)});
    R.em(t+4100,function(){braco.classList.remove('aberto')});
    R.em(t+5200,function(){chamada(a);liga(lista,false);liga(cham)});
    ps.forEach(function(p,k){R.em(t+5600+k*400,function(){liga(p)})});
    R.em(t+6900,function(){liga(pronta)});
    R.em(t+7800,function(){bolha.classList.add('troca')});
    R.em(t+8100,function(){mensagem(a);bolha.classList.remove('troca')});
    if(viaDemo){
      R.em(t+9000,function(){falar(a)});
      R.em(t+15000,function(){demoAtivo=false;marcarBotao(-1);if(visivel&&!d.hidden)ciclo((i+1)%ALUNOS.length);else rodando=false});
    }else{
      R.em(11000,function(){palco.classList.add('esmaece')});
      R.em(11800,function(){ciclo((i+1)%ALUNOS.length)});
    }
  }
  function parar(){R.parar();rodando=false;demoAtivo=false;marcarBotao(-1)}
  function retomar(){if(visivel&&!d.hidden&&!rodando)ciclo(idx)}
  bts.forEach(function(b){b.addEventListener('click',function(){
    var i=+b.dataset.aluno;demoAtivo=true;marcarBotao(i);mostrarPalco();ciclo(i,true);
  })});
  vigiar(raiz,function(){visivel=true;retomar()},function(){visivel=false;parar()},0.2);
  d.addEventListener('visibilitychange',function(){d.hidden?parar():retomar()});
})();

/* ================= A2: a conta da nota ================= */
(function(){
  var raiz=$('#a2');if(!raiz)return;
  var odos=$$('.odo',raiz),fAmb=$('.a2-fundo.amb',raiz),pAmb=$('.a2-ponto.amb',raiz),pVer=$('.a2-ponto.ver',raiz),
      selo=$('.a2-selo',raiz),conta=$('.a2-conta',raiz),fin=$('.a2-cel.final',raiz),carimbo=$('.a2-carimbo',raiz);
  var FINAL=['6,6','8,0','7,3'];
  cenaUmaVez(raiz,function(){
    odos.forEach(function(o){odoMontar(o);odoValor(o,'0,0',true)});
    odos[0].classList.add('ap');odos[1].classList.add('ap');
  },function(R,fim){
    R.em(200,function(){liga(odos[0]);odoValor(odos[0],'6,6')});
    R.em(1100,function(){liga(fAmb);liga(pAmb)});
    R.em(2200,function(){liga(selo)});
    R.em(4400,function(){liga(selo,false)});
    R.em(5000,function(){liga(odos[1]);odoValor(odos[1],'8,0')});
    R.em(6000,function(){liga(conta)});
    R.em(6500,function(){liga(fin);odoValor(odos[2],'7,3');liga(pVer)});
    R.em(7900,function(){liga(carimbo);fim()});
  },function(){odos.forEach(function(o,k){odoValor(o,FINAL[k],true)})});
})();

/* ================= A3: o cartão do simulado sendo lido ================= */
(function(){
  var raiz=$('#a3');if(!raiz)return;
  var cam=$('.a3-cam',raiz),faixa=$('.a3-faixa',raiz),res=$$('.a3-res',raiz),resumo=$('.a3-resumo',raiz);
  cenaUmaVez(raiz,function(){},function(R,fim){
    R.em(200,function(){liga(cam)});
    R.em(900,function(){liga(faixa);faixa.classList.add('desce')});
    res.forEach(function(r,k){R.em(1050+k*300,function(){liga(r)})});
    R.em(4100,function(){liga(faixa,false)});
    R.em(4400,function(){liga(resumo);fim()});
  });
})();

/* ================= A4: as pastas viram um sistema ================= */
(function(){
  var raiz=$('#a4');if(!raiz)return;
  var hoje=$('.a4-hoje',raiz),itens=$$('.a4-itens li',raiz),jan=$('.a4-janela',raiz),abas=$$('.a4-abas li',raiz),frase=$('.a4-frase',raiz),linhas=$$('.a4-lista li',raiz);
  cenaUmaVez(raiz,function(){
    semTrans(raiz,function(){liga(hoje);itens.forEach(function(i){liga(i)})});
  },function(R,fim){
    itens.forEach(function(it,k){R.em(1800+k*170,function(){
      var a=raiz.getBoundingClientRect(),b=it.getBoundingClientRect();
      var dx=a.left+a.width/2-(b.left+b.width/2),dy=a.top+a.height/2-(b.top+b.height/2);
      it.style.transform='translate('+Math.round(dx)+'px,'+Math.round(dy)+'px) scale(.25)';liga(it,false);
    })});
    var t=1800+itens.length*170+300;
    R.em(t,function(){liga(hoje,false);liga(jan)});
    abas.forEach(function(ab,k){R.em(t+300+k*120,function(){liga(ab)})});
    var t2=t+300+abas.length*120+200;
    linhas.forEach(function(l,k){R.em(t2+k*220,function(){liga(l)})});
    R.em(t2+linhas.length*220+250,function(){liga(frase);fim()});
  });
})();

/* ================= A6: a saída dos pequenos ================= */
(function(){
  var raiz=$('#a6');if(!raiz)return;
  var h1=$('.a6-rel .h1',raiz),h2=$('.a6-rel .h2',raiz),ag=$('.a6-lista li:first-child .ag',raiz),saiu=$('.a6-lista .saiu',raiz),
      c1=$('.a6-cartao.c1',raiz),c2=$('.a6-cartao.c2',raiz),bt=$('.a6-bt',raiz);
  cenaUmaVez(raiz,function(){semTrans(raiz,function(){liga(h1);liga(ag);liga(c1)})},function(R,fim){
    R.em(2000,function(){bt.classList.add('aperta')});
    R.em(2250,function(){bt.classList.remove('aperta')});
    R.em(2500,function(){liga(c1,false);liga(ag,false);liga(saiu);liga(h1,false);liga(h2)});
    R.em(3900,function(){liga(c2);fim()});
  });
})();

/* ================= A5: entradas ao rolar e fases que acendem ================= */
(function(){
  var rv=$$('.rv');
  if(!MOV||!IO){rv.forEach(function(e){e.classList.add('visto')});}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visto');io.unobserve(e.target)}})},{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
    rv.forEach(function(e){io.observe(e)});
  }
  var fases=$$('.fases li');
  if(!MOV||!IO){fases.forEach(function(e){e.classList.add('aceso')});return}
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('aceso');io2.unobserve(e.target)}})},{rootMargin:'0px 0px -30% 0px'});
  fases.forEach(function(e){io2.observe(e)});
})();

/* ================= vídeo =================
   O HTML traz só o MP4 16:9, sem poster e com preload="none" (nada baixa antes do play).
   Aqui: confere com HEAD só o arquivo que vai tocar (9:16 no celular), põe a capa certa,
   esconde os controles nativos até o primeiro toque e não liga a legenda VTT (o MP4 já
   traz a legenda na imagem; a faixa fica disponível no botão de legendas). */
(function(){
  var caixa=$('#vid');if(!caixa)return;
  var v=$('video',caixa),src=$('source',v),capa=$('.vid-capa',caixa),est=$('.vid-capa .e',caixa),play=$('.vid-play',caixa);
  var celular=window.matchMedia&&matchMedia('(max-width:600px)').matches;
  var V='s/video/',pendente=false;
  function existe(url){return fetch(url,{method:'HEAD',cache:'no-store'}).then(function(r){return r.ok}).catch(function(){return false})}
  function imagemOk(url){return new Promise(function(ok){var i=new Image();i.onload=function(){ok(i.naturalWidth>0)};i.onerror=function(){ok(false)};i.src=url})}
  function emProducao(){
    v.hidden=true;v.removeAttribute('controls');capa.hidden=false;est.hidden=false;play.hidden=true;caixa.classList.add('sem-video');
  }
  if(!window.fetch||!window.Promise)return; /* navegador antigo: fica o vídeo com controles nativos */
  v.removeAttribute('controls');capa.hidden=false; /* enquanto confere os arquivos, a capa em HTML cobre o vídeo */
  function perto(){ /* a capa só baixa quando o vídeo chega perto da tela: não disputa banda com o topo */
    return new Promise(function(ok){
      if(!IO){ok();return}
      var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();ok()}},{rootMargin:'600px 0px'});
      io.observe(caixa);
    });
  }
  function montar(nome,capaUrl,vertical){
    if(vertical){src.src=V+nome;caixa.classList.add('vertical');pendente=true} /* load() só no play: nada baixa antes */
    play.hidden=false;
    var webp=capaUrl.replace(/\.jpg$/,'.webp');
    return perto().then(function(){return imagemOk(webp)}).then(function(ok){return ok?webp:imagemOk(capaUrl).then(function(ok2){return ok2?capaUrl:null})}).then(function(url){
      if(url){v.poster=url;capa.hidden=true}else caixa.classList.add('com-capa');
    });
  }
  (celular?existe(V+'sistemadaescola-9x16.mp4'):Promise.resolve(false)).then(function(tem9){
    if(tem9)return montar('sistemadaescola-9x16.mp4',V+'capa-9x16.jpg',true);
    return existe(V+'sistemadaescola-16x9.mp4').then(function(tem16){
      if(!tem16){emProducao();return}
      return montar('sistemadaescola-16x9.mp4',V+'capa-16x9.jpg',false);
    });
  });
  function tocar(){play.hidden=true;capa.hidden=true;v.controls=true;if(pendente){pendente=false;v.load()}var p=v.play();if(p&&p.catch)p.catch(function(){});v.focus()}
  play.addEventListener('click',tocar);
  v.addEventListener('play',function(){play.hidden=true;capa.hidden=true;v.controls=true});
  src.addEventListener('error',emProducao);
})();

/* ================= WhatsApp fixo no celular: some sobre o topo, o fim e o rodapé ================= */
(function(){
  var f=d.getElementById('zap-fixo');if(!f||!IO)return;
  var vis=[],io=new IntersectionObserver(function(es){
    es.forEach(function(e){var k=vis.indexOf(e.target);if(e.isIntersecting){if(k<0)vis.push(e.target)}else if(k>=0)vis.splice(k,1)});
    aplicar();
  });
  $$('#topo,#fim,footer,.acoes .bt,.faq-mais .bt').forEach(function(a){io.observe(a)});
  var v=d.getElementById('vid-el'),tocando=false;
  function aplicar(){f.classList.toggle('oculto',vis.length>0||tocando)}
  if(v){
    v.addEventListener('play',function(){tocando=true;aplicar()});
    v.addEventListener('pause',function(){tocando=false;aplicar()});
    v.addEventListener('ended',function(){tocando=false;aplicar()});
  }
})();

/* ================= menu (details) =================
   Celular (≤760px): painel de tela cheia; trava a rolagem do fundo só enquanto aberto (classe menu-aberto no <html>,
   tirada em TODO fechamento pelo evento toggle), foco preso no painel e devolvido ao botão.
   Tablet: lista suspensa. Fecha ao tocar num item, no ×, fora dele ou no Esc. Sem JS: <details> puro. */
(function(){
  var m=$('.menu');if(!m)return;
  var s=$('summary',m),p=$('.menu-painel',m),x=$('.mp-x',m);
  var cel=window.matchMedia?matchMedia('(max-width:760px)'):{matches:false};
  function folha(){return cel.matches}
  function fechar(foco){
    if(!m.open)return;
    if(folha()&&MOV&&!m.classList.contains('fechando')){
      m.classList.add('fechando');
      setTimeout(function(){m.classList.remove('fechando');m.open=false;sync();if(foco)s.focus()},190);
    }else{m.open=false;sync();if(foco)s.focus()}
  }
  function sync(){
    var aberto=m.open,f=aberto&&folha();
    s.setAttribute('aria-expanded',aberto?'true':'false');
    H.classList.toggle('menu-aberto',f);
    if(f){p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');setTimeout(function(){x&&x.focus({preventScroll:true})},30)}
    else{p.removeAttribute('role');p.removeAttribute('aria-modal');m.classList.remove('fechando')}
  }
  s.setAttribute('aria-expanded','false');
  m.addEventListener('toggle',sync);
  if(cel.addEventListener)cel.addEventListener('change',sync);
  x&&x.addEventListener('click',function(){fechar(true)});
  $$('a',p).forEach(function(a){a.addEventListener('click',function(){m.classList.remove('fechando');m.open=false;sync()})});
  d.addEventListener('click',function(e){if(m.open&&!m.contains(e.target))fechar(false)});
  d.addEventListener('keydown',function(e){
    if(!m.open)return;
    if(e.key==='Escape'||e.key==='Esc'){e.preventDefault();fechar(true);return}
    if(e.key==='Tab'&&folha()){
      var fs=$$('a,button',p).filter(function(el){return el.offsetParent!==null});if(!fs.length)return;
      var i=fs.indexOf(d.activeElement);
      if(e.shiftKey&&(i<=0)){e.preventDefault();fs[fs.length-1].focus()}
      else if(!e.shiftKey&&(i===-1||i===fs.length-1)){e.preventDefault();fs[0].focus()}
    }
  });
})();

/* ================= celular: listas que abrem ("ver tudo"); no computador ficam abertas ================= */
(function(){
  var mq=window.matchMedia&&matchMedia('(min-width:601px)'),ds=$$('details.mais-cel.abre-desk');
  function sync(){ds.forEach(function(x){if(mq&&mq.matches){x.open=true;x.classList.add('fixo')}else x.classList.remove('fixo')})}
  sync();if(mq&&mq.addEventListener)mq.addEventListener('change',sync);
})();
})();
