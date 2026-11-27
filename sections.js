const resources=[
  ['catalog','产品画册','Product catalogue','产品系列与选型速查','Model families and selection guide','举升设备选型目录','Equipment selection catalogue','catalog.csv','CSV'],
  ['service','安装与维护手册','Installation and maintenance','工位勘查与维护记录','Workshop surveys and service logs','工位勘查与维护记录表','Workshop survey and service log','workshop-log.html','HTML'],
  ['drawings','基础施工图纸','Foundation drawings','设备与操作空间示意','Equipment and access layouts','标准工位平面示意图','Illustrative bay plan','bay-layout.svg','SVG']
];
function downloads() {
  const item=resources.find(r=>r[0]===parts[1])||resources[0];
  return band(pick(pages.downloads),t('按资料类型查找所需文件','Browse equipment documents by type'))+
  `<div class="wrap section"><div class="grid three">${resources.map(r=>`<a class="resource ${r===item?'selected':''}" href="${url('downloads/'+r[0])}">${svg(icons.file)}<div><h3>${t(r[1],r[2])}</h3><p>${t(r[3],r[4])}</p></div></a>`).join('')}</div><section class="file-list"><h2>${t(item[1],item[2])}</h2><div class="file"><div><b>${t(item[5],item[6])}</b><p>${item[8]} · ${t('双语示例文件','Bilingual sample')}</p></div><a class="primary" download="${item[7]}" href="${location.protocol==='file:'?downloadableFiles[item[7]]:'files/'+item[7]}">${t('下载文件','Download file')}</a></div></section></div>`;
}
const facilities=[
  ['field','南区装配中心','South assembly centre','整机装配与出厂检查','Assembly and final inspection'],
  ['lake','东区服务中心','East service centre','设备资料与售后服务','Documentation and after-sales service'],
  ['peak','西区应用中心','West application centre','工位布局与选型展示','Layout planning and equipment selection']
];
function mapLinks() {
  return `<div class="map-links"><a href="https://www.google.com/maps/search/?api=1&query=Guangzhou" target="_blank" rel="noopener">Google Maps ↗</a><a href="https://yandex.com/maps/?text=Guangzhou" target="_blank" rel="noopener">Yandex Maps ↗</a></div>`;
}
function about() {
  const steps=[
    ['2008','成立设备工作室','Equipment studio founded','从维修工位的布局设计开始。','The studio begins with service-bay layouts.'],
    ['2014','建立装配中心','Assembly centre opens','将组装、调试与资料管理集中在同一场地。','Assembly, setup and documentation move under one roof.'],
    ['2022','扩展应用服务','Application services expand','为不同规模车间建立选型与维护档案。','Selection and service records expand to workshops of different sizes.']
  ];
  const abilities=[['结构设计','Design','依据工位净空梳理布置条件。','Layouts start with workshop clearances.'],['装配记录','Assembly','为每个设备系列保留检查记录。','Inspection records are kept by equipment family.'],['应用支持','Applications','根据日常车型比较配置。','Compare configurations for the vehicles you service.'],['资料管理','Documentation','按型号整理使用资料。','Organise documentation by model.']];
  const honors=[['stone','质量档案','Quality file'],['ice','技术档案','Technical file'],['lake','服务档案','Service file'],['field','装配记录','Assembly record'],['peak','工位档案','Workshop file'],['sail','交付记录','Delivery record']];
  return band(pick(pages.about),t('衡工设备的团队、基地与发展历程','Our team, facilities and history'))+
  `<div class="wrap section"><div class="stats">${[['3','制造基地','Sites'],['2008','起步年份','Established'],[categories.length,'产品系列','Product families'],[models.length,'展示型号','Models on display']].map(([n,z,e])=>`<div><b>${n}</b><p>${t(z,e)}</p></div>`).join('')}</div>
  <section id="history" class="block">${head(pick(aboutSections.history),t('从单个工位的设计，到完整的设备系列。','From the design of one bay to a full equipment portfolio.'))}<div class="timeline">${steps.map(([y,z,e,d,f])=>`<article><b>${y}</b><div><h3>${t(z,e)}</h3><p>${t(d,f)}</p></div></article>`).join('')}</div></section>
  <section class="block">${head(t('我们的生产基地','Our production sites'),t('装配、应用与服务分工协作','Assembly, application and service teams work together'))}<div class="grid three">${facilities.map(([img,z,e,d,f])=>`<article class="card">${image(img,'','cover')}<div class="pad"><h3>${t(z,e)}</h3><p>${t(d,f)}</p></div></article>`).join('')}</div></section>
  <section id="advantages" class="block">${head(pick(aboutSections.advantages),t('围绕设备全周期的四项工作','Four areas across the equipment lifecycle'))}<div class="grid cats">${abilities.map(([z,e,d,f])=>`<article class="panel"><h3>${t(z,e)}</h3><p>${t(d,f)}</p></article>`).join('')}</div></section>
  <section id="honors" class="block">${head(pick(aboutSections.honors),t('示例档案展柜，点击缩略图放大预览。','A sample archive. Select a thumbnail to enlarge it.'))}<div class="grid three">${honors.map(([img,z,e],i)=>`<button class="card gallery" ${i>=3?'hidden':''} data-image="${img}">${image(img)}<b>${t(z,e)}</b></button>`).join('')}</div><div class="pager"><button data-group="0" disabled>${t('上一页','Previous')}</button><output>1 / 2</output><button data-group="1">${t('下一页','Next')}</button></div></section>
  <section id="sites" class="block"><h2>${pick(aboutSections.sites)}</h2><p>${t('地图入口以广州作为演示区域。','Map links open Guangzhou as the example region.')}</p><div class="map-picker"><button data-map="google">Google Maps</button><button data-map="yandex">Yandex Maps</button></div><div id="online-map" aria-live="polite"></div></section></div>`;
}
function news() {
  const post=posts.find(p=>p.id===parts[1]);
  if(post) return `<article class="wrap article section">${crumb([link('news',pick(pages.news)),pick(post.tag)])}<p class="metadata">${post.date} · ${pick(post.tag)}</p><h1>${pick(post.title)}</h1><p class="intro">${pick(post.summary)}</p>${image(post.image,'','article-image')}<p>${pick(post.body)}</p><div class="story-links">${link(post.id==='catalog'?'products':'downloads',post.id==='catalog'?pick(pages.products):pick(pages.downloads),'more')}${link('news',t('返回新闻中心','Back to news'),'more')}</div></article>`;
  const filter=parts[1]||'all';
  const filters=[['all','全部','All'],['updates','产品动态','Product updates'],['notes','应用笔记','Workshop notes']];
  return band(pick(pages.news),t('产品更新与工位应用笔记','Product updates and workshop notes'))+`<div class="wrap stories section"><div class="filters">${filters.map(([id,z,e])=>link('news'+(id==='all'?'':'/'+id),t(z,e),filter===id?'chosen':'')).join('')}</div>${posts.filter(p=>filter==='all'||(filter==='notes')===(p.id==='workshop')).map(p=>`<article class="story"><a href="${url('news/'+p.id)}">${image(p.image,pick(p.title))}</a><div><p class="metadata">${p.date} · ${pick(p.tag)}</p><h2>${link('news/'+p.id,pick(p.title))}</h2><p>${pick(p.summary)}</p>${link('news/'+p.id,t('阅读全文','Read article'),'more')}</div></article>`).join('')}</div>`;
}
function contact() {
  const mdl=models.find(m=>m.id===parts[1]);
  return band(pick(pages.contact),t('产品选型、资料查询与工位沟通','Selection support, documentation and workshop enquiries'))+`<div class="wrap section">${mdl?`<p class="context">${t('当前咨询型号','Model of interest')} · ${link(productLink(mdl),titleOf(mdl))}</p>`:''}
  <h2>${t('联系方式','Contact details')}</h2><div class="grid three">${[['南区厂区','South site','020-XXXX-0101'],['东区厂区','East site','0553-XXX-0202'],['业务邮箱','Sales email','sales@example.invalid']].map(([z,e,v])=>`<article class="panel"><h3>${t(z,e)}</h3><p>${v}</p></article>`).join('')}</div>
  <div class="tech"><section><h2>${brand()}</h2><h3>${t('经营范围','Business scope')}</h3><p>${t('面向维修车间、经销商与设备管理团队，提供举升设备选型、产品资料整理和工位应用支持。','We support workshops, distributors and equipment teams with selection, documentation and bay planning.')}</p></section><section><h2>${t('地址信息','Location')}</h2><p>${t('示例区域 · 广州','Example region · Guangzhou')}</p><p>${t('营业时间 · 周一至周五 09:00–18:00','Hours · Monday to Friday, 09:00–18:00')}</p>${mapLinks()}</section></div><div class="grid three"><article class="panel"><h3>${t('认证资质','Qualifications')}</h3>${link('about/honors',t('浏览资质展柜','View the qualifications archive'),'more')}</article><article class="panel"><h3>${t('市场覆盖','Market coverage')}</h3><p>${t('维修车间与设备经销渠道。','Workshop and distributor channels.')}</p></article><article class="panel"><h3>${t('海外业务','Overseas enquiries')}</h3><p>${t('支持中英文资料查询。','Product information is available in Chinese and English.')}</p></article></div></div>`;
}
