/* Image slots: put a photo at the path in data-img (inside the images folder) and it appears automatically. */
document.querySelectorAll('[data-img]').forEach(function(slot){
  var img=new Image();
  img.onload=function(){img.alt=slot.dataset.alt||'';slot.appendChild(img);slot.classList.add('has-img');};
  img.src=slot.dataset.img;
});

/* Mobile menu */
var btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
if(btn){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});}

/* Gallery filter + viewer */
var g=document.getElementById('gallery');
if(g){
  var chips=document.querySelectorAll('.chip');
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
    g.querySelectorAll('figure').forEach(function(f){f.hidden=!(c.dataset.f==='all'||f.dataset.cat===c.dataset.f)});
  })});
  var lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap'),cur=0;
  function items(){return Array.prototype.filter.call(g.querySelectorAll('figure'),function(f){return !f.hidden&&f.querySelector('.slot').classList.contains('has-img')})}
  function show(i){var l=items();if(!l.length)return;cur=(i+l.length)%l.length;var f=l[cur];lbImg.src=f.querySelector('img').src;lbCap.textContent=f.dataset.cap||''}
  g.addEventListener('click',function(e){var f=e.target.closest('figure');if(!f||!f.querySelector('.has-img'))return;show(items().indexOf(f));lb.hidden=false;document.getElementById('lbClose').focus()});
  function close(){lb.hidden=true}
  document.getElementById('lbClose').onclick=close;
  document.getElementById('lbPrev').onclick=function(){show(cur-1)};
  document.getElementById('lbNext').onclick=function(){show(cur+1)};
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
}
