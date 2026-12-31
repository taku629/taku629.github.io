(function(){
  var root=document.documentElement;
  function setLang(l){
    root.setAttribute('data-lang',l); root.lang=l;
    document.querySelectorAll('.lang button[data-set]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.set===l))});
    var t=root.getAttribute('data-title-'+l); if(t){document.title=t}
    try{localStorage.setItem('lang',l)}catch(e){}
  }
  var q=new URLSearchParams(location.search).get('lang');
  var saved=null; try{saved=localStorage.getItem('lang')}catch(e){}
  setLang(q==='ja'||q==='en'?q:(saved||((navigator.language||'').toLowerCase().indexOf('ja')===0?'ja':'en')));
  document.querySelectorAll('.lang button[data-set]').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.set)})});
  document.querySelectorAll('.lang .swap').forEach(function(b){b.addEventListener('click',function(){setLang(root.getAttribute('data-lang')==='ja'?'en':'ja')})});
})();
