function render() {
  let segments=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
  english=segments[0]==='en';
  if(english) segments.shift();
  parts=segments;page=parts[0]||'home';path=parts.join('/');
  let content, title;
  if(page==='products'){
    const c=catBy(parts[1]),m=models.find(x=>x.id===parts[2]&&x.category===c?.id);
    content=m?product(m):catalogue(c);title=m?titleOf(m):c?pick(c.name):pick(pages.products);
  } else {
    const make={home,about,downloads,news,contact}[page]||home;
    content=make();title=page==='news'?pick(posts.find(p=>p.id===parts[1])?.title||pages.news):pick(pages[page]||pages.home);
  }
  document.documentElement.lang=english?'en':'zh-CN';document.title=title+' · '+brand();
  document.body.classList.remove('menu-open');chrome();main.innerHTML=content;
  const target=page==='about'&&Object.hasOwn(aboutSections,parts[1])?document.getElementById(parts[1]):null;
  if(target) target.scrollIntoView({behavior:'instant'});else window.scrollTo({top:0,behavior:'instant'});
  observer.disconnect();
  main.querySelectorAll('.card').forEach((el,i)=>{el.style.setProperty('--delay',(i%3)*85+'ms');observer.observe(el)});
}
const observer=new IntersectionObserver(entries=>{for(const e of entries) if(e.isIntersecting){e.target.classList.add('arrive');observer.unobserve(e.target)}});
function closeMenus() {
  header.querySelectorAll('.nav-item.open').forEach(el=>{el.classList.remove('open');el.querySelector('.disclose').setAttribute('aria-expanded','false')});
}
function mobileMenu(open) {
  document.body.classList.toggle('menu-open',open);$('#menu').setAttribute('aria-expanded',String(open));
}
function search(open) {
  $('#searchbox').hidden=!open;$('#search-toggle').setAttribute('aria-expanded',String(open));
  if(open){closeMenus();mobileMenu(false);$('#search').focus();suggest()}
}
function suggest() {
  const q=$('#search').value.trim().toLowerCase();
  const matches=models.filter(m=>(titleOf(m)+' '+pick(catBy(m.category).name)).toLowerCase().includes(q));
  $('#results').innerHTML=matches.slice(0,8).map(m=>link(productLink(m),titleOf(m),'result')).join('')||`<p>${t('没有匹配型号，可试试 HG。','No results. Try HG.')}</p>`;
}
document.addEventListener('input',event=>{if(event.target.id==='search')suggest()});
document.addEventListener('click',event=>{
  const el=event.target, toggle=el.closest('.disclose');
  if(!el.closest('#searchbox,#search-toggle'))search(false);
  if(toggle){
    const item=toggle.closest('.nav-item'),open=!item.classList.contains('open');
    closeMenus();item.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));return;
  }
  closeMenus();
  if(el.closest('#search-toggle'))search($('#searchbox').hidden);
  else if(el.closest('#menu'))mobileMenu(!document.body.classList.contains('menu-open'));
  else if(el.closest('#theme')){
    const dark=document.documentElement.classList.toggle('dark');
    $('#theme').innerHTML=svg(dark?icons.moon:icons.sun);
    try{localStorage.setItem('hg-theme',dark?'dark':'light')}catch{}
  }else if(el.closest('.gallery')){
    const button=el.closest('.gallery');$('#viewer-title').textContent=button.textContent;$('#viewer-image').src='assets/'+button.dataset.image+'.webp';$('#viewer-image').alt=button.textContent;$('#viewer').showModal();
  }else if(el.closest('a') || !el.closest('header'))mobileMenu(false);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    if(!$('#searchbox').hidden){search(false);$('#search-toggle').focus()}
    closeMenus();mobileMenu(false);
  }
  if(event.key==='ArrowDown'&&event.target.id==='search'){$('#results a')?.focus();event.preventDefault()}
  if(event.key==='Enter'&&event.target.id==='search')$('#results a')?.click();
});
window.addEventListener('hashchange',render);
window.matchMedia('(max-width:960px)').addEventListener('change',()=>mobileMenu(false));
try{document.documentElement.classList.toggle('dark',localStorage.getItem('hg-theme')==='dark')}catch{}
render();
main.addEventListener('click',event=>{
  const group=event.target.closest('[data-group]');
  if(group){
    const index=Number(group.dataset.group);
    main.querySelectorAll('.gallery').forEach((button,i)=>button.hidden=Math.floor(i/3)!==index);
    main.querySelectorAll('[data-group]').forEach(button=>button.disabled=button===group);
    main.querySelector('.pager output').textContent=(index+1)+' / 2';
  }
  const provider=event.target.closest('[data-map]');
  if(provider){
    const google=provider.dataset.map==='google';
    const src=google?'https://maps.google.com/maps?q=Guangzhou&z=10&output=embed':'https://yandex.com/map-widget/v1/?ll=113.26%2C23.13&z=10';
    const dest=google?'https://www.google.com/maps/search/?api=1&query=Guangzhou':'https://yandex.com/maps/?text=Guangzhou';
    main.querySelectorAll('[data-map]').forEach(button=>button.setAttribute('aria-pressed',String(button===provider)));
    $('#online-map').innerHTML=`<iframe title="${provider.textContent}" src="${src}" referrerpolicy="no-referrer"></iframe><a href="${dest}" target="_blank" rel="noopener">${t('在新窗口打开地图','Open map in a new window')}</a>`;
  }
});
