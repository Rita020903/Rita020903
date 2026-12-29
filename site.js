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
const experience = [
  ['AI quality & cost analytics', 'AI 质检与成本分析', 'I checked delivery volumes for about 117,000 cases across 11 languages and investigated disagreements. The team’s share of cases requiring human processing fell by about 20 percentage points. I also built a personalized research reader and independently developed v0–v2 of a cost dashboard covering 20 projects.', '我核对了 11 个语种约 11.7 万个案例的交付量，逐条排查人机分歧。团队人工处理占比按同一口径下降约 20 个百分点。我还开发了个性化研究助手，独立完成覆盖 20 个项目的成本看板 v0 至 v2。', [0,2,3]],
  ['Data delivery & tooling', '数据交付与工具开发', 'I built collection and annotation dashboards for a delivery program involving two suppliers and about 300 annotators. I tracked delivery risks from scene to item, followed up on translation errors and built a daily paper digest for three kinds of readers.', '独立开发采集与标注两套看板的前后端，从场景追到单条记录，定位延期风险，跟进翻译问题。为采集、处理和需求三方搭建论文检索与每日推送助手。', [1,3]],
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
const note = () => t('The first three projects include anonymized internship results. I rebuilt all six demos with fictional data or public material.', '前三个项目列出匿名化的实习成果。六个交互演示均使用模拟数据或公开资料独立重建。');

function layout() {
  $('head').innerHTML = `<div class="wrap nav">
    <a class="brand" href="#home"><img src="mark.svg" alt="" width="32" height="32">Rita Guo</a>
    <nav aria-label="${t('Main navigation','主导航')}">
      <a href="#work">${t('Work','作品')}</a><a href="#experience">${t('Experience','经历')}</a>
      <a href="#resume">${t('Résumé','简历')}</a>
    </nav>
    <div class="lang" role="group" aria-label="Language / 语言"><button type="button" data-l="en" aria-pressed="${!zh}">EN</button><button type="button" data-l="zh" aria-pressed="${zh}">中文</button></div></div>`;
  $('foot').innerHTML = `<div class="wrap bar"><span>Rita Guo · ${t('Data Science, Xi’an Jiaotong-Liverpool University','西交利物浦大学 · 数据科学')}</span>${arrow(t('Portfolio README','作品集 README'),github+'Rita020903'+t('#readme','/blob/main/README.zh-CN.md'))}<a href="#home" aria-label="${t('Home','首页')}">${t('Home','首页')} ${icon('top')}</a></div>`;
}
// Work figures are anonymized. The interactive trials use separate, fictional workspaces.
const impactData = [
  {
    metrics:[
      ['≈20 pp','约 20 个百分点','drop in the share routed to human processing','人工处理占比降幅'],
      ['11','11','languages in the volume check','个语种'],
      ['≈117k','约 11.7 万','cases in scope','个案例核对交付量']
    ],
    headline:['≈20 pp','约 20 个百分点'],
    caption:['drop in the team’s manual processing rate','人工处理占比降幅'],
    impact:[
      'Across comparable periods, the share of cases the team routed to people fell by about 20 percentage points. I checked delivery volumes across languages and traced reviewer disagreements to the exact revision. When a reason filter returned every rejected image, I checked the correction against both the review list and its export. This kept reviewers focused on the selected issue. We tracked quality separately by reviewing a sample of released work.',
      '按同一口径比较，团队需要人工处理的案例占比下降了约 20 个百分点。我负责多语种核量和人机分歧追溯。一次复核中，点选某类原因却展开了所有未通过图片。修正后，我核对了明细和导出，确认复核人只会看到该原因对应的样本。放行后的抽检质量单独评估。'
    ]
  },
  {
    metrics:[
      ['2','2','dashboards I developed end to end','套看板独立全栈开发'],
      ['2','2','suppliers','家供应商'],
      ['≈300','约 300','annotators across both suppliers','名供应商标注人员']
    ],
    headline:['2 dashboards','2 套看板'],
    caption:['collection and annotation','采集与标注，独立全栈开发'],
    impact:[
      'I built the tools that showed where a scene had stalled. An empty annotation queue could mean that collection had stopped feeding it. The team could compare the two stages, open the affected item and check whether a translation had actually been reviewed. Scene totals gave suppliers a common basis for reconciliation. The suppliers managed their own annotators.',
      '两家供应商合计约 300 人参与标注，我负责交付工具和链路跟踪。标注队列空了，也可能是采集数据还没流转过来。团队可以对照两个节点的速率，打开具体记录，确认问题译文有没有复验。按场景同步的完成量也为供应商对账提供了依据。'
    ]
  },
  {
    metrics:[
      ['20','20','projects covered by the dashboard','个项目纳入看板'],
      ['35','35','independent totals reconciled','组独立汇总数完成核对']
    ],
    headline:['20 projects','20 个项目'],
    caption:['budget and variance tracking','预算跟踪与异常核查'],
    impact:[
      'A missing invoice can look like a saving if a report treats the amount as zero. I separated forecast-only entries from comparable costs. In a later snapshot check, I reconciled 35 independent totals after splitting costs and headcount across teams. Monthly spend and headcount both matched their source totals, so reviewers could investigate variances without a hidden allocation gap.',
      '只有预测、账单未到的项目如果记成零成本，看起来就像节省了预算。我把这类项目从可比费用里单列。后续一次快照核对中，我用 35 组独立汇总数复查跨团队分摊结果，逐月核对的金额和人数都与来源合计一致，方便复核人继续排查真实偏差。'
    ]
  }
];
let activeStudy=0,modelView=null;
const stageByProject=work.map(()=>0);
let pausedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Each interaction follows the evidence in the corresponding public demo.
const exercises=[
  {ref:'ES · MODEL B',alt:['A globe with six language channels. The Spanish channel shows how many requests returned.','六语种地球仪，西语标签显示模型返回结果的数量。'],steps:[
    ['In this six-language sample, Model B agrees on 26 of 29 signs. All 8 Spanish requests timed out.','模拟评测覆盖 6 个语种。模型 B 的人机一致率达 89.7%，但 8 张西语图稿全部超时。','Retry Spanish','补跑西语'],
    ['All 8 came back. Only 6 have human reviews, bringing comparable signs from 29 to 35.','8 张都返回了结果，其中 6 张有人审。可比图稿从 29 张增至 35 张。']
  ]},
  {ref:'DF-0001',alt:['An illustrated robotic gripper and a paper star in the left compartment of a tray.','具身智能场景示意，机械夹爪下方的纸星在托盘左格。'],steps:[
    ['The caption says “right”. The star is on the left. Two of three lines pass.','纸星放在左格，字幕却写成 right。初审 3 行通过 2 行。','Fix caption','修订字幕'],
    ['The score now reads 2/2. The edited line is still waiting for review.','改成 left 后显示 2/2。刚改的那一行还在等复验。','Recheck line','复验该行'],
    ['All three lines pass. The client still needs to accept the video.','复验后 3 行全部通过。整条视频还需要客户验收。','Client accepts','客户验收'],
    ['One video is now eligible for reconciliation. Line edits alone never trigger payment.','客户已验收，可对账量增加 1 条。单独修改字幕不会触发结算。']
  ]},
  {ref:'OCT / P01',alt:['A calculator and a six-language October cost ledger in USD.','计算器和六个语种的 10 月项目成本差异账单，单位为美元。'],steps:[
    ['Seabreeze ran $15,000 over forecast. Why was October only $8,300 over?','海风字幕超预测 15,000 美元，全月为什么只超了 8,300 美元？','Show offset','查看抵消项'],
    ['The other 7 projects together came in $6,700 under forecast. That brings the net overrun to $8,300.','其余 7 个项目合计低于预测 6,700 美元。抵消后，全月净超 8,300 美元。']
  ]},
  {ref:'CheckList',alt:['A journal article with an annotated extract from Table 4.','研究期刊旁的批注摘录了表 4 的两个数字。'],steps:[
    ['A paper reports 13.5 versus 5.8. Are those bugs found or tests written?','论文报告了 13.5 和 5.8。是发现的缺陷数，还是编写的测试项数？','Check Table 4','查表 4'],
    ['With assistance, participants wrote 13.5 tests on average. Without it, they wrote 5.8.','有辅助的一组平均编写了 13.5 项测试，无辅助的一组是 5.8 项。']
  ]},
  {ref:'At the library',alt:['A language cassette. Changing sides switches the textbook edition and speakers.','听力磁带，换面切换教材版本和对话角色。'],steps:[
    ['In Harbor 7, Mia and Leo meet at 4:30. What happens under the same title in Meadow 7?','Harbor 7 里，Mia 和 Leo 约在四点半见面。换一本教材，同名课文会讲什么？','Switch edition','切换教材'],
    ['In Meadow 7, Jo borrows a bird guide from Pat. The edition determines the script and speakers.','Meadow 7 里，Jo 向 Pat 借了鸟类图鉴。版本决定了文稿和配音角色。','Back to Harbor','切回 Harbor']
  ]},
  {ref:'J01',alt:['A robot vacuum and three fictional candidates for a business operations job.','家用扫地机旁是三份职能岗的虚构候选人档案。'],steps:[
    ['Which résumé explicitly shows independent ownership of a weekly SQL report?','哪一份简历明确写出了独立维护 SQL 周报的经历？','Compare wording','对照措辞'],
    ['Only C02 says “independently”. I’d ask C01 and C03 which tasks they handled themselves.','只有 C02 明确提到独立维护。对于 C01 和 C03，我会追问各自具体负责的环节。']
  ]}
];
function studyControl(i) {
  const study=work[i];
  return `<span class="counter">0${i+1} / 0${work.length}</span>
    <div><span class="sector">${say(sectors[i])}</span><a href="#${study.id}">${study.title} ${icon('up')}</a></div>`;
}
function sceneText(i){
  const [en,cn,action,actionZh]=exercises[i].steps[stageByProject[i]];
  return {line:t(en,cn),cta:action?t(action,actionZh):t('Start over','重新体验')};
}
function sceneAlt(i){
  return say(exercises[i].alt)+t(' Drag or use the arrow keys to rotate. Home resets the view.','拖动或用方向键旋转，Home 键复位。');
}
let releasePosters=null;
// The industry identifies a setting. Only the described product work is attributed to me.
const sectors=[
  ['Global content quality','国际化内容质检'],
  ['Embodied AI','具身智能'],
  ['Global operations','国际化运营'],
  ['Research intelligence','科研情报'],
  ['Language education','语言教育'],
  ['Home robotics','家用机器人']
];
const contextLines=[
  ['On a global content team, I checked review volumes across 11 languages. I traced disagreements back to the exact translation the model and the reviewer saw.','我为国际化内容团队核对了 11 个语种的交付量。比较模型与人审之前，我先排查哪些语种缺了结果，双方看到的译文是否同版。'],
  ['I built the collection and annotation dashboards for an embodied AI data team. The team could trace a delay to a single video and its translated caption.','在具身智能数据交付中，我独立开发了采集和标注两套看板。从一个场景的进度，能一直查到单条动作描述的译文和复验状态。'],
  ['I built three versions of a cost dashboard for global operations. I made it possible to trace an overrun across projects back to a specific month and expense.','我给国际化运营团队独立开发了三版成本看板。追问超支时，可以从跨项目的总账回到对应月份和具体费用。'],
  ['I built a paper digest for teams collecting, processing and using human activity data. Later, I added personal recommendations and source-based follow-ups for AI reviewers.','我最初为人体动作数据的采集方、处理方和需求方制作论文日报，后来在 AI 质检场景加入个性化选读和有原文依据的追问。'],
  ['I used Coze to process different textbook editions. In this rebuild, a lesson keeps its edition and speaker turns all the way to recording.','我用 Coze 处理多版本教材。重建听力工具时，我让每段对白都带着教材版本和角色信息进入录音环节。'],
  ['I helped a home robotics company match résumés with business roles. I designed this demo so recruiters can check the exact wording behind a recommendation.','我协助家用机器人公司的招聘团队匹配职能岗位和简历。重建时，我让招聘人员可以回到原句，核对每一条推荐理由。']
];
function motionButton() {
  return pausedMotion
    ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M6 3L17 10L6 17Z"/></svg>'
    : '<svg viewBox="0 0 20 20" aria-hidden="true"><path stroke="currentColor" stroke-width="2.4" d="M7 4V16M13 4V16"/></svg>';
}
function motionLabel(){
  return pausedMotion?t('Play animation','播放动画'):t('Pause animation','暂停动画');
}
function hero() {
  return `<section class="hero" data-world="${activeStudy}"><div class="wrap inner">
    <div class="intro"><div class="kicker">${t('AI & Data Products','AI 与数据产品')}</div>
    <h1>Rita Guo<span>.</span></h1>
    <p id="projectBackground">${say(contextLines[activeStudy])}</p>
    <div class="buttons"><a href="#work" class="primary">${t('Explore work','浏览作品')} ${icon('down')}</a><a href="#resume" class="secondary">${t('View résumé','查看简历')} ${icon('next')}</a></div>
    </div>
    ${projectScene(activeStudy)}
  </div></section>`;
}
function caseImpact(i) {
  const entry=impactData[i];
  if(!entry) return '';
  return `<section class="impact"><h2>${t('Internship results','实习项目成果')}</h2>
  <div class="stats">${entry.metrics.map(([v,z,name,cn])=>`<div><strong>${t(v,z)}</strong><span>${t(name,cn)}</span></div>`).join('')}</div>
  <p>${say(entry.impact)}</p></section>`;
}
function qcDiagram() {
  return `<section class="reviewDiagram">
    <div class="miniText"><h2>${t('What counts as a pair?','哪些结果能配对？')}</h2>
    <p>${t('Switch models to see which of the 48 simulated signs have a valid human comparison. Each tile represents one sign.','切换模型，查看 48 张模拟图稿中有多少可与独立人审进行比较。每格代表一张图。')}</p>
    <div class="seg">${['A','B'].map(m=>`<button type="button" aria-pressed="${m===model}" data-model="${m}">${t('Model','模型')} ${m}</button>`).join('')}</div></div>
    <div id="sculpture" aria-live="polite">${drawing(model)}</div>
  </section>`;
}
function projectScene(i,detail=false){
  const {line,cta}=sceneText(i);
  return `<figure class="scene" data-study="${i}">
    ${detail?'':`<figcaption class="sceneBar">
      <button type="button" data-step="-1" aria-label="${t('Previous project','上一个项目')}">${icon('back')}</button>
      <div id="studyLabel" aria-live="polite">${studyControl(i)}</div>
      <button type="button" data-step="1" aria-label="${t('Next project','下一个项目')}">${icon('next')}</button>
    </figcaption>`}
    <div class="stage">
      <canvas id="object3d" tabindex="0" role="img" aria-label="${sceneAlt(i)}" aria-describedby="challenge"></canvas>
      <div class="sceneTools">
        <button id="motion" type="button" aria-label="${motionLabel()}" title="${motionLabel()}">${motionButton()}</button>
        <button id="restore" type="button" title="${t('Reset view','视角复位')}" aria-label="${t('Reset view','视角复位')}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 9a6 6 0 1 1 1.5 5M4 4v5h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      </div>
      <span class="hint" aria-hidden="true"><svg viewBox="0 0 24 20"><path d="M7 15c-3-1-5-3-5-5 0-3 4-5 10-5s10 2 10 5-4 5-10 5H9m3-3-3 3 3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('Drag to rotate','拖动旋转')}</span>
    </div>
    <div class="decision">
      <div aria-live="polite" aria-atomic="true"><span class="counter">${t('Demo','模拟案例')} &nbsp; / &nbsp; <span id="ref">${exercises[i].ref}</span></span>
        <p id="challenge">${line}</p>
      </div>
      <button type="button" id="investigate"><span>${cta}</span>${icon('next')}</button>
    </div>
  </figure>`;
}
function handleScene(el) {
  if(!modelView)return false;
  if(el.dataset.step||el.id==='investigate'){
    const scene=document.querySelector('.scene');
    let i=Number(scene.dataset.study);
    if(el.dataset.step){
      i=activeStudy=(i+Number(el.dataset.step)+work.length)%work.length;
      $('studyLabel').innerHTML=studyControl(i);
      scene.dataset.study=i;
      scene.closest('.hero').dataset.world=i;
      $('projectBackground').textContent=say(contextLines[i]);
      $('object3d').setAttribute('aria-label',sceneAlt(i));
    }else stageByProject[i]=(stageByProject[i]+1)%exercises[i].steps.length;
    const {line,cta}=sceneText(i);
    $('ref').textContent=exercises[i].ref;
    $('challenge').textContent=line;
    el.closest('figure').querySelector('#investigate span').textContent=cta;
    modelView.switchTo(i,stageByProject[i]);
    return true;
  }
  if(el.id==='restore'){modelView.reset();return true}
  if(el.id==='motion'){
    pausedMotion=!pausedMotion;
    modelView.pause(pausedMotion);
    el.title=motionLabel();
    el.setAttribute('aria-label',motionLabel());
    el.innerHTML=motionButton();
    return true;
  }
  return false;
}
function projects() {
  return `<section id="work" class="wrap block"><div class="sectionTitle">
    <h2>${t('Selected work','精选作品')}</h2>
    <span>${t('Internship results  /  01–03','实习项目成果  /  01–03')}</span></div>
    <div class="gallery">${work.map((p,i)=>{
      const real=impactData[i];
      return `<article class="card" data-card="${i}">
      <a class="cover" href="#${p.id}">
        <div class="poster" data-world="${i}" aria-hidden="true"><canvas width="584" height="286" data-cover="${i}"></canvas></div>
        <div class="cardIndex">0${i+1} &nbsp; / &nbsp; ${say(sectors[i])}</div>
        <h3>${p.title} ${icon('next')}</h3>
      </a>
      ${real?`<div class="headline"><b>${say(real.headline)}</b><span>${say(real.caption)}</span></div>`:`<p>${say(p.question)}</p>`}
      <div class="cardlinks"><a href="#${p.id}">${t('Case study','案例详解')}</a>${tourLink(p)}</div></article>`;
    }).join('')}</div>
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
  return `<article class="wrap narrow story" data-case="${i}"><div class="bar tools"><a href="#work">${icon('back')} ${t('All projects','全部作品')}</a><span>0${i+1} / 06</span></div>
    <div class="caseIntro" data-world="${i}"><div><div class="kicker">${say(sectors[i])} · ${say(p.field)}</div><h1>${p.title}</h1><p class="lead">${say(contextLines[i])}</p>
    <div class="buttons">${arrow(t('60-second tour','一分钟导览'),demo(p,true),'primary')}${arrow(t('Live demo','在线体验'),demo(p),'secondary')}${arrow(t('Source code','源码与说明'),source(p),'plain')}</div>
    </div>${projectScene(i,true)}</div>
    ${caseImpact(i)}
    <section class="chapter"><h2>${t('My contribution','我负责的工作')}</h2><p>${say(p.role)}</p></section>
    <section class="chapter"><h2>${t('Product decision','产品取舍')}</h2><p>${say(p.decision)}</p></section>
    <section class="chapter"><h2>${t('How it evolved','迭代过程')}</h2><ol>${p.steps.map(s=>`<li><h3>${say(s)}</h3><p>${t(s[2],s[3])}</p></li>`).join('')}</ol></section>
    ${i===0?qcDiagram():''}
    <section class="proof">${preview(i)}<div><h2><span class="demoFlag">${t('Demo question','模拟案例')}</span>${say(p.question)}</h2><p>${say(p.proof)}</p>
      <div class="cases">${arrow(t('Try it','去体验'),demo(p,true),'blue')}${arrow(t('View tests','查看测试'),github+p.repo+'/blob/main/tests/'+p.test+'.py','blue')}</div></div></section>
    <div class="bar next"><a href="#work">${icon('back')} ${t('All projects','全部作品')}</a><a class="blue" href="#${next.id}">${next.title} ${icon('next')}</a></div>
  </article>`;
}
function render(preserve=false) {
  document.documentElement.lang=t('en','zh-CN');
  let page=location.hash.slice(1);
  const project=work.find(p=>p.id===page);
  document.title=(project?project.title+' · ':page==='resume'?t('Résumé · ','简历 · '):'')+'Rita Guo · '+t('AI & Data Products','AI 与数据产品');
  if(project)activeStudy=work.indexOf(project);
  if(releasePosters){releasePosters();releasePosters=null}
  if(modelView){modelView.dispose();modelView=null}
  layout();
  const current=$('main');
  current.innerHTML=project?casePage(project):page==='resume'?resumePage():hero()+projects()+experiencePage();
  if($('object3d')){
    if(typeof createSculpture==='function'){
      modelView=createSculpture($('object3d'),activeStudy,pausedMotion,stageByProject[activeStudy]);
      if(!project&&createSculpture.covers)releasePosters=createSculpture.covers(document.querySelectorAll('[data-cover]'));
    } else {
      document.querySelector('.scene').innerHTML=preview(activeStudy);
    }
  }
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
  if(handleScene(el))return;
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
