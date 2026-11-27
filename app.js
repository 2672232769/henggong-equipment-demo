const $ = selector => document.querySelector(selector);
const header = $('#header'), main = $('#main'), footer = $('#footer');
let english = false, page = '', parts = [], path = '';
const t = (zh,en) => english ? en : zh;
const pick = pair => t(...pair);
const url = (route='', lang=english) => '#/'+(lang?'en/':'')+route;
const link = (route,label,cls='') => `<a class="${cls}" href="${url(route)}">${label}</a>`;
const image = (name,alt='',cls='') => `<img src="assets/${name}.webp" alt="${alt}" class="${cls}" loading="lazy">`;
const catBy = id => categories.find(c=>c.id===id);
const catLink = c => link('products/'+c.id,pick(c.name));
const categoryTitle = () => t('产品分类','Product categories');
const brand = () => t('衡工设备','Henggong Equipment');
const pages = {home:['首页','Home'],products:['产品中心','Products'],about:['关于我们','About us'],downloads:['资料下载','Downloads'],news:['新闻中心','News'],contact:['联系我们','Contact']};
const aboutSections = {history:['发展历程','History'],advantages:['核心优势','Strengths'],honors:['荣誉资质','Qualifications'],sites:['我们的工厂','Our sites']};
const svg = (d,cls='') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const icons = {search:'M20 20l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 1 1 14 0',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2m-3 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',moon:'M20 15A8 8 0 0 1 9 4a9 9 0 1 0 11 11',menu:'M3 6h18M3 12h18M3 18h18',down:'M6 9l6 6 6-6',check:'M4 12l5 5L20 6',file:'M5 2h9l5 5v15H5zM14 2v6h5M8 13h8m-8 4h6'};
const head = (title,desc) => `<div class="section-head"><h2>${title}</h2><p>${desc}</p></div>`;
const band = (title,desc) => `<div class="page-band"><div class="wrap"><h1>${title}</h1><p>${desc}</p></div></div>`;
const crumb = items => `<div class="crumb">${[link('',pick(pages.home)),...items].join('<i>/</i>')}</div>`;
const catText = c => pick(c.about);
const titleOf = m => m.id+' '+pick(m.name);
const productLink = m => 'products/'+m.category+'/'+m.id;
const groupLinks = () => Object.entries(aboutSections).map(([id,label])=>link('about/'+id,pick(label))).join('');
function navItem(key) {
  const label=pick(pages[key]), target=key==='home'?'':key;
  const children=key==='products'?categories.map(catLink).join(''):key==='about'?groupLinks():'';
  return `<div class="nav-item ${page===key?'active':''}">${link(target,label)}${children?`<button class="disclose" aria-label="${label}" aria-expanded="false">${svg(icons.down)}</button><div class="dropdown">${children}</div>`:''}</div>`;
}
function chrome() {
  const langLabel=t('简体中文','English');
  header.innerHTML=`<div class="nav-wrap"><a class="brand" href="${url()}" aria-label="${brand()}"><b>HG</b></a>
  <nav id="nav" aria-label="${t('主导航','Main navigation')}">${Object.keys(pages).map(navItem).join('')}</nav>
  <div class="tools"><div class="nav-item language"><button class="disclose" aria-expanded="false">${langLabel} ${svg(icons.down)}</button><div class="dropdown"><a lang="zh-CN" href="${url(path,false)}">简体中文</a><a lang="en" href="${url(path,true)}">English</a></div></div>
  <button class="tool" id="search-toggle" aria-label="${t('搜索产品','Search products')}" aria-expanded="false">${svg(icons.search)}</button>
  <button class="tool" id="theme" aria-label="${t('切换明暗主题','Toggle color theme')}">${svg(document.documentElement.classList.contains('dark')?icons.moon:icons.sun)}</button>
  <button class="tool" id="menu" aria-controls="nav" aria-expanded="false" aria-label="${t('导航菜单','Menu')}">${svg(icons.menu)}</button></div>
  <div id="searchbox" hidden><input type="search" id="search" aria-label="${t('搜索产品型号','Search models')}" placeholder="${t('输入产品名称或型号','Search by model or name')}"><div id="results" aria-live="polite"></div></div></div>`;
  footer.innerHTML=`<div class="wrap footer-grid"><div>${link('',brand(),'foot-brand')}<p>${t('举升设备与工位解决方案','Lifting equipment and workshop solutions')}</p></div><div><h3>${pick(pages.products)}</h3>${categories.map(catLink).join('')}</div><div><h3>${pick(pages.about)}</h3>${groupLinks()}</div><div><h3>${t('服务与资讯','Resources')}</h3>${['downloads','news','contact'].map(k=>link(k,pick(pages[k]))).join('')}</div></div><div class="wrap legal">© ${brand()} · ${t('本地演示。图片、型号与参数均为占位内容。','Local demo. Images, models and specifications are illustrative.')}</div>`;
}
function card(m) {
  return `<a class="card model" href="${url(productLink(m))}"><div class="thumb">${image(m.image)}</div><div class="pad"><span class="tag">${pick(catBy(m.category).name)}</span><h3>${titleOf(m)}</h3><p>${catText(catBy(m.category))}</p><b class="more">${t('查看详情','View details')}</b></div></a>`;
}
function home() {
  const values=[
    ['M3 12l6 6L21 5','质量管理','Quality management','从部件检查到设备交付，按工序记录。','Track components from inspection to delivery.'],
    ['M12 2l8 3v7q0 5-8 10-8-5-8-10V5z','技术资料','Technical library','按设备型号整理图纸与维护记录。','Find drawings and service notes by model.'],
    ['M3 17v-5a9 9 0 0 1 18 0v5m-18-1h4v-5H3m18 5h-4v-5h4','选型服务','Selection support','结合工位空间与车辆范围比较配置。','Compare options for your vehicles and service bays.']
  ];
  return `<section class="hero"><div class="wrap hero-grid"><div><h1>${t('专业举升机解决方案','Professional vehicle lifting solutions')}</h1><p>${t('面向汽车维修与日常养护，提供适配不同车型和工位的举升设备。浏览产品系列，找到适合车间的配置。','Explore vehicle lifts for maintenance and repair. Find equipment to suit the vehicles, space and workflow in your workshop.')}</p><div class="actions">${link('products',t('查看产品','Explore products'),'outline')}${link('contact',pick(pages.contact),'outline')}</div></div><img class="hero-image" src="assets/sail.webp" alt="${t('透过窗框看向海面上的红帆','A red sail on the sea beyond an open window')}" fetchpriority="high"></div></section>
  <section class="section soft"><div class="wrap">${head(categoryTitle(),t('选择适合您工位的产品类型','Choose an equipment type for your service bay'))}<div class="grid cats">${categories.map(c=>`<a class="card cat" href="${url('products/'+c.id)}"><span class="symbol">${svg(c.icon)}</span><h3>${pick(c.name)}</h3><p>${catText(c)}</p><b class="more">${t('查看产品','View products')}</b></a>`).join('')}</div></div></section>
  <section class="section"><div class="wrap">${head(t('推荐产品','Featured products'),t('精选设备，覆盖常见维修场景','A selection for everyday vehicle maintenance'))}<div class="grid models">${models.slice(0,3).map(card).join('')}</div><div class="center">${link('products',t('查看所有产品','View all products'),'primary')}</div></div></section>
  <section class="section soft"><div class="wrap">${head(t('为什么选择我们','Why choose us'),t('从设备选型到工位应用','From equipment selection to workshop use'))}<div class="grid three">${values.map(([ico,zh,en,zt,et])=>`<article class="benefit"><span class="symbol">${svg(ico)}</span><h3>${t(zh,en)}</h3><p>${t(zt,et)}</p></article>`).join('')}</div></div></section>`;
}
function catalogue(c) {
  const items=c?models.filter(m=>m.category===c.id):models;
  return band(c?pick(c.name):pick(pages.products),c?catText(c):t('浏览全系列举升设备，按分类查找适合的型号。','Explore our lifting equipment and browse models by category.'))+
  `<div class="wrap catalogue section"><aside><h2>${categoryTitle()}</h2>${link('products',t('全部产品','All products'),!c?'chosen':'')}${categories.map(k=>link('products/'+k.id,pick(k.name),k===c?'chosen':'')).join('')}</aside><div class="grid listing">${items.map(card).join('')}</div></div>`;
}
function product(m) {
  const c=catBy(m.category);
  const related=[...models.filter(x=>x!==m && x.category===m.category),...models.filter(x=>x.category!==m.category)].slice(0,3);
  const specs=[[t('产品型号','Model'),m.id],[t('设备类别','Equipment type'),pick(c.name)],[t('额定载荷','Rated load'),m.load],[t('最大举升高度','Lifting height'),m.height]];
  return `<div class="wrap section">${crumb([link('products',pick(pages.products)),catLink(c),m.id])}<div class="detail-grid"><div class="product-photo">${image(m.image,t('本机设备占位图','Local equipment placeholder'))}</div><div><span class="tag">${pick(c.name)}</span><h1>${titleOf(m)}</h1><p>${catText(c)}</p><h2>${t('产品亮点','Highlights')}</h2><ul class="ticks"><li>${t('额定载荷','Rated load')} · ${m.load}</li><li>${t('最大举升高度','Lifting height')} · ${m.height}</li><li>${t('提供选型与工位布置资料','Selection and bay planning resources available')}</li></ul>${link('contact/'+m.id,t('立即咨询','Enquire about this model'),'primary')}</div></div>
  <div class="tech"><section><h2>${t('产品特性','Product features')}</h2><p>${catText(c)}</p><p>${t('选型时可将常用车型、场地净高与设备资料一并对照。','Compare vehicle dimensions and available clear height with the equipment sheet.')}</p>${link('downloads',t('查看配套资料','Browse resources'),'more')}</section><section><h2>${t('产品规格','Specifications')}</h2><table><tbody>${specs.map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></section></div>
  <h2>${t('相关产品','Related products')}</h2><div class="grid models">${related.map(card).join('')}</div></div>`;
}
