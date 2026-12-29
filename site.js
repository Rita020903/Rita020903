'use strict';
const $ = id => document.getElementById(id);
let zh = new URL(location.href).searchParams.get('lang') === 'zh';
let model = 'B';
const t = (en,cn) => zh ? cn : en;
const say = pair => pair[Number(zh)];
const joined = (arr) => arr.join('<span class="space" aria-hidden="true">/</span>');
const github = 'https://github.com/Rita020903/';
const team = github + 'U-Use/tree/refactor/marketplace-product';
const base = 'https://rita020903.github.io/';
const portfolio = base+'Rita020903/';
const bio = ['I study data science at Xi’an Jiaotong-Liverpool University. I build tools that help teams check AI decisions, track deliveries and explain costs.', '我在西交利物浦大学学习数据科学。我设计并开发产品，帮助团队复核模型判断、追踪数据交付、解释成本变化。'];
const experience = [
  ['AI quality & cost analytics', 'AI 质检与成本分析', 'I ran multilingual evaluations, investigated model–reviewer disagreements and built a personalized research reader. I independently developed the cost dashboard from v0 to v2, including variance analysis and follow-up queries.', '参与多语种评测，逐条排查人机分歧，开发个性化研究助手。独立完成成本看板 v0 至 v2 的开发，涵盖预算监控、异常归因与连续追问。', [0,2,3]],
  ['Data delivery & tooling', '数据交付与工具开发', 'I built the frontend and backend for collection and annotation dashboards. I tracked delivery risks from scene to item, followed up on translation errors and built a daily paper digest for three kinds of readers.', '独立开发采集与标注两套看板的前后端，从场景追到单条记录，定位延期风险，跟进翻译问题。为采集、处理和需求三方搭建论文检索与每日推送助手。', [1,3]],
  ['Education workflows', '教育工作流', 'I used Coze to build a workflow for multiple textbook editions. I revisited the problem with fictional lessons, adding speaker review and audio generation in the public rebuild.', '用 Coze 搭建接收不同版本教材的工作流。在公开重建中用虚构课文新增角色核对、语音分流和音频生成。', [4]],
  ['Recruiting tools', '招聘工具', 'I supported job and résumé matching for recruiters. I turned the question of what counts as evidence into a reviewable recommendation workflow with fictional candidates.', '协助招聘团队匹配岗位与简历。公开版用虚构候选人展示如何核对原句、生成推荐理由并跟进证据不足的要求。', [5]]
];
const icons = {
  up:'M5 15L15 5M5 5H15V15', down:'M10 3V17M4 11L10 17L16 11',
  next:'M3 10H17M11 4L17 10L11 16',back:'M17 10H3M9 4L3 10L9 16',
  top:'M10 17V3M4 9L10 3L16 9'
};
const icon = (id='up') => `<svg class="icon" aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="${icons[id]}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const demo = (p,tour=false) => base+p.repo+'/'+ (tour?t('?lang=en&tour=1','?lang=zh&tour=1'):t('?lang=en','?lang=zh'));
const source = p => github+p.repo+t('','/blob/main/README.zh-CN.md');
const arrow = (text,href,cls='') => `<a class="${cls}" href="${href}">${text} ${icon()}</a>`;
const tourLink = p => arrow(t('60s tour','一分钟导览'),demo(p,true),'blue tour');
const note = () => t('I rebuilt these six products independently with simulated data or public sources. All figures here come from the demos.', '我用模拟数据或公开资料独立重建了六个产品。这里的数字均来自演示。');

function layout() {
  $('head').innerHTML = `<div class="wrap nav">
    <a class="brand" href="#home"><img src="mark.svg" alt="" width="32" height="32">Rita Guo</a>
    <nav aria-label="${t('Main navigation','主导航')}">
      <a href="#work">${t('Work','作品')}</a><a href="#experience">${t('Experience','经历')}</a>
      <a href="#resume">${t('Résumé','简历')}</a>
    </nav>
    <div class="lang" role="group" aria-label="Language / 语言"><button type="button" data-l="en" aria-pressed="${!zh}">EN</button><button type="button" data-l="zh" aria-pressed="${zh}">中文</button></div></div>`;
  $('foot').innerHTML = `<div class="wrap bar"><span>Rita Guo · ${t('AI & Data Products','AI 与数据产品')}</span>${arrow(t('Portfolio README','作品集 README'),github+'Rita020903'+t('#readme','/blob/main/README.zh-CN.md'))}<a href="#home" aria-label="${t('Home','首页')}">${t('Home','首页')} ${icon('top')}</a></div>`;
}
function hero() {
  return `<section class="hero"><div class="wrap inner">
    <div class="intro"><div class="kicker">${t('AI & Data Products','AI 产品与数据产品')}</div>
    <h1>Rita Guo<span>.</span></h1><p>${say(bio)}</p>
    <div class="buttons"><a href="#work" class="primary">${t('Explore work','浏览作品')} ${icon('down')}</a><a href="#resume" class="secondary">${t('View résumé','查看简历')} ${icon('next')}</a></div>
    </div>
    <figure class="demo"><div id="sculpture" aria-live="polite">${drawing(model)}</div>
    <figcaption><a href="#ai-qa-lab">AI QA Lab ${icon('next')}</a><span>${t('Sample data','模拟数据')}</span>
      <div class="seg">${['A','B'].map(m=>`<button type="button" aria-pressed="${m===model}" data-model="${m}">${t('Model','模型')} ${m}</button>`).join('')}</div></figcaption>
    </figure>
  </div></section>`;
}
function projects() {
  return `<section id="work" class="wrap block"><div class="sectionTitle">
    <h2>${t('Selected work','精选作品')}</h2><span>${t('06 projects  /  English & Chinese','06 个项目  /  中英双语')}</span></div>
    <div class="gallery">${work.map((p,i)=>`<article class="card">
      <a class="cover" href="#${p.id}">${preview(i)}<h3>${p.title} ${icon('next')}</h3></a>
      <p>${say(p.question)}</p><div class="cardlinks"><a href="#${p.id}">${t('Case study','案例详解')}</a>${tourLink(p)}</div></article>`).join('')}</div>
    <p class="note">${note()}</p></section>`;
}
function historyList() {
  return `<div class="expList">${experience.map(row=>`<article><h3>${say(row)}</h3><div><p>${t(row[2],row[3])}</p><div class="cases">${joined(row[4].map(i=>`<a href="#${work[i].id}">${work[i].title} ${icon('next')}</a>`))}</div></div></article>`).join('')}</div>`;
}
function resumePage() {
  return `<div class="wrap narrow">
    <div class="bar tools"><a href="#home">${icon('back')}${t('Portfolio','作品集')}</a><button type="button" class="primary" id="print">${t('Print / Save PDF','打印 / 另存为 PDF')}</button></div>
    <article class="cv">
      <div class="kicker">${t('AI & Data Products','AI 与数据产品')}</div>
      <h1>Rita Guo</h1>
      <p class="education">${t('Data Science · Xi’an Jiaotong-Liverpool University','西交利物浦大学 · 数据科学')}</p>
      <a class="blue" href="${portfolio}${t('','?lang=zh')}">${portfolio}${t('','?lang=zh')}</a>
      <h2>${t('Selected experience','实践经历')}</h2>${historyList()}
      <h2>${t('Independent projects','独立作品')}</h2><p>${note()}</p><div class="cvlinks">${work.map(p=>arrow(p.title,demo(p))).join('')}</div>
      <h2>${t('Team project','团队项目')}</h2>${teamRow()}
      <h2>${t('Methods & tools','方法与工具')}</h2><p>${t('Evaluation design, data reconciliation, workflow prototyping and full-stack development','评测设计、数据核对、工作流原型与全栈开发')} · Python, SQLite, JavaScript, Coze</p>
    </article></div>`;
}
function teamRow() {
  return `<p>${arrow('U Use',team,'blue')} · ${t('A team-built campus marketplace for sales, rentals and swaps. The link opens the refactored version.', '团队合作开发的校园交易平台，支持买卖、租赁和交换。链接指向重构分支。')}</p>`;
}
function experiencePage() {
  return `<section class="wrap block" id="experience">
    <div class="sectionTitle"><h2>${t('Experience','实践经历')}</h2><a class="blue" href="#resume">${t('View résumé','查看简历')} ${icon('next')}</a></div>
    ${historyList()}<div class="team"><h3>${t('Team project','团队项目')}</h3>${teamRow()}</div></section>`;
}
function casePage(p) {
  const i=work.indexOf(p), next=work[(i+1)%work.length];
  return `<article class="wrap narrow story"><div class="bar tools"><a href="#work">${icon('back')} ${t('All projects','全部作品')}</a><span>0${i+1} / 06</span></div>
    <div class="kicker">${say(p.field)}</div><h1>${p.title}</h1><p class="lead">${say(p.question)}</p>
    <div class="buttons">${arrow(t('60-second tour','一分钟导览'),demo(p,true),'primary')}${arrow(t('Live demo','在线体验'),demo(p),'secondary')}${arrow(t('Source code','源码与说明'),source(p),'plain')}</div>
    <section class="chapter"><h2>${t('My contribution','我负责的工作')}</h2><p>${say(p.role)}</p></section>
    <section class="chapter"><h2>${t('Product decision','产品取舍')}</h2><p>${say(p.decision)}</p></section>
    <section class="chapter"><h2>${t('How it evolved','迭代过程')}</h2><ol>${p.steps.map(s=>`<li><h3>${say(s)}</h3><p>${t(s[2],s[3])}</p></li>`).join('')}</ol></section>
    <section class="proof">${preview(i)}<div><h2>${t('Test it with sample data','用模拟数据验证')}</h2><p>${say(p.proof)}</p>
      <div class="cases">${arrow(t('Try it','去体验'),demo(p,true),'blue')}${arrow(t('View tests','查看测试'),github+p.repo+'/blob/main/tests/'+p.test+'.py','blue')}</div></div></section>
    <div class="bar next"><a href="#work">${icon('back')} ${t('All projects','全部作品')}</a><a class="blue" href="#${next.id}">${next.title} ${icon('next')}</a></div>
  </article>`;
}
function render(preserve=false) {
  document.documentElement.lang=t('en','zh-CN');
  let page=location.hash.slice(1);
  const project=work.find(p=>p.id===page);
  document.title=(project?project.title+' · ':page==='resume'?t('Résumé · ','简历 · '):'')+'Rita Guo · '+t('AI & Data Products','AI 与数据产品');
  layout();
  const current=$('main');
  current.innerHTML=project?casePage(project):page==='resume'?resumePage():hero()+projects()+experiencePage();
  if (!preserve) {
    current.focus({preventScroll:true});
    if (['work','experience'].includes(page)) $(page).scrollIntoView();
    else window.scrollTo(0,0);
  }
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button');
  if (!el) {
    const link=e.target.closest('a');
    if (link && link.hash && link.href===location.href && link.hash==='#home') window.scrollTo(0,0);
    return;
  }
  if (el.id==='print') return window.print();
  if (el.dataset.l) {
    zh=el.dataset.l==='zh';
    const link=new URL(location.href);
    link.searchParams.set('lang',el.dataset.l);
    history.replaceState(null,'',link);
    render(true);
    document.querySelector('.lang [aria-pressed="true"]').focus({preventScroll:true});
  }
  if (el.dataset.model) {
    model=el.dataset.model;
    $('sculpture').innerHTML=drawing(model);
    document.querySelectorAll('[data-model]').forEach(b=>b.setAttribute('aria-pressed',b===el));
  }
});
window.addEventListener('hashchange',()=>render());
render();
