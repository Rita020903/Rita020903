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
  ['AI quality & cost analytics', 'AI 质检与成本分析', 'I checked delivery volumes for about 117,000 cases across 11 languages and investigated disagreements. The team’s share of cases requiring human processing fell by about 20 percentage points. I also built a personalized research agent and independently developed v0–v2 of a cost dashboard covering 20 projects.', '我核对了 11 个语种约 11.7 万个案例的交付量，逐条排查人机分歧。团队人工处理占比按同一口径下降约 20 个百分点。我还开发了个性化研究助手，独立完成覆盖 20 个项目的成本看板 v0 至 v2。', [0,2,3]],
  ['Data delivery & tooling', '数据交付与工具开发', 'I independently built collection and annotation dashboards for a delivery program involving two suppliers and about 300 annotators. I tracked delays down to individual videos and built an agent that found relevant papers and sent daily guidance to collectors, processors and data buyers.', '为涉及两家供应商、约 300 名标注人员的项目独立开发采集与标注看板，从场景追到单条记录，定位延期风险并跟进错译。为采集、处理和需求三方搭建论文检索与每日推送助手。', [1,3]],
  ['Education workflows', '教育工作流', 'I used Coze to build a workflow for multiple textbook editions. I revisited the problem with fictional lessons, adding speaker review and audio generation in the public rebuild.', '用 Coze 搭建接收不同版本教材的工作流。在公开重建中用虚构课文新增角色核对、语音分流和音频生成。', [4]],
  ['Recruiting tools', '招聘工具', 'I supported job and résumé matching for recruiters. I turned the question of what counts as evidence into a reviewable recommendation workflow with fictional candidates.', '协助招聘团队匹配岗位与简历。公开版用虚构候选人展示如何核对原句、生成推荐理由并跟进证据不足的要求。', [5]]
];
const icons = {
  up:'M5 15L15 5M5 5H15V15', down:'M10 3V17M4 11L10 17L16 11',
  next:'M3 10H17M11 4L17 10L11 16',back:'M17 10H3M9 4L3 10L9 16',
  top:'M10 17V3M4 9L10 3L16 9'
};
const icon = (id='up') => `<svg class="icon" aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="${icons[id]}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const protocol=github+'Rita020903/blob/main/EVALUATIONS.md';
const radarDocs=github+'Paper-Radar/blob/main/docs/';
const modelReport=radarDocs+'model-evaluation.md';
const radarDigest=()=>base+'Paper-Radar/'+t('?lang=en','?lang=zh')+'&tour=1&mission=digest';
const readerKeys=['collector','processor','buyer'];
function demo(p,tour=false,role=false){
  const language=t('?lang=en','?lang=zh');
  if(p.id==='paper-radar' && !role) return base+p.repo+'/'+language+'&mission=live';
  let query=language+(tour?'&tour=1':'');
  if (p.id==='ai-qa-lab' && tour && stageByProject[0]) query+='&scenario=es-retry';
  if(p.id==='paper-radar' && role) query+='&topic=embodied&reader='+readerKeys[reader];
  return base+p.repo+'/'+query;
}
const freshDemo=p=>base+p.repo+'/'+t('?lang=en','?lang=zh');
function tourVerb(p){
  if(p.id==='ai-qa-lab' && stageByProject[0]) return t('Review results','查看补跑结果');
  return say(p.action);
}
function updateDemoLinks(p){
  for(const link of document.querySelectorAll('a[data-demo="'+p.id+'"]')){
    link.href=demo(p,link.dataset.tour==='yes',link.hasAttribute('data-role-link'));
    if(link.hasAttribute('data-action-label')){
      link.innerHTML=tourVerb(p)+' '+icon();
      link.setAttribute('aria-label',p.title+' · '+tourVerb(p));
    }
  }
}
function demoLink(p,text,cls='',tour=true,role=false){
  const verb=text || tourVerb(p);
  return `<a href="${demo(p,tour,role)}" class="${cls}" data-demo="${p.id}" data-tour="${tour?'yes':'no'}" ${role?'data-role-link':''} ${text?'':'data-action-label'} aria-label="${p.title} · ${verb}">${verb} ${icon()}</a>`;
}
const source = p => github+p.repo+t('','/blob/main/README.zh-CN.md');
const arrow = (text,href,cls='') => `<a class="${cls}" href="${href}">${text} ${icon()}</a>`;
const note = () => t('I rebuilt all six demos with fictional data or public research. Figures from my internships are anonymized and labeled separately.', '六个演示均由我用模拟数据或公开研究独立重建。实习中的真实数据已匿名汇总，在案例中单独标注。');

function layout() {
  $('head').innerHTML = `<div class="wrap nav">
    <a class="brand" href="#home"><img src="mark.svg" alt="" width="32" height="32">Rita Guo</a>
    <nav aria-label="${t('Main navigation','主导航')}">
      <a href="#work">${t('Work','作品')}</a><a href="#evaluations${work[activeStudy] && location.hash.split('/')[0]==='#'+work[activeStudy].id?'/'+work[activeStudy].id:''}">${t('Evaluations','评测')}</a>
      <a href="#experience">${t('Experience','经历')}</a><a href="#resume">${t('Summary','概览')}</a>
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
  {ref:'CheckList',alt:['An ACL paper with two figures from Table 4.','ACL 会议论文旁的批注摘录了表 4 的两个数字。'],steps:[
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
  ['AI research','AI 研究'],
  ['Language education','语言教育'],
  ['Home robotics','家用机器人']
];
const contributions=[
  ['I checked delivery across 11 languages.','我核对了 11 个语种的交付量。'],
  ['I built both delivery dashboards.','我独立开发了采集和标注看板。'],
  ['I built versions 0 through 2.','我独立开发了成本看板 v0 至 v2。'],
  ['I built a personalized research agent.','我开发了个性化论文推荐 Agent。'],
  ['I built the textbook workflow in Coze.','我在 Coze 搭建了教材处理流程。'],
  ['I helped recruiters match résumés.','我协助招聘人员做简历匹配。']
];
function sceneFooter(i){
  return `<span>${say(contributions[i])}</span>${demoLink(work[i],t('Try ','体验 ')+work[i].title)}`;
}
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
    <p>${t('I build tools that help teams decide what needs review, which costs to investigate and whether a delivery is at risk. Each decision leads back to a source record.', '我做 AI 和数据产品，帮团队判断哪些样本要复核、哪笔费用要追查、哪一批可能延期。每个判断都能追溯到原始记录。')}</p>
    <div class="buttons"><a href="#ai-products" class="primary">${t('AI products','AI 产品')} ${icon('down')}</a><a href="#data-products" class="secondary">${t('Data products','数据产品')} ${icon('down')}</a></div>
    </div>
    ${projectScene(activeStudy)}
  </div></section>`;
}
function caseImpact(i) {
  const entry=impactData[i];
  if(!entry) return '';
  return `<section class="impact"><h2>${i===0?t('Internship · Team outcome and scope','实习 · 团队结果与核对范围'):t('Internship · Scope of my work','实习 · 我的工作范围')}</h2>
  <div class="stats">${entry.metrics.map(([v,z,name,cn])=>`<div><strong>${t(v,z)}</strong><span>${t(name,cn)}</span></div>`).join('')}</div>
  <p>${say(entry.impact)}</p></section>`;
}
function qcDiagram() {
  return `<section class="reviewDiagram">
    <div class="miniText"><h2>${t('What counts as a pair?','哪些结果能配对？')}</h2>
    <p>${t('Before the retry, which of the 48 simulated signs had a valid human comparison? Switch models to check. Each tile represents one sign.','切换模型，查看西语补跑前的 48 张模拟图稿中有多少能与独立人审配对。每格代表一张图。')}</p>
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
    ${detail?'':`<div class="sceneLink" id="currentDemo">${sceneFooter(i)}</div>`}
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
      $('currentDemo').innerHTML=sceneFooter(i);
      $('object3d').setAttribute('aria-label',sceneAlt(i));
    }else stageByProject[i]=(stageByProject[i]+1)%exercises[i].steps.length;
    const {line,cta}=sceneText(i);
    $('ref').textContent=exercises[i].ref;
    $('challenge').textContent=line;
    el.closest('figure').querySelector('#investigate span').textContent=cta;
    updateDemoLinks(work[i]);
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
// Public application checks. Internship figures and model runs have separate sections.
const comparisons = [
  {"task": ["Can the QA lead pilot a model when both versions reject the same valid translation?", "两版模型把同一条合格译文都判错了，质检负责人能提名试点吗？"], "own": ["I checked delivery volumes for about 117,000 cases in 11 languages and traced disagreements to individual translations.", "我核对了 11 个语种约 11.7 万条案例的交付量，并逐条追查人机分歧。"], "test": ["Pilot decisions meeting the review policy rose from 3/8 to 8/8. One shared example can no longer qualify Portuguese. A pilot still needs human sign-off.", "符合评审条件的试点判断从 3/8 提高到 8/8。葡语只有一条共同样本时不能提名，试点仍需人工复核。"], "limit": ["With 32 simulated reviews, prioritizing risky cases cut missed conditions and omissions from 9 to 4. Four more errors slipped through elsewhere. Total misses fell from 39 to 38.", "固定复核 32 条并假设人工能纠错，优先查高风险句让条件和遗漏类漏错从 9 条降到 4 条。其他类型多漏 4 条，总漏错从 39 条降到 38 条。"], "try": ["In Targeted review, select Portuguese and open the decision panel.", "选「专项复核」和葡萄牙语，打开「记录决策」。"]},
  {"task": ["If a supplier gets two more days on the first batch, can the delivery lead still promise the second deadline?", "只给供应商的首批多两天，交付负责人还能承诺第二批如期交付吗？"], "own": ["I built the collection and annotation dashboards and traced stalled items across two suppliers.", "我独立搭建采集和标注看板，追踪两家供应商的单条数据流转。"], "test": ["In a fixed replay, B-02 was 32 clips short. Giving only B-01 two extra days left the same gap. Moving every deadline cut it to 8.", "固定场景下，第二批原本缺 32 条。只延首批两天仍缺 32 条，所有批次一起顺延才降到 8 条。"], "limit": ["Over 60 simulated weeks, both pace rules caught 37 of 38 delays. Updating the pace daily raised four false alarms against three with a fixed pace.", "模拟 60 周，两种速率策略都发现了 38 次延期中的 37 次。滚动速率误报 4 次，固定速率误报 3 次。"], "try": ["At client acceptance, compare a two-day change for B-01 with moving every batch. Live gaps depend on the date.", "在客户验收节点试算两天，对比只延 B-01 和全部顺延。在线缺口会随日期变化。"]},
  {"task": ["Should a budget owner report savings if one expected project is missing?", "少报一个项目，预算负责人能把账面结余当成节省吗？"], "own": ["I built v0–v2 of a cost dashboard for 20 projects and reconciled 35 totals against source records.", "我独立开发了覆盖 20 个项目的成本看板 v0 至 v2，并核对了 35 组汇总数。"], "test": ["The app passed 7/16 checks before the change and 16/16 after. Clarification retains the requested metric. An absent row now blocks a full-month conclusion.", "中英文追问和账本检查从 7/16 提高到 16/16。澄清项目后保留待问指标，应报未到时暂停整月结论。"], "limit": ["Removing P01 turns an $8,300 overrun into apparent savings of $6,700. The check depends on an independent roster of expected reports.", "去掉 P01，超支 8,300 美元就会变成看似节省 6,700 美元。识别整行缺失需要一份独立的应报清单。"], "try": ["Open the missing-row example for October, then trace P01 to the ledger.", "在 10 月总览展开缺行示例，追查 P01 的底表记录。"]},
  {"task": ["Can a researcher find a useful paper first and follow every answer back to a sentence in the abstract?", "研究者能先看到需要的论文，再连续追问并找到摘要原句吗？"], "own": ["I built a research agent that ranks arXiv papers using reader preferences and feedback.", "我开发了论文 Agent，结合读者偏好和反馈重排 arXiv 推荐。"], "test": ["Complete three-turn conversations went from 0/4 to 4/4. The reader withheld an answer on 8/8 unsupported questions, up from 6/8.", "三轮都找对对象和原句的对话从 0/4 提高到 4/4。缺证时正确拒答从 6/8 提高到 8/8。"], "limit": ["Across rotations of eight fictional abstracts, relevant first picks rose from 4/16 without preferences to 8/16 with a topic and 16/16 after a scripted vote. The vote added no relevant papers to the top three. Relevance used preset labels.", "轮换同一批 8 篇模拟摘要，首篇命中从无偏好的 4/16 到订阅后的 8/16，再到脚本反馈后的 16/16。反馈没有增加前三篇的相关总数。相关性按预设标签判断，尚无真人盲评。"], "try": ["Search for robotics, give feedback and ask for the source of a number. A preview alone cannot support an answer.", "搜 robotics，反馈后追问一个数字的出处。摘要预览本身不能证明回答有据。"]},
  {"task": ["Will a teacher hear the full sentence if a monologue contains a colon?", "独白里有冒号，老师试听时还能听到完整原句吗？"], "own": ["I designed a textbook workflow in Coze and rebuilt the editor with per-speaker audio controls.", "我用 Coze 搭建过教材处理流程，在公开重建版中加入了分角色试听和校对。"], "test": ["Across 36 fictional pages, incorrect automatic approvals fell from 5 to 0. Correct automatic approvals rose from 21 to 24.", "36 页模拟教材中，错误自动放行从 5 页降到 0 页，正确自动放行从 21 页增加到 24 页。"], "limit": ["Pages sent to an editor rose from 10 to 12. This checks lines, order and speakers. Listening quality needs a separate review.", "人工校对从 10 页增加到 12 页。这组检查覆盖台词、顺序和说话人，音质仍需另外试听。"], "try": ["Open H05 and repair the line that gave one speaker both sides of the dialogue.", "打开 H05，修复同一个角色自问自答的错配。"]},
  {"task": ["Can a recruiter tell which tasks the applicant performed and which belonged to the warehouse?", "库存预警由仓库跟进，招聘人员写推荐理由时会误算到候选人头上吗？"], "own": ["I helped recruiters match résumés to roles. In the rebuild I linked each claim to its source sentence.", "我协助招聘人员做简历匹配，公开版将每一项岗位要求对应到简历原句。"], "test": ["Correct evidence decisions rose from 33/44 to 44/44 on the original examples. Fully supported manager briefs rose from 10/12 to 12/12.", "原题中职责证据判断从 33/44 提高到 44/44。逐条有据的推荐稿从 10/12 提高到 12/12。"], "limit": ["On 24 additional development examples, correct judgments rose from 15 to 21. Three documented duties were still missed. Recruiters review the original text.", "24 条扩展开发题从答对 15 条提高到 21 条，仍漏掉 3 条有据职责。保留原句供招聘人员复核。"], "try": ["Open J02, import the warehouse example and check E3 in the manager brief.", "选 J02，导入仓库分工示例，检查推荐稿如何处理 E3。"]}
];
function comparison(p){
  const row=comparisons[work.indexOf(p)];
  const report=github+p.repo+'/blob/main/docs/product-evaluation.md'+(zh && p.id!=='ai-qa-lab'?'#中文':'');
  const task=p.id==='listening-lab'?freshDemo(p)+'&case=H05':demo(p,false);
  return `<div class="productComparison">
    <div class="eyebrow">${t('Product comparison · Simulated tasks','产品对照 · 模拟任务')}</div>
    <h3>${say(row.task)}</h3>
    <dl><div><dt>${t('Result','实测结果')}</dt><dd>${say(row.test)}</dd></div>
    <div><dt>${t('Trade-off','取舍与局限')}</dt><dd>${say(row.limit)}</dd></div>
    <div><dt>${t('Try it','动手验证')}</dt><dd>${say(row.try)}</dd></div></dl>
    <div class="cases">${arrow(t('Open task','进入任务'),task,'blue')}${arrow(t('Methods and data','方法与数据'),report,'blue')}</div>
  </div>`;
}
function caseLink(p){
  const track=paths.find(row=>row[0]===activePath)?.[3];
  return '#'+p.id+(track?.includes(work.indexOf(p))?'/'+activePath:'');
}
function projectCard(p){
  const i=work.indexOf(p);
  return `<article class="card" data-card="${i}">
    <a class="cover" href="${caseLink(p)}">
      <div class="poster" data-world="${i}" aria-hidden="true"><canvas width="584" height="286" data-cover="${i}"></canvas></div>
      <div class="cardIndex">0${i+1} &nbsp; / &nbsp; ${say(p.focus)}</div>
      <h3>${p.title} ${icon('next')}</h3>
    </a>
    <p>${say(comparisons[i].task)}</p>
    <div class="cardFact">${say(comparisons[i].own)}</div>
    <div class="cardlinks"><a href="${caseLink(p)}" aria-label="${p.title} · ${t('Case study','案例详解')}">${t('Case study','案例详解')}</a>
      ${demoLink(p,'','tour')}
    </div></article>`;
}
const paths=[
  ['work','All six','全部作品'],
  ['ai-products','AI products','AI 产品', [0,3]],
  ['data-products','Data products','数据产品', [2,1]]
];
let activePath='work';
function projects(route='work') {
  const selected=paths.find(row=>row[0]===route) || paths[0];
  const track=selected[3];
  const group=(key,title,items)=>`<section aria-labelledby="${key}" class="${key}">
    <div class="sectionTitle"><h2 id="${key}">${title}</h2></div>
    <div class="gallery">${items.map(projectCard).join('')}</div></section>`;
  const picker=`<div class="pathPicker" role="group" aria-label="${t('Choose projects','按方向浏览')}">${paths.map(row=>`<a href="#${row[0]}" ${row===selected?'aria-current="true"':''}>${t(row[1],row[2])}</a>`).join('')}</div>`;
  const intro=route==='ai-products'
    ? t('Decide when to keep a human reviewer. Then rerank an arXiv shortlist and check the source behind a follow-up answer.','先判断哪些样本需要人工复核，再给论文推荐反馈，追问到摘要原句。')
    : t('Start with an unexpected cost, then use delivery rates to decide where to add capacity.','先还原一笔超支，再根据交付速率判断哪个环节需要补充产能。');
  const title=track?t(selected[1],selected[2]):t('Flagship projects','旗舰项目');
  const featured=track?track.map(i=>work[i]):work.filter(p=>p.flagship);
  const rest=track?work.filter(p=>!featured.includes(p)):work.filter(p=>!p.flagship);
  return `<div id="work" class="wrap block ${track?'focusedPath':''}">
    <section aria-labelledby="flagships" class="flagships">
      <div class="sectionTitle"><h2 id="flagships">${title}</h2>${picker}</div>
      ${track?`<p class="pathIntro"><b>${t('90-second overview','90 秒速览')}</b> ${intro}</p>`:''}
      <div class="gallery">${featured.map(projectCard).join('')}</div>
    </section>
    ${group('moreWork',t('More projects','更多作品'),rest)}
    <p class="note">${note()}</p></div>`;
}

