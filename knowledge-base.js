/* ============================================================
 * knowledge-base.js — the ONLY file you need to replace.
 * Drop your own brand / specs / cases / topics in the same shape
 * and the bot becomes yours. No API key, no backend, no rebuild.
 * ============================================================ */
(function (root, factory) {
  var kb = factory();
  if (typeof module === 'object' && module.exports) module.exports = kb;
  else root.QA_KB = kb;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SITE = 'https://roctech2000.github.io/roctech-cases/';
  var RAW = 'https://raw.githubusercontent.com/roctech2000/roctech-cases/main/';

  return {
    meta: {
      brand: 'ROCTECH',
      subBrand: 'ROCLAS',
      tagline: 'CNC routers, fibre lasers and real customer cases',
      company: 'Roctech Machinery Co., Ltd (Jinan Ruotai CNC Technology Co., Ltd)',
      website: 'https://www.roc-tech.com/',
      website2: 'https://www.roclas-laser.com/',
      kbUrl: SITE,
      sourceRepo: 'https://github.com/roctech2000/roctech-cases',
      language: 'en + zh'
    },

    /* ---- Machine configuration / technical highlights ---- */
    specs: [
      {
        key: 'spindle',
        label: 'Spindle',
        labelZh: '主轴',
        value: 'Italian HSD 9.0kW ATC spindle',
        detail: 'Automatic tool changer, 9.0 kW, made in Italy.',
        source: SITE + 'README.md'
      },
      {
        key: 'control',
        label: 'Control system',
        labelZh: '控制系统',
        value: 'Taiwan Syntec / Italian Osai controller',
        detail: 'Two controller options depending on configuration.',
        source: SITE + 'README.md'
      },
      {
        key: 'servo',
        label: 'Servo motor',
        labelZh: '伺服电机',
        value: 'Japanese Yaskawa 850W servo motor',
        detail: '850 W servo drive on the axes.',
        source: SITE + 'README.md'
      },
      {
        key: 'models',
        label: 'Models',
        labelZh: '机型',
        value: 'RCA1325, RCF1325 5-Axis (industrial CNC routers and nesting centres)',
        detail: '5-axis model available for mould / foam / stone work.',
        source: SITE + 'README.md'
      },
      {
        key: 'applications',
        label: 'Applications',
        labelZh: '应用',
        value: 'High-precision cabinet nesting, aluminium milling, EPS foam mould processing',
        detail: 'Typical production jobs these machines are configured for.',
        source: SITE + 'README.md'
      }
    ],

    /* ---- Company facts ---- */
    company: {
      intro: 'ROCTECH (Roctech Machinery Co., Ltd) makes CNC routers and fibre lasers in Jinan, China. Lasers sell under the ROCLAS brand. Same manufacturer, two product-line brands.',
      facts: [
        { label: 'Experience', labelZh: '经验', value: '15 years in CNC routers, exports to 100+ countries' },
        { label: 'Brands', labelZh: '品牌', value: 'ROCTECH = routers / machining centres; ROCLAS = fibre laser cutters' },
        { label: 'Base', labelZh: '基地', value: 'Jinan, Shandong (HQ + Qihe factory), Hong Kong office' },
        { label: 'Patents', labelZh: '专利', value: '50+ held, about 10 new each year' },
        { label: 'Accuracy', labelZh: '精度', value: '0.01 mm positioning / 0.005 mm repeat on mid-range routers; 5-axis verified at 0.01 mm under live 18,000 rpm load' },
        { label: 'Certifications', labelZh: '认证', value: 'ISO 9001 (2018), CE (2014), FDA for lasers, UL, PDL, RoHS' },
        { label: 'Support', labelZh: '服务', value: '1 year free spare parts, free first-year training, 2-year warranty on core parts, EU/US spare-parts stock' }
      ],
      contact: {
        phone: '+86 531-86085880',
        email: 'info@roc-tech.com · support@roc-tech.com',
        whatsapp: '+86 13705409964',
        website: 'https://www.roc-tech.com/',
        website2: 'https://www.roclas-laser.com/'
      },
      source: SITE + 'company-profile.md'
    },

    /* ---- Customer cases (from index.json) ---- */
    cases: [
      { slug:'usa-reno', title:'A 2017 ROCTECH RC1530S-ATC Still Running at a Nevada Makerspace', country:'United States', code:'US', flag:'🇺🇸', region:'North America', category:'woodworking', industry:'Makerspace / shared woodworking', customer:'The Generator Community Maker Space, Reno, Nevada', product:'RC1530S-ATC wood CNC router with ATC', year:2017, tags:['Woodworking','Makerspace','Shared equipment'], outcome:'Shared public machine with many operators, still accurate after 9 years', url:SITE+'cases/usa-reno.md' },
      { slug:'romania', title:'Ten Years On: A Romanian Workshop Still Cutting with ROCTECH', country:'Romania', code:'RO', flag:'🇷🇴', region:'Europe', category:'woodworking', industry:'Woodworking workshop', customer:'Woodworking workshop, Romania', product:'ROCTECH woodworking machines', year:2016, tags:['Woodworking','Durability proof'], outcome:'10 years later, still in daily production', url:SITE+'cases/romania.md' },
      { slug:'chile', title:"A Trusted Partner in Chile: Guillermo's HDPE Processing Line", country:'Chile', code:'CL', flag:'🇨🇱', region:'South America', category:'plastics', industry:'HDPE / plastics processing', customer:'Guillermo, production shop, Chile', product:'HDPE processing line', year:null, tags:['HDPE','Repeat buyer'], outcome:'Runs clean and steady; customer coming back for more', url:SITE+'cases/chile.md' },
      { slug:'ireland', title:'From FANUC Routers to ROCLAS Lasers: A Long-Time Customer in Ireland', country:'Ireland', code:'IE', flag:'🇮🇪', region:'Europe', category:'woodworking-to-laser', industry:'Woodworking then laser', customer:'Long-standing woodworking customer, Ireland', product:'3000W ROCLAS laser', year:null, tags:['Woodworking','Laser','Repeat buyer'], outcome:'Cross-category repeat buyer added a laser to the workshop', url:SITE+'cases/ireland.md' },
      { slug:'algeria', title:'RCL2040-EX-3K Laser Cutter: An Algerian Fabricator Moves Up to a 2 x 4 m Exchange Table', country:'Algeria', code:'DZ', flag:'🇩🇿', region:'Africa', category:'metal-laser', industry:'Metal fabrication', customer:'Metal fabrication shop, Algeria', product:'RCL2040-EX-3K enclosed fibre laser, shuttle table (3000W, 2x4 m)', year:null, tags:['Laser 3000W','Exchange table','Enclosed'], outcome:'Replaced old laser; loads material while it cuts', url:SITE+'cases/algeria.md' },
      { slug:'uk', title:'3015 Sheet-and-Tube Fibre Laser for a UK Metal Processing Plant', country:'United Kingdom', code:'GB', flag:'🇬🇧', region:'Europe', category:'metal-laser', industry:'Metal processing plant', customer:'Metal processing plant, UK', product:'3015 integrated sheet-and-tube fibre laser (3000W)', year:null, tags:['Laser 3000W','Sheet-and-tube'], outcome:'One machine did the job of two', url:SITE+'cases/uk.md' },
      { slug:'russia', title:"One Machine for Sheet and Tube: A Russian Craft-Metal Workshop's 3015 Laser", country:'Russia', code:'RU', flag:'🇷🇺', region:'Europe / Asia', category:'metal-laser', industry:'Craft metal / decorative', customer:'Metal crafts manufacturer, Russia', product:'3015 integrated sheet-and-tube fibre laser (3000W)', year:null, tags:['Laser 3000W','Sheet-and-tube','Low temperature'], outcome:'Half the floor space; runs down to -10 C', url:SITE+'cases/russia.md' },
      { slug:'malaysia', title:'RCL3015-3000W: How a Malaysian Elevator Fabricator Left Plasma Behind', country:'Malaysia', code:'MY', flag:'🇲🇾', region:'Asia', category:'metal-laser', industry:'Elevator sheet-metal', customer:'Tony, elevator sheet-metal factory, Malaysia', product:'RCL3015-3000W fibre laser', year:null, tags:['Laser 3000W','Replaced plasma','Higher output'], outcome:'Dropped plasma; ~80% less polishing, 80+ sets/day', url:SITE+'cases/malaysia.md' },
      { slug:'mexico', title:'6000W Fibre Laser for a Mexican Metal Fabrication Shop', country:'Mexico', code:'MX', flag:'🇲🇽', region:'North America', category:'metal-laser', industry:'Metal fabrication', customer:'Metal fabrication shop, Mexico', product:'6000W fibre laser, 1500 x 3000 mm', year:null, tags:['Laser 6000W','Medium/thick plate'], outcome:'Faster on thick plate, no extra labour', url:SITE+'cases/mexico.md' },
      { slug:'uruguay', title:'RC3015L 3000W: A Compact Fibre Laser for a Uruguayan Sheet-Metal Shop', country:'Uruguay', code:'UY', flag:'🇺🇾', region:'South America', category:'metal-laser', industry:'Small sheet-metal shop', customer:'Small sheet-metal shop, Uruguay', product:'RC3015L 3000W open fibre laser, 3000 x 1500 mm', year:null, tags:['Laser 3000W','Open type','One-person loading'], outcome:'Open type, low cost, one-person loading', url:SITE+'cases/uruguay.md' },
      { slug:'spain', title:'RC3015T-3000W: Sheet and Tube in One Machine for a Spanish Fabricator', country:'Spain', code:'ES', flag:'🇪🇸', region:'Europe', category:'metal-laser', industry:'Steel-structure fabrication', customer:'Metal and steel-structure fabricator, Spain', product:'RC3015T-3000W combined sheet-and-tube fibre laser', year:null, tags:['Laser 3000W','Sheet-and-tube','CE'], outcome:'Replaced two machines; ~70% less polishing', url:SITE+'cases/spain.md' },
      { slug:'italy', title:'RCL3015-3000W with Cover and Push-Pull Table: An Italian Sheet-Metal Shop', country:'Italy', code:'IT', flag:'🇮🇹', region:'Europe', category:'metal-laser', industry:'Sheet-metal, industrial / architectural', customer:'Sheet-metal fabrication shop, Italy', product:'RCL3015-3000W with full enclosure and push-pull table', year:null, tags:['Laser 3000W','Full enclosure','FDA / CE'], outcome:'Fixed speed, scrap, and EU compliance issues', url:SITE+'cases/italy.md' }
    ],

    /* ---- Topic docs ---- */
    topics: [
      { title:'Product & Solution Map', summary:'13 product lines mapped to real models', url:SITE+'product-solutions.md' },
      { title:'Application Industries', summary:'8 industries, each tied to a real case', url:SITE+'application-industries.md' },
      { title:'Selling Points & FAQ', summary:'Quantified proof: accuracy, savings, uptime', url:SITE+'faq-selling-points.md' },
      { title:'Technical Notes', summary:'Vacuum tables, 5-axis rigidity, tube lasers', url:SITE+'technical-notes.md' },
      { title:'SEO & Ad Keywords', summary:'Keyword templates for ads and landing pages', url:SITE+'seo-keywords.md' },
      { title:'Sources & Gaps', summary:'Where the data came from, what is missing', url:SITE+'data-sources-scope.md' }
    ],

    /* ---- Synonym dictionary: surface form -> canonical field value ----
     * Add Chinese / misspellings / shorthand here. Keys are matched
     * as substrings of the lowercased query, longest first. */
    synonyms: {
      country: {
        'united states':'United States', 'usa':'United States', 'us':'United States', 'america':'United States', 'nevada':'United States', 'reno':'United States', '美国':'United States',
        'romania':'Romania', '罗马尼亚':'Romania',
        'chile':'Chile', '智利':'Chile',
        'ireland':'Ireland', '爱尔兰':'Ireland',
        'algeria':'Algeria', '阿尔及利亚':'Algeria',
        'united kingdom':'United Kingdom', 'uk':'United Kingdom', 'britain':'United Kingdom', '英国':'United Kingdom',
        'russia':'Russia', '俄罗斯':'Russia',
        'malaysia':'Malaysia', '马来西亚':'Malaysia',
        'mexico':'Mexico', '墨西哥':'Mexico',
        'uruguay':'Uruguay', '乌拉圭':'Uruguay',
        'spain':'Spain', '西班牙':'Spain',
        'italy':'Italy', 'italian':'Italy', '意大利':'Italy'
      },
      region: {
        'europe':'Europe', '欧洲':'Europe', 'asia':'Asia', '亚洲':'Asia',
        'north america':'North America', '北美':'North America',
        'south america':'South America', '南美':'South America',
        'africa':'Africa', '非洲':'Africa'
      },
      category: {
        'woodworking':'woodworking', 'wood work':'woodworking', 'router':'woodworking', 'cnc':'woodworking', '木工':'woodworking', '木工机械':'woodworking',
        'laser':'metal-laser', 'lasers':'metal-laser', 'fibre laser':'metal-laser', 'fiber laser':'metal-laser', 'metal':'metal-laser', '激光':'metal-laser', '激光切割':'metal-laser', '金属':'metal-laser',
        'sheet and tube':'metal-laser', 'sheet-and-tube':'metal-laser', 'tube':'metal-laser', '板管':'metal-laser',
        'plastic':'plastics', 'plastics':'plastics', 'hdpe':'plastics', '塑料':'plastics',
        'foam':'woodworking', 'mould':'woodworking', 'mold':'woodworking', '泡沫':'woodworking', '模具':'woodworking'
      },
      industry: {
        'cabinet':'cabinet', 'nesting':'cabinet', '橱柜':'cabinet', '板式':'cabinet',
        'elevator':'elevator', '电梯':'elevator',
        'makerspace':'makerspace', 'maker space':'makerspace', '创客':'makerspace',
        'steel':'steel', 'steel structure':'steel', '钢结构':'steel',
        'sheet metal':'sheet-metal', '钣金':'sheet-metal',
        'craft':'craft', 'decorative':'craft', '工艺':'craft',
        'furniture':'furniture', '家具':'furniture'
      },
      spec: {
        'spindle':'spindle', '主轴':'spindle', 'hsd':'spindle', 'atc':'spindle', 'rpm':'spindle',
        'controller':'control', 'control system':'control', '控制系统':'control', 'syntec':'control', 'osai':'control', '新代':'control',
        'servo':'servo', '伺服':'servo', 'motor':'servo', 'yaskawa':'servo', '安川':'servo',
        'model':'models', 'models':'models', '机型':'models', 'rca1325':'models', 'rcf1325':'models', '5-axis':'models', '5 axis':'models', '五轴':'models',
        'application':'applications', 'applications':'applications', '应用':'applications', 'aluminium':'applications', 'aluminum':'applications', '铝':'applications', 'eps':'applications', 'foam mould':'applications'
      },
      company: {
        'company':'intro', 'who':'intro', 'about':'intro', 'manufacturer':'intro', 'factory':'intro', '公司':'intro', '谁':'intro', '厂家':'intro', '品牌':'intro', 'brand':'intro',
        'certification':'certifications', 'certifications':'certifications', 'certificate':'certifications', 'iso':'certifications', 'ce':'certifications', 'fda':'certifications', 'ul':'certifications', 'rohs':'certifications', '认证':'certifications', '资质':'certifications',
        'contact':'contact', 'phone':'contact', 'email':'contact', 'whatsapp':'contact', 'website':'contact', '联系':'contact', '电话':'contact', '邮箱':'contact', '联系方式':'contact',
        'patent':'patents', 'patents':'patents', '专利':'patents',
        'accuracy':'accuracy', 'precision':'accuracy', '精度':'accuracy',
        'support':'support', 'warranty':'support', 'spare parts':'support', '售后':'support', '保修':'support', '质保':'support',
        'years':'experience', 'how long':'experience', 'experience':'experience', '年':'experience', '历史':'experience'
      }
    },

    /* ---- Suggested starter questions (shown as chips) ---- */
    starters: [
      'Which spindle and controller do your machines use?',
      'Show me cases in Europe',
      'Any case about sheet-and-tube lasers?',
      'Which machine can mill aluminium?',
      'How long have you been in business?',
      '你们的机器用什么主轴和伺服？',
      '有没有电梯行业的案例？'
    ],

    /* ---- Fallback text ---- */
    fallback: 'I did not catch a specific question. I can answer machine specs, company facts, and search the 12 customer cases by country, industry or machine type.'
  };
});
