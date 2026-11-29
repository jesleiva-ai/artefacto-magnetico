// Comportamiento compartido de los productos adicionales: tema, letra, copiar, pestañas y progreso.
(function(){
  var root=document.documentElement,pref={};
  try{pref=JSON.parse(localStorage.getItem("ctpt-pref")||"{}")||{}}catch(e){}
  function sp(){try{localStorage.setItem("ctpt-pref",JSON.stringify(pref))}catch(e){}}
  function apply(){
    if(pref.light)root.setAttribute("data-theme","light");else root.removeAttribute("data-theme");
    document.body.style.fontSize=pref.big?"21px":"";
    var t=document.getElementById("themeBtn"),s=document.getElementById("sizeBtn");
    if(t)t.textContent=pref.light?"🌙 Modo oscuro":"☀️ Modo claro";
    if(s)s.textContent=pref.big?"A− Letra normal":"A+ Letra más grande";
  }
  document.addEventListener("click",function(e){
    if(e.target.id==="themeBtn"){pref.light=!pref.light;sp();apply()}
    if(e.target.id==="sizeBtn"){pref.big=!pref.big;sp();apply()}
  });

  function fallback(t){var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}a.remove()}
  window.copyText=function(t,b){
    function ok(){if(!b)return;var o=b.textContent;b.textContent="¡Copiado!";b.classList.add("ok");setTimeout(function(){b.textContent=o;b.classList.remove("ok")},1800)}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){fallback(t);ok()})}else{fallback(t);ok()}
  };
  window.addCopyButtons=function(scope){
    (scope||document).querySelectorAll(".prompt").forEach(function(p){
      if(p.querySelector(".copy"))return;
      var b=document.createElement("button");b.className="copy";b.type="button";b.textContent="Copiar";p.insertBefore(b,p.firstChild);
      b.addEventListener("click",function(){var c=p.cloneNode(true);c.querySelectorAll(".lbl,.copy").forEach(function(x){x.remove()});copyText(c.textContent.trim(),b)});
    });
  };

  function tabs(){
    var bs=document.querySelectorAll(".tabs [data-tab]");if(!bs.length)return;
    function show(id){bs.forEach(function(b){b.classList.toggle("on",b.dataset.tab===id)});
      document.querySelectorAll(".tab").forEach(function(t){t.classList.toggle("on",t.id==="t-"+id)})}
    bs.forEach(function(b){b.addEventListener("click",function(){location.hash=b.dataset.tab})});
    function cur(){var h=(location.hash||"").slice(1);return document.getElementById("t-"+h)?h:bs[0].dataset.tab}
    window.addEventListener("hashchange",function(){show(cur());window.scrollTo(0,0)});show(cur());
  }

  function checks(){
    var key="ctpt-checks-"+location.pathname,st={};
    try{st=JSON.parse(localStorage.getItem(key)||"{}")||{}}catch(e){}
    document.querySelectorAll(".check input[type=checkbox]").forEach(function(c,i){
      c.checked=!!st[i];c.addEventListener("change",function(){st[i]=c.checked;try{localStorage.setItem(key,JSON.stringify(st))}catch(e){}});
    });
  }
  document.addEventListener("DOMContentLoaded",function(){apply();addCopyButtons();tabs();checks()});
})();