let selectedTrial='abstention';
function paperResults(onCase=false){
  const total=paperTrial.reduce((n,row)=>n+row.score,0);
  const title=t('When should a research agent say “I don’t know”?','研究助手什么时候该说「不知道」？');
  return `<div class="modelResults">
    <div class="trialTop"><span class="eyebrow">${t('Paper Radar · Local model evaluation','Paper Radar · 真实模型本机评测')}</span>
      <span class="trialCount">${total}/${paperTrial.length*2} ${t('fixed cases passed','项固定测试通过')}</span></div>
    ${onCase?`<h2>${title}</h2>`:`<h3>${title}</h3>`}
    <p>${t('I ran Qwen2.5-1.5B-Instruct (4-bit) locally. Select a category to see how the model handled each pair of questions.','我在本机上用 Qwen2.5-1.5B-Instruct（4 位量化）做了一轮测试。选择一类，查看两道题各自考了什么。')}</p>
    <div class="modelScores" role="group" aria-label="${t('Model evaluation categories','模型评测类别')}">
      ${paperTrial.map(row=>`<button type="button" data-trial="${row.id}" aria-controls="trialEvidence" aria-pressed="${row.id===selectedTrial}">${say(row.label)} <b>${row.score}/2</b></button>`).join('')}
    </div>
    <p id="trialEvidence" aria-live="polite" aria-atomic="true">${say(paperTrial.find(row=>row.id===selectedTrial).detail)}</p>
    <p class="trialNote">${t('These eight cases only describe this run. The online demo retrieves sentences from abstracts in the browser without calling Qwen.','8 道题只反映本轮表现。在线版在浏览器里检索摘要原句，不调用 Qwen。')}</p>
    <div class="cases">${arrow(t('Model report','模型评测报告'),modelReport)}${arrow(t('All eight results','逐题记录'),radarDocs+'qwen-local.json')}${arrow(t('Questions & scoring','题目与评分逻辑'),github+'Paper-Radar/blob/main/evaluate_model.py')}</div>
  </div>`;
}
const qaStudy = (target='') => base+'AI-QA-Lab/docs/study.html'+t('?lang=en','?lang=zh')+target;
const qaReport = github+'AI-QA-Lab/blob/main/docs/model-evaluation.md';
const qaSlices = [
  ['Errors caught','拦下错译','16/72','#ES-03-2-B',
    'Qwen passed both Spanish versions of a sign, even when “ticket and passport” became just “ticket”. It missed all 6 omissions and all 8 changed conditions. I would keep human sign-off.',
    '同一块西语指示牌，「车票和护照」变成了「车票」，两版都判通过。6 条信息遗漏、8 条条件变化全部漏放。我会保留人工放行。'],
  ['Regular sample','常规一致','37/41','#JA-03-1-B',
    'Qwen matched 37 simulated reviews of the same revision. Accepting everything would match 35. It caught only 2 of 6 errors, missing a Japanese change from east to west. On targeted checks it matched 14 of 20.',
    '常规样例与模拟人审同版一致 37/41，全部放行也能达到 35/41。6 条错译只拦下 2 条，日语里从「向东」改成「向西」也没发现。专项复核单列，一致 14/20。'],
  ['One reviewer','单人一致','1/4','&mode=review',
    'One anonymous reader judged four English translations. The reader caught a missing disc that Qwen passed. On two other disagreements Qwen matched the preset. An example answer sequence may have influenced the reader. None were adjudicated.',
    '一位匿名读者复核了 4 条英文。读者发现遗漏光盘，Qwen 却放行。另外两处分歧中，模型与预设一致。题面有示例序列，可能影响选择。三条分歧均未仲裁。'],
  ['Verdicts changed','换序改判','4/144','#DE-04-1-B',
    'I reversed the order of the pass and fail rules. Four verdicts changed, including a German sign allowing calls in a room that prohibits them. Both runs still missed every omission and changed condition.',
    '仅对调通过与拒绝两句规则的顺序，4 条译文改判，包括德语把禁止打电话写成允许的例子。两轮都没拦下任何遗漏和条件变化。']
];
let qaSlice=0;
function qaEvidence(){
  const [,,,target,en,cn]=qaSlices[qaSlice];
  return t(en,cn)+' '+arrow(qaSlice===2?t('Compare judgments','查看三方对照'):t('Inspect the sign','对照译文'),qaStudy(target),'blue');
}
function qaResults(){
  return `<div class="modelResults">
    <div class="trialTop"><span class="eyebrow">${t('AI QA Lab · Local Qwen evaluation','AI QA Lab · Qwen 本机实测')}</span>
      <span class="trialCount">${t('6 languages · 144 translations','6 个语种 · 144 条译文')}</span></div>
    <h3>${t('What does 90.2% agreement hide?','90.2% 的一致率掩盖了什么？')}</h3>
    <p>${t('I tested Qwen2.5-1.5B-Instruct on simulated sign text. For each Chinese instruction, I sent one faithful translation and one altered version in separate calls. Both judgments were correct on only 16 of 72 pairs.', '我用 Qwen2.5-1.5B-Instruct 评测模拟指示牌的文字。每条中文原稿配一版忠实译文和一版错译，分两次独立送评。72 组中仅 16 组两版都判对。')}</p>
    <div class="modelScores" role="group" aria-label="${t('Select a QA result','选择质检结果')}">
      ${qaSlices.map(([en,cn,score],i)=>`<button type="button" data-qa-slice="${i}" aria-controls="trialEvidence" aria-pressed="${i===qaSlice}">${t(en,cn)} <b>${score}</b></button>`).join('')}
    </div>
    <p id="trialEvidence" aria-live="polite" aria-atomic="true">${qaEvidence()}</p>
    <p class="trialNote">${t('90.2% is agreement with simulated reviews on 41 regular signs. The four human judgments are separate. These samples overlap and cannot estimate production accuracy.', '90.2% 来自 41 条常规样例的同版模拟人审。4 条真实人工判断单列。各组样本有重叠，不能推算业务准确率。')}</p>
    <div class="cases">${arrow(t('Try blind review','试试盲审'),qaStudy('&mode=blind'))}${arrow(t('All translations','全部译文'),qaStudy())}${arrow(t('Model report','完整报告'),qaReport)}</div>
  </div>`;
}
const costStudy = (target='') => base+'Cost-Intelligence/docs/study.html'+t('?lang=en','?lang=zh')+target;
const costReport = () => github+'Cost-Intelligence/blob/main/docs/model-evaluation.md'+t('','#中文');
const costSlices = [
  ['Cost analysis','成本分析','0/12','C01',
   'The model reported $39,000, the invoice amount. The four cost components added up to $65,000. In a second case it reported a subtotal as complete despite a missing machine charge.',
   '模型报了 39,000 美元，正好是结算单上的金额。四项成本实际合计 65,000 美元。换一笔缺机器费的账目，它又把小计当成了完整总额。'],
  ['Attribution','异常归因','3/12','A09',
   'For one project, the increase was $5,400 over September and $3,500 over forecast. Qwen gave $1,560 and $1,800. It did correctly flag that the ledger could not prove how much rush work cost.',
   '同一项目比 9 月多花 5,400 美元，比当月预测多花 3,500 美元。模型分别答 1,560 和 1,800。另问加急费用时，它正确判断了证据不足。'],
  ['Follow-ups','连续追问','2/12','H16',
   'Qwen read October’s internal labor cost correctly at $23,500. Asked “And last month?”, it answered UNKNOWN. I started a fresh chat and named the project, month and expense. It returned the correct $18,100.',
   '模型答对了晨星配音 10 月内部人力费 23,500 美元。追问「上月呢？」时，它答 UNKNOWN。在新对话里写明项目、月份和费用项，它答对了 18,100 美元。'],
  ['Fresh chats','独立重问','3/12','H12',
   'One follow-up returned October’s $36,000 for September’s $30,000. Only two pairs passed solely in a fresh chat. One passed only in context. Changing the wording and history together leaves the exact cause open.',
   '有一轮沿用 9 月提问，模型却报了 10 月的 36,000 美元，9 月实际为 30,000 美元。12 对中，只有独立重问通过的有 2 对，只在原对话中通过的有 1 对。措辞和历史同时改变，无法单独确认原因。']
];
let costSlice=2;
function costEvidence(){
  const [,,,target,en,cn]=costSlices[costSlice];
  return t(en,cn)+' '+arrow(t('Check the ledger','对照原始账目')+' · '+target,costStudy('#'+target),'blue');
}
function costResults(){
  return `<div class="modelResults">
    <div class="trialTop"><span class="eyebrow">${t('Cost Intelligence · Local Qwen evaluation','Cost Intelligence · Qwen 本机实测')}</span>
      <span class="trialCount">${t('5/40 strict passes','严格通过 5/40')}</span></div>
    <h3>${t('What gets lost in “And last month?”','一句「上月呢」，丢了什么？')}</h3>
    <p>${t('I tested Qwen2.5-1.5B-Instruct on a synthetic ledger in Chinese. Of 40 responses, 14 said UNKNOWN when the answer was available, 11 gave a wrong number and 10 failed the format check. I keep calculations in code and show the selected project and month.', '我用模拟账本给 Qwen2.5-1.5B-Instruct 出了 40 道中文题。14 次有答案却说不知道，11 次报错数字，10 次格式不合规。我在看板里用程序计算，并显示本次回答沿用的项目和月份。')}</p>
    <div class="modelScores" role="group" aria-label="${t('Select a cost result','选择成本评测结果')}">
      ${costSlices.map(([en,cn,score],i)=>`<button type="button" data-cost-slice="${i}" aria-controls="trialEvidence" aria-pressed="${i===costSlice}">${t(en,cn)} <b>${score}</b></button>`).join('')}
    </div>
    <p id="trialEvidence" aria-live="polite" aria-atomic="true">${costEvidence()}</p>
    <p class="trialNote">${t('The 40 prompts include four chat openers (0/4) and 12 follow-ups. The 12 fresh chats are separate controls. The model saw ledger excerpts and formulas without tools. The demo uses Python and SQLite.', '40 道主测含 4 次首问（0/4）和 12 次追问。12 次独立重问单独计分。模型只读账本摘录和公式，未接工具。演示版用 Python 和 SQLite 查账。')}</p>
    <div class="cases">${arrow(t('Replay all 40','回放全部 40 题'),costStudy('#H16'))}${arrow(t('Failed cases','查看未通过的题'),costStudy('&result=failed'))}${arrow(t('Model report','完整报告'),costReport())}</div>
  </div>`;
}
const deliveryStudy = (target='') => base+'Delivery-Flow/docs/study.html'+t('?lang=en','?lang=zh')+target;
const deliveryReport = () => github+'Delivery-Flow/blob/main/docs/model-evaluation.md'+t('','#中文');
const deliverySlices = [
  ['Progress','交付进度','2/12','P12',
    'Two reviewed lines passed, but a third still needed review. Qwen counted the clip as accepted before anyone had submitted it to the client. Four other responses failed the format check, including a correct backlog of 65 with extra text.',
    '已判的两行全对，第三行仍待复验。视频还没提交给客户，模型就把它算进了验收量。另有 4 条格式不合规，其中一条算对了积压 65 条，却多写了解释。'],
  ['Risk','延期预警','12/24','R16',
    'Nine clips were due in three days. The full team could handle 12 at its recent pace. The assigned group alone could handle zero. Qwen cleared both. I tested 12 pairs with one change each. Each pair contained at least one error.',
    '3 天内要交 9 条视频。按全团队速率可交 12 条，只用本组速率则不足 1 条，模型两次都说无需预警。每对题只改变一个条件，12 对中没有一对两题都答对。'],
  ['Causes','异常归因','6/12','A01',
    'The source says “left” and the translation says “right”. Qwen called that a missing action. It misclassified all four mistranslations. In another case, it blamed annotation for five clips already awaiting the client’s decision.',
    '纸星要放左格，译文写成右格，模型却判成动作遗漏。4 道错译分类题全错。另一题中，5 条视频都在等客户验收，模型却把卡点归到标注。'],
  ['Retest','给定数值','12/24','R01',
    'Two clips were due today and the team could deliver two. Showing both totals changed Qwen’s answer from CLEAR to ALERT. The rerun caught both previous misses and added two false alarms. Both runs passed 12 of 24.',
    '今天到期 2 条、预计能交 2 条，给出这两个数后，模型从无需预警改判为报警。补充数值后，原先漏报的 2 条被发现，但又新增 2 次误报，两轮都只判对 12/24。']
];
let deliverySlice=1;
function deliveryEvidence(){
  const [,,,target,en,cn]=deliverySlices[deliverySlice];
  return t(en,cn)+' '+arrow(t('Inspect case','查看原题')+' · '+target,deliveryStudy((deliverySlice===3?'&mode=control':'')+'#'+target),'blue');
}
function deliveryResults(){
  return `<div class="modelResults">
    <div class="trialTop"><span class="eyebrow">${t('Delivery Flow · Local Qwen evaluation','Delivery Flow · Qwen 本机实测')}</span>
      <span class="trialCount">${t('20/48 strict passes','严格通过 20/48')}</span></div>
    <h3>${t('What did zero missed warnings cost?','漏报降到零，代价是什么？')}</h3>
    <p>${t('I tested Qwen2.5-1.5B-Instruct locally on simulated video deliveries in Chinese. It missed 2 of 12 shortfalls and raised 10 false alarms on 12 cases with enough capacity. When I supplied the backlog and capacity, it flagged all 24. I use code to trigger warnings and show the calculation.','我用模拟视频交付记录，在本机给 Qwen2.5-1.5B-Instruct 出了 48 道中文题。12 次产能不足，模型漏报 2 次。12 次产能充足，误报 10 次。再给它算好的待办量和产能，24 次全都报警。我在看板里用程序触发预警，并展示计算依据。')}</p>
    <div class="modelScores" role="group" aria-label="${t('Select a delivery result','选择交付评测结果')}">
      ${deliverySlices.map(([en,cn,score],i)=>`<button type="button" data-delivery-slice="${i}" aria-controls="trialEvidence" aria-pressed="${i===deliverySlice}">${t(en,cn)} <b>${score}</b></button>`).join('')}
    </div>
    <p id="trialEvidence" aria-live="polite" aria-atomic="true">${deliveryEvidence()}</p>
    <p class="trialNote">${t('The retest repeats the same 24 decisions and is scored separately. A warning signals a projected shortfall. Actual delivery dates were outside this study.', '「给定数值」用同一组 24 道预警题复测，单独计分。预警指预计产能不足，未跟踪实际逾期。')}</p>
    <div class="cases">${arrow(t('Replay all 48','回放全部 48 题'),deliveryStudy('#R16'))}${arrow(t('Missed warnings','漏报案例'),deliveryStudy('&group=risk&result=missed'))}${arrow(t('False alarms','误报案例'),deliveryStudy('&group=risk&result=false_alarm'))}${arrow(t('Model report','完整报告'),deliveryReport())}</div>
  </div>`;
}
const talentStudy = (target='') => base+'Talent-Match/docs/study.html'+t('?lang=en','?lang=zh')+target;
const talentReport = () => github+'Talent-Match/blob/main/docs/model-evaluation.md'+t('','#中文');
const talentSlices = [
  ['First run','首轮判断','22/44','S02',
    'One writer only styled charts while a colleague maintained the weekly SQL report. Qwen credited the writer with maintaining it.',
    '有份简历写明「同事独立维护 SQL 周报，我只做图表美化」，模型仍把周报维护归给了本人。'],
  ['Skill retest','筛选复测','21/24','S08',
    'The writer independently maintained daily Excel reports and weekly SQL reports. On retest, Qwen and the demo rules both missed the weekly SQL work. Both also missed a sourcing role when a colleague handled scheduling. I would keep these lines visible for review.',
    '「我独立维护 Excel 日报和 SQL 周报。」复测时，Qwen 和应用规则都漏掉了 SQL 周报。另一人负责人才寻访，同事负责排期，两种方法也都漏掉了寻访经历。我会保留这些原句，让招聘人员复核。'],
  ['Role retest','匹配复测','19/20','M07',
    'The writer ran promotions and checked spending in Excel. The warehouse team monitored stock alerts, a required duty. Qwen still marked every requirement as supported. Excel was a bonus.',
    '这份简历写了上线折扣活动、用 Excel 核对两店消耗，但跟踪低库存预警的是仓库。模型仍判定所有必备项都有依据。Excel 只是加分项。'],
  ['Drafts','推荐理由','0/12','G12',
    'One draft gave the writer credit for a colleague’s SQL report. Across 12 drafts, two rationales had support and eight drafts included a usable follow-up. Some drafts repeated source wording, but none supplied the requested standalone verbatim quote.',
    '一份推荐稿把同事维护 SQL 周报的经历写成了本人的。12 份稿件中，2 条理由有原文支撑，8 份有可用追问。部分正文复用了简历原话，但没有一份按要求单列逐字引文。']
];
let talentSlice=1;
function talentEvidence(){
  const [,,,target,en,cn]=talentSlices[talentSlice];
  return t(en,cn)+' '+arrow(t('Read the résumé','对照简历原文')+' · '+target,talentStudy((talentSlice===1?'&group=screen&result=reverse_missed':talentSlice===2?'&group=match&result=reverse_overclaim':'')+'#'+target),'blue');
}
function talentResults(){
  return `<div class="modelResults">
    <div class="trialTop"><span class="eyebrow">${t('Talent Match · Local Qwen evaluation','Talent Match · Qwen 本机实测')}</span>
      <span class="trialCount">${t('5 roles · Fictional résumés','5 个岗位 · 虚构简历')}</span></div>
    <h3>${t('Whose experience did Qwen overlook?','Qwen 漏掉了哪些经历？')}</h3>
    <p>${t('I tested Qwen2.5-1.5B-Instruct on 44 evidence checks in Chinese. It marked every claim as supported, including 22 that needed verification. I reworded the instructions to describe missing evidence first, putting VERIFY before SUPPORTED. On the same questions, it got 40/44 right, overstated two claims and missed two documented skills. I use VERIFY to prompt a follow-up.', '我在本机用 Qwen2.5-1.5B-Instruct 核对了 44 道中文简历题。首轮 44 题全判有证据，其中 22 题需要核实。我把提示词改成先说明证据不足时如何判断，将「待核实」写在「有证据」前面。同题复测答对 40/44，仍有 2 次过度认定，也漏掉了 2 条有依据的经历。「待核实」会提醒招聘人员追问。')}</p>
    <div class="modelScores" role="group" aria-label="${t('Select a résumé result','选择简历评测结果')}">
      ${talentSlices.map(([en,cn,score],i)=>`<button type="button" data-talent-slice="${i}" aria-controls="trialEvidence" aria-pressed="${i===talentSlice}">${t(en,cn)} <b>${score}</b></button>`).join('')}
    </div>
    <p id="trialEvidence" aria-live="polite" aria-atomic="true">${talentEvidence()}</p>
    <p class="trialNote">${t('The exploratory retest reused the original examples. I assessed the 12 drafts separately for a verbatim quote, supported claims and a specific follow-up, with AI assistance. The study assesses evidence quality. Hiring decisions stay with recruiters.', '这次探索性复测复用了原题。12 份推荐稿单独评测，要求引文逐字一致、陈述有据、追问具体，内容由 AI 辅助核查。结果仅反映模拟材料的证据质量，不用于录用决策。')}</p>
    <div class="cases">${arrow(t('Both missed skills','两条漏判'),talentStudy('&group=screen&result=reverse_missed'))}${arrow(t('First-run overclaims','首轮匹配误判'),talentStudy('&group=match&result=overclaim'))}${arrow(t('Read the drafts','查看推荐稿'),talentStudy('&group=reason'))}${arrow(t('Model report','完整报告'),talentReport())}</div>
  </div>`;
}
const listeningStudy = (id,filter='') => base+'Listening-Lab/docs/study.html'+t('?lang=en','?lang=zh')+(filter?'&result='+filter:'')+'#'+id;
const listeningReport = () => github+'Listening-Lab/blob/main/docs/model-evaluation.md'+t('','#中文');
const listeningSlices = [
  ['Lines kept','台词召回','61/73','M04',
    'Qwen selected only the final turn of a four-line conversation in Meadow 7. Tested separately, it got all four speaker assignments right. Across the three editions it skipped 12 lines and included 20 extras.',
    'Meadow 7 里有段四句对话，模型只选了最后一句。逐句问该由谁读，它却四句全答对。三版教材共漏选 12 句，误收 20 句。'],
  ['Speakers','角色判对','65/73','H05',
    'Mia says “Leo, we can rest here.” Qwen assigned it to Leo, who then replies “I would like that.” Across all 73 intended lines, including skipped ones, Qwen chose the wrong speaker three times and returned five unusable labels.',
    'Mia 说「Leo, we can rest here.」模型把这句交给 Leo，下一句「I would like that.」还是 Leo 读。单独测试全部 73 句应读台词，包括漏选的句子，模型分错 3 句，另有 5 句没返回有效角色。'],
  ['Page plans','整页一致','5/24','O08',
    'Four scripts matched every line and speaker. One page correctly stayed silent after the parser filtered out structural markers. On the other two pages without scripts, Qwen picked exercises. In Orbit 8, Nora reads both a question and its answer.',
    '4 页的台词和角色完全一致，另有 1 页空稿在程序过滤版式标记后正确留空。其余 2 页空稿都误收了练习。Orbit 8 里，Nora 把问题和答案都读了出来。'],
  ['Script match','录音与稿件一致','4/22','O02',
    'All 22 model recordings passed file checks. Only four matched the reference scripts and speakers. On one page all three spoken lines were selected, but two speaker replies were line numbers. Only “Listen again.” made it into the recording.',
    '模型稿生成的 22 份录音均通过文件检查，只有 4 份台词和角色完全符合参考稿。其中一页独白选全了三句，但模型两次把行号当作角色，录音里只剩一句「Listen again.」']
];
let listeningSlice=1;
function listeningEvidence(){
  const [,,,id,en,cn]=listeningSlices[listeningSlice];
  return t(en,cn)+' '+arrow(t('Check the script','对照原稿')+' · '+id,listeningStudy(id),'blue');
}
function listeningResults(){
  return `<div class="modelResults">
    <div class="trialTop"><span class="eyebrow">${t('Listening Lab · Local Qwen evaluation','Listening Lab · Qwen 本机实测')}</span>
      <span class="trialCount">${t('3 editions · 24 fictional pages','3 版模拟教材 · 24 页')}</span></div>
    <h3>${t('Four lines, just 11 ms shorter. Where did Mia’s voice go?','四句台词都在，录音只短了 11 毫秒。Mia 的声音去哪了？')}</h3>
    <p>${t('I used Qwen2.5-1.5B-Instruct to select lines and assign speakers. In one Harbor 7 scene, the reference recording lasted 7.539 seconds and had three speaker tracks. The model version lasted 7.528 seconds and had just two. I check who speaks each line before export.', '我用 Qwen2.5-1.5B-Instruct 选出台词、分配角色。Harbor 7 这段对话的参考录音长 7.539 秒，模型稿录音长 7.528 秒，角色分轨却从三条变成两条。导出前要逐句核对发言人。')}</p>
    <div class="modelScores" role="group" aria-label="${t('Select a listening result','选择听力评测结果')}">
      ${listeningSlices.map(([en,cn,score],i)=>`<button type="button" data-listening-slice="${i}" aria-controls="trialEvidence" aria-pressed="${i===listeningSlice}">${t(en,cn)} <b>${score}</b></button>`).join('')}
    </div>
    <p id="trialEvidence" aria-live="polite" aria-atomic="true">${listeningEvidence()}</p>
    <p class="trialNote">${t('Across all 73 intended lines, 54 reached the right voice. A local speech engine rendered both versions. Pronunciation and pacing still need a listener.', '73 句应读台词里，54 句最终进入正确声轨。两版录音都用本机语音引擎合成。发音和节奏仍需人工试听。')}</p>
    <div class="cases">${arrow(t('Skipped lines','漏读案例'),listeningStudy('M04','missed'))}${arrow(t('Speaker errors','角色分歧'),listeningStudy('H05','role'))}${arrow(t('Extra lines','多读案例'),listeningStudy('O08','extra'))}${arrow(t('Model report','完整报告'),listeningReport())}</div>
  </div>`;
}
function evaluationPanel(){
  const list=(window.EVALUATIONS || []).filter(entry=>work.some(p=>p.id===entry.id));
  const requested=location.hash.split('/')[1];
  const first=paths.find(row=>row[0]===activePath)?.[3]?.[0] ?? 0;
  const trial=list.find(entry=>entry.id===requested) || list.find(entry=>entry.id===work[first].id) || list[0];
  if(!trial) return `<div id="evaluations" class="wrap block">${arrow(t('Read the evaluation protocol','查看评测方法'),protocol,'blue')}</div>`;
  const item=work.find(p=>p.id===trial.id);
  const pick=list.map(entry=>{
    const project=work.find(p=>p.id===entry.id);
    return `<a href="#evaluations/${entry.id}" ${entry===trial?'aria-current="true"':''}>${project.title} ${icon('next')}</a>`;
  }).join('');
  const result=Array.isArray(trial.count)?`<span class="trialCount">${trial.count[0]} / ${trial.count[1]} ${t('checks passed','项检查通过')}</span>`:'';
  const paper=item.id==='paper-radar', qa=item.id==='ai-qa-lab';
  const replay=`<div class="trialTop"><span class="eyebrow">${paper?t('Sample library · App checks','示例库 · 应用回归测试'):qa?t('A/B simulation · App checks','A/B 模拟 · 应用回归测试'):item.title}</span>${result}</div>
    <h3>${say(trial.title)}</h3>
    <dl><div><dt>${t('Before','原先表现')}</dt><dd>${say(trial.before)}</dd></div>
    <div><dt>${t('Now','当前表现')}</dt><dd>${say(trial.after)}</dd></div>
    <div><dt>${t('How to test','复测方法')}</dt><dd>${say(trial.method)}</dd></div></dl>
    <div class="cases">${paper?arrow(t('Open sample library','打开示例库'),freshDemo(item)):demoLink(item,t('Try the demo','在线验证'))}${arrow(t('Check the tests','查看测试'),trial.url||protocol)}</div>`;
  const studies={
    'paper-radar':[paperResults,t('Separate app checks · Date filters and missing evidence','单独查看应用回归测试 · 年份筛选与缺失证据')],
    'ai-qa-lab':[qaResults,t('See the separate A/B release simulation','另看模拟 A/B 上线评审')],
    'cost-intelligence':[costResults,t('Separate app checks · Project selection and clarification','另看应用回归测试 · 项目选择与澄清')],
    'listening-lab':[listeningResults,t('Separate app checks · Instruction or spoken line?','另看应用回归测试 · 课堂指令还是独白？')],
    'talent-match':[talentResults,t('Separate app checks · Who maintained the report?','另看应用回归测试 · 谁维护了周报？')],
    'delivery-flow':[deliveryResults,t('Separate app checks · Batch and shared capacity','另看应用回归测试 · 单批与共享产能')]
  };
  const [study,summary]=studies[item.id]||[];
  const showChecks=location.hash==='#evaluations/'+item.id+'/checks';
  return `<section id="evaluations" class="wrap block" aria-labelledby="evaluationTitle">
    <div class="sectionTitle"><h2 id="evaluationTitle">${t('Product comparisons','产品对照评测')}</h2>
      ${arrow(t('Methods & results','方法与结果'),protocol,'blue')}</div>
    <p class="evalIntro">${t('I replayed fixed tasks on each public build. The comparisons show how product decisions affect these examples. Local Qwen studies are reported separately.', '我在公开重建版上复跑固定任务，比较方案如何影响这些样例中的判断。本机 Qwen 实验单独列出。')}</p>
    <div class="lab">
      <div class="trialPicker" role="group" aria-label="${t('Select an experiment','选择实验')}">${pick}</div>
      <article class="experiment" data-case="${work.indexOf(item)}">
        ${comparison(item)}
        ${study?`<details class="regression"><summary>${t('Separate study · Local Qwen results','单独实验 · 本机 Qwen 实测')}</summary>${study()}</details><details class="regression" ${showChecks?'open':''}><summary>${summary}</summary>${replay}</details>`:replay}
      </article>
    </div>
  </section>`;
}
// Only the editorial guidance changes. The paper, measurement and source stay in place.
const readers=[
  ['Data collector','数据采集方','Record what happens just before the action. Could a viewer locate the moment from a spoken request?', '多保留一段动作发生前的画面。只听口头描述，能否定位到对应片段？'],
  ['Data processor','数据处理方','Double-check start and end times. Would a small change in the labeled interval change which clip counts as a hit?', '复核起止时间。稍微调整标注区间，会不会让原本命中的片段变成未命中？'],
  ['Data buyer','数据需求方','Decide whether the first result must be correct or whether the user can inspect five. Specify that rule before accepting a delivery.', '用户只能看首个结果，还是能在五个候选中挑选？验收前先约定用哪个口径。']
];
let reader=0;
function readerAdvice(){
  return t(readers[reader][2],readers[reader][3]);
}
function researchExample(){
  return `<section class="readingExample" aria-labelledby="roleHeading">
    <div class="paperNote"><div class="eyebrow">Ego4D &nbsp; / &nbsp; CVPR 2022</div>
      <h2 id="roleHeading">${t('One finding, three decisions','同一项研究，三种决策')}</h2>
      <p>${t('In the Ego4D video search task, VSLNet found the target moment in 2.80% of queries with its first prediction and 6.57% with up to five predictions. Both use an overlap threshold of 0.5.', '在 Ego4D 视频检索任务中，VSLNet 首个预测片段的命中率为 2.80%，看前五个候选时为 6.57%。两者都用 0.5 的时间交并比阈值。')}</p>
      ${arrow(t('Paper · Supplementary Table 11','论文 · 补充材料表 11'),'https://arxiv.org/abs/2110.07058','blue')}
    </div>
    <div class="readerChoice">
      <div class="eyebrow">${t('Choose a reader','切换阅读视角')}</div>
      <div class="readerOptions" role="group" aria-label="${t('Reader perspective','阅读视角')}">
      ${readers.map(([en,cn],k)=>`<button type="button" data-reader="${k}" aria-pressed="${reader===k}" aria-controls="readerAdvice">${t(en,cn)}</button>`).join('')}
      </div>
      <p id="readerAdvice" aria-live="polite">${readerAdvice()}</p>
      <small>${t('My suggested next step for this reader.','以上是我为该角色拟定的行动建议。')}</small>
      ${demoLink(work[3],t('Continue with this reader','用这个视角继续阅读'),'readerLink',true,true)}
    </div>
  </section>`;
}
function walkthrough(p) {
  const path=base+p.repo+'/docs/screenshots/demo-'+t('en','zh-CN')+'.jpg';
  return `<section class="walkthrough">
    <div class="eyebrow">${t('Inside the demo','公开演示')} &nbsp; / &nbsp; ${say(p.focus)}</div>
    <h2>${say(p.question)}</h2>
    <a class="productShot" data-demo="${p.id}" data-tour="yes" href="${demo(p,true)}" aria-label="${p.title} · ${t('Live demo','在线体验')}">
      <img src="${path}" alt="${say(p.alt)}" loading="lazy" decoding="async">
    </a>
    <p>${say(p.proof)}</p>
    <div class="cases">${demoLink(p,'','blue')}${p.id==='paper-radar'?arrow(t('Two-day digest','两天模拟日报'),radarDigest()):''}<a href="#evaluations/${p.id}">${t('See the experiment','查看实验')} ${icon('next')}</a>${arrow(t('View tests','查看测试'),github+p.repo+'/blob/main/tests/'+p.test+'.py','blue')}</div>
    </section>`;
}
const fields=[
  ['Global operations · Evaluation and development','国际化业务 · 模型评测与开发'],
  ['Embodied AI · Full-stack development','具身智能 · 独立全栈开发'],
  ['Education · Coze workflow design','教育科技 · Coze 工作流设计'],
  ['Home robotics · Recruiting support','家用机器人 · 职能招聘支持']
];
function historyList() {
  return `<div class="expList">${experience.map((row,i)=>`<article><div><h3>${say(row)}</h3><span class="activity">${say(fields[i])}</span></div><div><p>${t(row[2],row[3])}</p><div class="cases">${joined(row[4].map(i=>`<a href="#${work[i].id}">${work[i].title} ${icon('next')}</a>`))}</div></div></article>`).join('')}</div>`;
}
function resumePage() {
  return `<div class="wrap narrow">
    <div class="bar tools"><a href="#home">${icon('back')}${t('Portfolio','作品集')}</a><button type="button" class="primary" id="print">${t('Print / Save PDF','打印 / 另存为 PDF')}</button></div>
    <article class="cv">
      <div class="kicker">${t('AI & Data Products · Project summary','AI 与数据产品 · 项目概览')}</div>
      <h1>Rita Guo</h1>
      <p class="education">${t('Data Science · Xi’an Jiaotong-Liverpool University','西交利物浦大学 · 数据科学')}</p>
      <a class="blue" href="${portfolio}${t('','?lang=zh')}">${portfolio}${t('','?lang=zh')}</a>
      <h2>${t('Selected experience','实践经历')}</h2>${historyList()}
      <h2>${t('Interactive projects','交互作品')}</h2><p>${note()}</p><div class="cvlinks">${work.map(p=>arrow(p.title,demo(p))).join('')}</div>
      <h2>${t('Team project','团队项目')}</h2>${teamRow()}
      <h2>${t('Methods & tools','方法与工具')}</h2><p>${t('Evaluation design, data reconciliation, workflow prototyping and full-stack development','评测设计、数据核对、工作流原型与全栈开发')} · Python, SQLite, JavaScript, Coze</p>
    </article></div>`;
}
function teamRow() {
  return `<p>${arrow('U Use',team,'blue')} · ${t('A team-built campus marketplace for sales, rentals and swaps. The link opens the refactored version.', '团队合作开发的校园交易平台，支持买卖、租赁和交换。链接指向重构分支。')}</p>`;
}
function experiencePage() {
  return `<section class="wrap block" id="experience">
    <div class="sectionTitle"><h2>${t('Experience','实践经历')}</h2><a class="blue" href="#resume">${t('Printable summary','可打印概览')} ${icon('next')}</a></div>
    ${historyList()}<div class="team"><h3>${t('Team project','团队项目')}</h3>${teamRow()}</div></section>`;
}
function casePage(p) {
  const i=work.indexOf(p);
  const current=paths.find(row=>row[0]===activePath) || paths[0];
  const sequence=current[3] || [0,3,2,1,4,5];
  const next=work[sequence[sequence.indexOf(i)+1]];
  const back=`<a href="#${current[0]}">${icon('back')} ${current[3]?t(current[1],current[2]):t('All projects','全部作品')}</a>`;
  const results={'ai-qa-lab':qaResults,'delivery-flow':deliveryResults,'cost-intelligence':costResults,'listening-lab':listeningResults,'talent-match':talentResults}[p.id];
  return `<article class="wrap narrow story" data-case="${i}"><div class="bar tools">${back}<span>${p.flagship?t('Flagship project','旗舰项目'):t('More projects','更多作品')} · 0${i+1} / 06</span></div>
    <div class="caseIntro" data-world="${i}"><div><div class="kicker">${say(sectors[i])} · ${say(p.field)}</div><h1>${p.title}</h1><p class="lead">${say(comparisons[i].task)}</p>
    <div class="buttons">${demoLink(p,'','primary')}${arrow(t('Product comparison','产品对照'),'#evaluations/'+p.id,'secondary')}${arrow(t('Source code','源码与说明'),source(p),'plain')}</div>
    </div>${projectScene(i,true)}</div>
    <section class="chapter"><h2>${t('My contribution','我负责的工作')}</h2><p>${say(p.role)}</p></section>
    ${caseImpact(i)}
    <section class="chapter"><h2>${t('Product decision','产品取舍')}</h2><p>${say(p.decision)}</p></section>
    ${p.id==='paper-radar'?researchExample():''}
    <section class="chapter"><h2>${t('How it evolved','迭代过程')}</h2><ol>${p.steps.map(s=>`<li><h3>${say(s)}</h3><p>${t(s[2],s[3])}</p></li>`).join('')}</ol></section>
    ${i===0?qcDiagram():''}
    ${walkthrough(p)}
    <section class="experiment" data-case="${i}" aria-label="${t('Public product evaluation','公开版产品评测')}">
      ${comparison(p)}
      <details class="regression"><summary>${t('Separate study · Local Qwen results','单独实验 · 本机 Qwen 实测')}</summary>
        ${results?results():paperResults(true)}
      </details>
    </section>
    <div class="bar next">${back}${next?`<a class="blue" href="${caseLink(next)}">${next.title} ${icon('next')}</a>`:`<a class="blue" href="#work">${t('All six projects','全部六个项目')} ${icon('next')}</a>`}</div>
  </article>`;
}
function render(preserve=false) {
  document.documentElement.lang=t('en','zh-CN');
  let page=location.hash.slice(1);
  const [sectionId,context]=page.split('/');
  const project=work.find(p=>p.id===sectionId);
  if(project) activePath=paths.find(row=>row[0]===context && row[3]?.includes(work.indexOf(project)))?.[0] || 'work';
  else if(page==='home'||!page||page==='work') activePath='work';
  else if(paths.some(row=>row[0]===page)) activePath=page;
  const track=paths.find(row=>row[0]===activePath)?.[3];
  if(track && !project) activeStudy=track[0];
  document.title=(project?project.title+' · ':page==='resume'?t('Project summary · ','项目概览 · '):'')+'Rita Guo · '+t('AI & Data Products','AI 与数据产品');
  if(project)activeStudy=work.indexOf(project);
  if(releasePosters){releasePosters();releasePosters=null}
  if(modelView){modelView.dispose();modelView=null}
  layout();
  const current=$('main');
  current.innerHTML=project?casePage(project):page==='resume'?resumePage():hero()+projects(activePath)+evaluationPanel()+experiencePage();
  const shot=current.querySelector('.productShot img');
  if(shot)shot.addEventListener('error',()=>{shot.parentElement.hidden=true},{once:true});
  if($('object3d')){
    if(typeof createSculpture==='function'){
      modelView=createSculpture($('object3d'),activeStudy,pausedMotion,stageByProject[activeStudy]);
      if(!project&&createSculpture.covers)releasePosters=createSculpture.covers(document.querySelectorAll('[data-cover]'));
    } else {
      document.querySelector('.scene').innerHTML=preview(activeStudy);
    }
  }
  const section=paths.some(row=>row[0]===page)?'work':page.split('/')[0];
  const selected=section==='evaluations'?'.trialPicker [aria-current]':section==='work'?'.pathPicker [aria-current]':null;
  if(!preserve)(selected&&current.querySelector(selected)||current).focus({preventScroll:true});
  if(['work','experience','evaluations'].includes(section)) $(section).scrollIntoView();
  else if(!preserve)window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button');
  if (!el) {
    const link=e.target.closest('a');
    if (link && link.hash && link.href===location.href){
      if(link.hash==='#home') window.scrollTo(0,0);
      else if(paths.some(([key])=>link.hash==='#'+key)) $('work')?.scrollIntoView();
      else if(link.hash.startsWith('#evaluations')) $('evaluations')?.scrollIntoView();
    }
    return;
  }
  if(el.hasAttribute('data-listening-slice')){
    listeningSlice=Number(el.dataset.listeningSlice);
    document.querySelectorAll('[data-listening-slice]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
    $('trialEvidence').innerHTML=listeningEvidence();
    return;
  }
  if(el.hasAttribute('data-talent-slice')){
    talentSlice=Number(el.dataset.talentSlice);
    document.querySelectorAll('[data-talent-slice]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
    $('trialEvidence').innerHTML=talentEvidence();
    return;
  }
  if(el.hasAttribute('data-delivery-slice')){
    deliverySlice=Number(el.dataset.deliverySlice);
    document.querySelectorAll('[data-delivery-slice]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
    $('trialEvidence').innerHTML=deliveryEvidence();
    return;
  }
  if(el.hasAttribute('data-cost-slice')){
    costSlice=Number(el.dataset.costSlice);
    document.querySelectorAll('[data-cost-slice]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
    $('trialEvidence').innerHTML=costEvidence();
    return;
  }
  if(el.hasAttribute('data-qa-slice')){
    qaSlice=Number(el.dataset.qaSlice);
    document.querySelectorAll('[data-qa-slice]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
    $('trialEvidence').innerHTML=qaEvidence();
    return;
  }
  if(el.hasAttribute('data-trial')){
    const example=paperTrial.find(row=>row.id===el.dataset.trial);
    if(!example) return;
    selectedTrial=example.id;
    document.querySelectorAll('[data-trial]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
    $('trialEvidence').textContent=say(example.detail);
    return;
  }
  if(el.hasAttribute('data-reader')){
    reader=Number(el.dataset.reader);
    updateDemoLinks(work[3]);
    document.querySelectorAll('[data-reader]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
    $('readerAdvice').textContent=readerAdvice();
    return;
  }
  if(handleScene(el))return;
  if (el.id==='print') return window.print();
  if (el.dataset.l) {
    if((el.dataset.l==='zh')===zh)return;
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
