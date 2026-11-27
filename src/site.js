const toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('#navigation');
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus();}});
for(const button of document.querySelectorAll('[data-palette]'))button.addEventListener('click',()=>{
 for(const item of document.querySelectorAll('[data-palette]'))item.setAttribute('aria-pressed',String(item===button));
 const early=button.dataset.palette==='1995',image=document.querySelector('#palette-picture');image.src=`../images/palette-${early?'1995':'1997'}.png`;image.alt=early?'A map on a magenta background, in the earlier palette source':'An F-16 cockpit screenshot with a stick figure holding an Abu Dabi sign';
 document.querySelector('#palette-caption').textContent=early?'The earlier image, dated 2 March 1995, survives on the 1996 discs.':'The replacement image is dated 22 May 1997 and appears on the later discs.';
});

// Load the player when requested, keeping the thumbnail usable as a normal link.
for(const preview of document.querySelectorAll('[data-youtube-id]'))preview.addEventListener('click',event=>{
 if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 const player=document.createElement('iframe');
 player.src=`https://www.youtube-nocookie.com/embed/${preview.dataset.youtubeId}?autoplay=1&rel=0`;
 player.title='Apache Longbow: DOS and Apache Redux comparison';
 player.allow='autoplay; encrypted-media; picture-in-picture; web-share';
 player.referrerPolicy='strict-origin-when-cross-origin';
 player.allowFullscreen=true;
 preview.replaceWith(player);
 player.focus();
});
