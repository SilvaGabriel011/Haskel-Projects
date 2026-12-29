/* Haskel Project — comportamento compartilhado pelas quatro paginas do site.
   Cada bloco checa se os elementos existem antes de rodar, porque este mesmo
   arquivo carrega em index.html, services.html, about.html e offcuts.html, e
   nem toda pagina tem todos os componentes. */
(function(){
  /* o script carregou: cancela o watchdog do <head> que revelaria o conteudo
     sem animacao caso este arquivo nao chegasse */
  clearTimeout(window.__haskelRevealGuard);

  var EMAIL = "info.haskel@gmail.com";

  /* PREENCHA: link do perfil no Google (ex.: "https://g.page/r/SEU-ID/review").
     Enquanto estiver vazio os cards de review nao viram link. */
  var GOOGLE_REVIEW_URL = "";

  function store(k,v){ try{ if(v===undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k,v); }catch(e){ return null; } }

  /* ---------- reveal on scroll ---------- */
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  /* A pagina ativa na nav e marcada com aria-current="page" no proprio HTML.
     Nao ha mais scroll-spy: as secoes viraram paginas. */

  /* ---------- formularios de call back -> email preenchido ---------- */
  document.querySelectorAll('form[data-lead]').forEach(function(f){
    f.addEventListener('submit', function(ev){
      ev.preventDefault();
      var input = f.querySelector('input[name=phone]');
      var phone = input ? input.value.trim() : '';
      if(!phone) return;
      var src = f.getAttribute('data-lead');
      /* data-subject deixa cada pagina manter o seu assunto (a de offcuts tem o
         proprio); sem ele vale o padrao */
      var subject = f.getAttribute('data-subject') || "Call back request - 10% off first job";
      var about = f.getAttribute('data-about') || "a quote";
      var body = "Hi Haskel Project,\n\nPlease call me back about " + about + ".\n\nPhone: " + phone + "\nFrom: " + src + "\n";
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      var ok = document.getElementById('mok');
      if(ok && f.closest('.modal')) ok.style.display = 'block';
      f.reset();
    });
  });

  /* ---------- formulario de orcamento -> email preenchido ---------- */
  var qf = document.getElementById('quoteForm');
  if(qf) qf.addEventListener('submit', function(ev){
    ev.preventDefault();
    var n = qf.name.value.trim(), p = qf.phone.value.trim(), j = qf.job.value.trim();
    var body = "Name: " + n + "\nPhone: " + p + "\n\nJob:\n" + j + "\n";
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Quote request from " + n) + "&body=" + encodeURIComponent(body);
  });

  /* ---------- comparador antes / depois (so na home) ---------- */
  var ba = document.getElementById('ba'), baRange = document.getElementById('baRange');
  if(ba && baRange){
    var moveTo = function(clientX){
      var r = ba.getBoundingClientRect();
      if(!r.width) return;
      var v = Math.max(0, Math.min(100, (clientX - r.left) / r.width * 100));
      baRange.value = v;
      ba.style.setProperty('--pos', v + '%');
    };
    var onMove = function(e){ moveTo(e.clientX); };
    /* o range fica por cima e invisivel: serve de controle de teclado e de ARIA.
       o arrasto e proprio, com pointer capture, para funcionar em toda a area
       e mapear a posicao exatamente (o thumb nativo tem folga nas pontas) */
    ba.addEventListener('pointerdown', function(e){
      e.preventDefault();
      baRange.focus();
      try{ ba.setPointerCapture(e.pointerId); }catch(err){}
      ba.addEventListener('pointermove', onMove);
      moveTo(e.clientX);
    });
    var endDrag = function(e){
      ba.removeEventListener('pointermove', onMove);
      try{ ba.releasePointerCapture(e.pointerId); }catch(err){}
    };
    ba.addEventListener('pointerup', endDrag);
    ba.addEventListener('pointercancel', endDrag);
    /* teclado e leitores de tela passam por aqui */
    baRange.addEventListener('input', function(){
      ba.style.setProperty('--pos', parseFloat(baRange.value) + '%');
    });
    ba.style.setProperty('--pos', parseFloat(baRange.value) + '%');
  }

  /* ---------- trilhos horizontais (trabalhos + reviews) ---------- */
  document.querySelectorAll('.rail').forEach(function(rail){
    var btns = document.querySelectorAll('[data-rail="' + rail.id + '"]');
    function refresh(){
      var max = rail.scrollWidth - rail.clientWidth - 1;
      btns.forEach(function(b){
        var dir = parseInt(b.getAttribute('data-dir'), 10);
        b.disabled = dir < 0 ? rail.scrollLeft <= 0 : rail.scrollLeft >= max;
      });
    }
    btns.forEach(function(b){
      b.addEventListener('click', function(){
        var card = rail.firstElementChild;
        var step = card ? card.getBoundingClientRect().width + 24 : rail.clientWidth * .8;
        rail.scrollBy({ left: step * parseInt(b.getAttribute('data-dir'), 10), behavior: 'smooth' });
      });
    });
    rail.addEventListener('scroll', refresh, {passive:true});
    window.addEventListener('resize', refresh, {passive:true});
    refresh();
  });

  /* ---------- reviews: so viram link quando a URL estiver preenchida ---------- */
  if(GOOGLE_REVIEW_URL){
    document.querySelectorAll('[data-review]').forEach(function(card){
      var link = document.createElement('a');
      link.className = card.className;
      link.href = GOOGLE_REVIEW_URL;
      link.target = '_blank';
      link.rel = 'noopener';
      link.innerHTML = card.innerHTML +
        '<span class="go">Read on Google <span aria-hidden="true">&#8594;</span></span>';
      card.parentNode.replaceChild(link, card);
      io.observe(link);
    });
  }

  /* ---------- popup de 10% (uma vez por sessao) ---------- */
  var ov = document.getElementById('ov');
  var mx = document.getElementById('mx');
  var ml = document.getElementById('ml');
  if(ov){
    var shown = store('haskel_pop') === '1';
    var open = function(){ if(shown) return; shown = true; store('haskel_pop','1'); ov.classList.add('show'); };
    var close = function(){ ov.classList.remove('show'); };
    if(mx) mx.addEventListener('click', close);
    if(ml) ml.addEventListener('click', function(e){ e.preventDefault(); close(); });
    ov.addEventListener('click', function(e){ if(e.target === ov) close(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') close(); });

    var fired = false;
    window.addEventListener('scroll', function(){
      if(fired) return;
      var d = document.body.scrollHeight - window.innerHeight;
      if(d > 0 && window.scrollY / d > 0.28){ fired = true; open(); }
    }, {passive:true});
    setTimeout(function(){ if(!fired){ fired = true; open(); } }, 25000);
  }
})();
