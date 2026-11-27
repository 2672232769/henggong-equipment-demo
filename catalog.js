// Text pairs are Simplified Chinese and English. Capacities and dimensions are demo data.
const categories = [
  ['mobile','移动抱胎举升机','Mobile column lifts','分体立柱随工位移动，适合车队保养与长轴距车辆。','Independent columns for fleet bays and long-wheelbase vehicles.','M4 17V5h4v12m-6 2h8m1-5h5V5h4v12m-6 2h8'],
  ['two-post','双柱式举升机','Two-post lifts','两侧支臂托举车身，为底盘检修留出操作空间。','Paired arms keep the underbody accessible during servicing.','M3 20V4h3v16m12 0V4h3v16M6 14l5 2m7-2-5 2M6 5h12'],
  ['four-post','四柱式举升机','Four-post lifts','车辆驶上双轨平台，适合定位与整车检查。','Drive-on runways for alignment and vehicle inspection.','M3 20V7m5 10V4m8 16V7m5 10V4M3 14l5-4h13l-5 4z'],
  ['low-scissor','小剪式举升机','Low-rise scissor lifts','低位剪式结构，为轮胎养护与快修工位节省空间。','Low-profile platforms for wheel service and quick repairs.','M2 9h20M4 18h16M6 11l10 6m2-6-10 6'],
  ['high-scissor','大剪式举升机','Full-rise scissor lifts','双平台同步升降，方便整车检测和工位布置。','Twin platforms for full-height access and inspection.','M2 4h20M3 21h18M5 6l13 12M18 6L5 18m0-7h13'],
  ['single','单柱式举升机','Single-post lifts','单侧支撑便于安置，适用于空间紧凑的检修区域。','A single column fits smaller workshop bays.','M6 21V3h4v18m-7 0h11m-4-8h10v3H10'],
  ['motorcycle','摩托车举升机','Motorcycle lifts','窄幅平台承托两轮车辆，便于日常维护。','Narrow platforms for two-wheeler maintenance.','M2 14h17l3 3M3 20h15M5 16l7 3m4-3-7 3'],
  ['battery','电池举升机','Battery lifts','移动托盘辅助电池拆装，对准新能源汽车底部。','Mobile tables position battery packs beneath electric vehicles.','M3 4h18v4H3zM6 10l11 7m1-7-11 7M4 18h16M6 21h1m10 0h1']
].map(([id,zh,en,description,detail,icon])=>({id,name:[zh,en],about:[description,detail],icon}));

const models = [
  ['HG-T80','two-post','无线同步双柱举升机','Wireless two-post lift','8,000 kg','2,000 mm','machine'],
  ['HG-T40','two-post','龙门式双柱举升机','Overhead two-post lift','4,000 kg','1,850 mm','classic'],
  ['HG-B15','battery','液压电池托举平台','Hydraulic battery table','1,500 kg','1,700 mm','compact'],
  ['HG-M75','mobile','移动式抱胎立柱','Mobile wheel-engaging column','7,500 kg','1,750 mm','classic'],
  ['HG-F50','four-post','四柱定位举升机','Four-post alignment lift','5,000 kg','1,800 mm','compact'],
  ['HG-S30','low-scissor','低位小剪平板举升机','Low-rise platform lift','3,000 kg','1,000 mm','machine'],
  ['HG-X45','high-scissor','大剪双平台举升机','Twin-platform scissor lift','4,500 kg','1,900 mm','classic'],
  ['HG-P25','single','单柱移动举升机','Mobile single-post lift','2,500 kg','1,850 mm','compact'],
  ['HG-R06','motorcycle','摩托车检修平台','Motorcycle service platform','600 kg','850 mm','machine'],
  ['HG-S35','low-scissor','中位小剪举升机','Mid-rise scissor lift','3,500 kg','1,200 mm','compact'],
  ['HG-B10','battery','紧凑型电池平台','Compact battery table','1,000 kg','1,400 mm','classic'],
  ['HG-F65','four-post','重载四柱举升机','Heavy-duty four-post lift','6,500 kg','1,850 mm','machine']
].map(([id,category,zh,en,load,height,image])=>({id,category,name:[zh,en],load,height,image}));

const posts = [
  {id:'catalog',date:'2026-11-20',image:'sail',tag:['产品动态','Product updates'],title:['秋季产品选型目录更新','Autumn equipment catalogue update'],summary:['新版目录按工位类型整理设备，可从产品分类直接查找对应型号。','The new catalogue groups models by the type of bay they serve.'],body:['这一版把额定载荷、举升高度和设备结构放在同一张参数表里，便于初步比较。双柱式与电池托举平台分别收录在独立分类中。','Load, lifting height and structure now appear in the same specification table. Two-post lifts and battery tables each have a dedicated category.']},
  {id:'workshop',date:'2026-11-08',image:'field',tag:['应用笔记','Workshop notes'],title:['如何为维修工位预留操作空间','Planning space around a service bay'],summary:['从车辆进出到工具摆放，记录规划工位前值得测量的几处尺寸。','A short checklist for vehicle access and tool placement.'],body:['记录车辆的轴距、车身外廓、门架净高与人员通道，再将这些条件交给设备供应方核对。资料下载区提供可打印的空白记录表。','Record wheelbase, vehicle dimensions, clear height and access paths before discussing the bay with your supplier. A printable worksheet is available in Downloads.']},
  {id:'library',date:'2026-10-26',image:'lake',tag:['产品动态','Product updates'],title:['设备资料中心开放浏览','Equipment library opens'],summary:['画册、维护记录和工位示意图现已集中收录。','Find the catalogue, service log and bay sketch in one place.'],body:['资料区按使用场景分成三组。可下载本地样例以体验查找文件、核对型号和保存资料的完整过程。','Three resource groups cover selection, service records and layout planning. Download the samples to explore the whole workflow.']}
];
