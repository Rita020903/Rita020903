// The public exercises use fictional data or public reading notes.
const work = [
  {
    id: 'ai-qa-lab', repo: 'AI-QA-Lab', title: 'AI QA Lab', test: 'test_release', flagship: true,
    field: ['Multilingual QA', '多语种质检'],
    focus: ['Release review', '上线评审'],
    highlight: ['Qwen passed a Spanish sign that dropped the passport requirement. Inspect the error and try a blind review across six languages.', '西语译文遗漏了护照，Qwen 仍然放行。查看六语种分歧，试着先独立判断一条。'],
    practice: ['I traced disagreements across 11 languages during my internship. For this public study I tested Qwen on six languages. It passed 56 of 72 deliberately flawed translations.', '实习中，我核对了 11 个语种的交付量，并逐条追查人机分歧。在公开版的六语种实测里，Qwen 放过了 72 条错译中的 56 条。'],
    action: ['Retry Spanish', '补跑西语'],
    alt: ['A six-language coverage grid with eight Spanish timeouts next to the Chinese and Spanish versions of a sign.', '六语种覆盖矩阵中西班牙语有 8 张超时，旁边展示一张中西双语图稿。'],
    question: ['Simulated A/B review · Would you ship at 89.7% agreement?', '模拟 A/B 评审 · 一致率 89.7% 就能上线吗？'],
    role: ['I ran multilingual evaluations and traced disagreements back to individual translations. When a reviewer saw a newer revision than the model, even a perfectly calculated score could describe a disagreement that never happened.', '我参与多语种评测，逐条定位模型与人工的分歧，复核看板的统计口径。如果人审看的是修订稿，模型判断的是原稿，把两次结果算在一起就可能制造一场不存在的分歧。'],
    decision: ['I compare independent judgments on the same revision and show coverage alongside agreement. An appeal can change whether a delivery goes ahead. The original evaluation must survive that decision.', '我把同一版材料上的独立判定配成一对，同时展示覆盖情况和一致率。申诉可以改变一单能否继续交付，原始人机判定要保留，方便日后复盘。'],
    steps: [
      ['Expose the gap', '让缺口可见', 'My first public prototype showed what disappeared when a request timed out. The next question was which language had gone missing.', '第一版公开原型展示了超时样本如何退出统计。再往下问，就要能查出少了哪个语种。'],
      ['Compare like with like', '对齐比较对象', 'The prototype already let me filter by language and compare both models on shared signs. I added retries by language and a history of the judgments before and after each edit.', '在原型已有的语种筛选和共同样本比较基础上，加入按语种补跑和修订前后判定追溯。'],
      ['Keep the original verdict', '保留原判', 'I separated a sign’s review history from the outcome of the whole submission. Accepting EN-01 leaves the original disagreement visible.', '把单张图稿的评审历史与整单验收拆开。即使 EN-01 申诉通过并完成验收，最初的分歧也能查到。']
    ],
    proof: ["Before retrying Spanish, B agrees with simulated reviewers on 26 of 29 shared signs. The retry adds six comparable signs. B now matches 32 of 35, or 91.4%. The sample changed. On the same five English signs, A matches four and B matches three. Inspect EN-01 and EN-02 and record what you need to verify before releasing.", "补跑西班牙语前，B 有 26/29 张与模拟人审一致。补跑新增 6 张可比图稿，B 的一致率变成 32/35，即 91.4%。两次的样本不同。单看同一组 5 张英语图稿，A 有 4 张与人工一致，B 只有 3 张。检查 EN-01 和 EN-02，记录放行还需要哪些证据。"]
  },
  {
    id: 'delivery-flow', repo: 'Delivery-Flow', title: 'Delivery Flow', test: 'test_domain', flagship: true,
    field: ['Video delivery', '视频交付'],
    focus: ['Six-stage pipeline', '六环节交付追踪'],
    highlight: ["Trace a mistranslated clip to acceptance. See why a team with nine clips due can look on track even when it needs help.", "从一条错译追到客户验收。还剩 9 条要交，谁的产能能用？看 Qwen 漏掉的预警。"],
    practice: ['I independently built the collection and annotation dashboards for an embodied AI team. I tracked delays from a scene down to one clip and followed recurring translation errors through recheck.', '我为具身智能团队独立开发采集、标注两套看板，从场景进度查到单条视频，持续追踪错译的修订和复验。'],
    action: ['Trace DF-0001', '追踪 DF-0001'],
    alt: ['Six delivery stages, the annotation queue and the three storyboard frames for DF-0001.', '六个交付节点、标注队列和 DF-0001 的三帧分镜。'],
    question: ['A corrected video scores 100%. Is it ready for payment?', '改完一条译文，正确率变成 100%，可以对账了吗？'],
    role: ['I independently built the frontend and backend for collection and annotation dashboards with AI-assisted coding. I tracked delivery speed and deadline risk down to individual items, and followed translation errors through correction and recheck.', '我用 AI 辅助编程，独立开发采集和标注两套看板的前后端。从交付速率和剩余时间判断延期风险，下钻到单条数据定位阻塞，持续跟进模型错译的修订和复验。'],
    decision: ['In the public version, clients accept videos, reviewers check lines and suppliers reconcile by scene. I kept these units separate so that editing one line could never silently clear an entire video for payment.', '在公开版中，客户按视频验收，质检按行核对，供应商按场景对账。三个环节看的单位不同，所以我把它们拆开，避免一次改稿就把整条视频计入结算。'],
    steps: [
      ['Find the bottleneck', '定位卡点', 'I separated capture from annotation so a scene falling behind could be traced to a specific handoff and record.', '拆开采集与标注进度。场景落后时，能继续追到具体流转节点和记录。'],
      ['Follow the error', '追踪错译', 'I followed recurring translation issues across batches. One corrected delivery tells me what was fixed. Model gains need a repeat evaluation on the same cases.', '持续跟进批次间反复出现的翻译问题。修订可以改善本批交付，要判断模型是否进步，还要在同一组案例上复测。'],
      ['Reconcile accepted work', '核对可结算量', 'Scene-level spreadsheet sync helped suppliers check completion. In my rebuild, the client’s acceptance unlocks reconciliation exactly once.', '按场景同步表格，方便供应商核对进度。公开版增加了结算条件，一条视频通过客户验收后只计一次。']
    ],
    proof: ["In DF-0001, the star is on the left, while the caption says “right”. Editing the line takes the score from 2/3 to 2/2 while it awaits review. Only client acceptance adds a payable video. Next, compare the first batch’s deadline using the recent pace of the selected batch and of the whole team.", "DF-0001 的纸星在左格，译文却写了右格。修订后该行待复验，正确率从 2/3 变成 2/2。只有通过客户验收，可对账量才增加一条。再看首批交期，比较按本批近期速率和按全局近期速率推算的缺口。"]
  },
  {
    id: 'cost-intelligence', repo: 'Cost-Intelligence', title: 'Cost Intelligence', test: 'test_scope', flagship: true,
    field: ['Cost analysis', '成本分析'],
    focus: ['Variance analysis', '预算偏差归因'],
    highlight: ["Trace a $15,000 overrun inside an $8,300 monthly gap. See which figures Qwen loses when you ask about last month.", "从 8,300 美元净偏差查到单项超支 15,000 美元。再看一句「上月呢」让 Qwen 漏掉了哪笔费用。"],
    practice: ['I was the sole developer of three versions of a cost dashboard for global operations. I connected budget alerts to the month, project and expense behind each number.', '我为国际化运营团队独立开发了三版成本看板。每一笔预算预警都可以追到对应的月份、项目和费用明细。'],
    action: ['Trace costs', '追查偏差'],
    alt: ['A variance chart connects a $15,000 overrun and a $6,700 offset to the October total. A question opens the underlying ledger.', '偏差图展示单项超支、其他项目抵消额和全月净偏差，右侧可直接追问。'],
    question: ['How can one project run $15,000 over when the month is only $8,300 over?', '单项目超出预测 1.5 万美元，全月为什么只超了 8,300 美元？'],
    role: ['I was the sole developer of the cost dashboard from v0 through v2. I built the data views, budget monitoring, variance analysis and follow-up queries. My main usability test was whether a reader could trace a number back to the same month, project and cost category.', '我独立完成成本看板 v0 至 v2 的开发，涵盖数据展示、预算监控、异常归因和连续追问。验收时我会从一个数字反查，确认页面、问答与明细里的月份、项目和费用类别一致。'],
    decision: ['A project can spend more than last month and still come in under forecast. I separated those comparisons, kept missing invoices visible and made reviewers supply evidence before confirming a cause.', '项目可能比上月多花了钱，却仍低于本月预测。我把环比和预测偏差分开，账单未到时保留缺数提示。公开版里，复核人还要提供依据才能确认原因。'],
    steps: [
      ['Start with the ledger', '先能对上账', 'I built bilingual filters and drill-downs for labor and machine costs so the total could be reconciled with individual rows.', '用双语筛选和人力、机器费用下钻，把汇总数字还原到具体账目。'],
      ['Investigate the variance', '再解释差异', 'I separated changes in staffing from changes in unit cost. A missing business event leaves a possible explanation open for review.', '拆开人员规模与单位成本变化。没有业务事件佐证时，归因保留为待核查线索。'],
      ['Keep the question in context', '让追问沿用条件', 'I carried the project and metric into short follow-ups. In the public version, a reader can open the source rows behind each answer and return to the dashboard with that scope.', '短追问沿用项目和指标。公开版可以从回答打开对应账目，再带着同一组筛选条件回到看板。']
    ],
    proof: ["Seabreeze Subtitles ran $15,000 over forecast and the other projects offset $6,700. Ask which project is most over budget, then ask “What’s its CPH?” Check the cited rows. Outsourced labor rose from $30,000 to $36,000 while staffing stayed at 15 FTE. I would check the rate agreement before attributing the change to rush work.", "海风字幕高于预测 15,000 美元，其余项目净抵消 6,700 美元。问「哪个项目超预算最多？」再问「它的 CPH 呢？」。打开底表，外包投入同为 15 个全职当量，人力费用从 30,000 美元升至 36,000 美元。我会核对计价约定，再判断涨价是否来自加急工作。"]
  },
  {
    id: 'paper-radar', repo: 'Paper-Radar', title: 'Paper Radar', test: 'test_agent', flagship: true,
    field: ['Research agent', '论文研究 Agent'],
    focus: ['Research agent', '论文研究 Agent'],
    highlight: ['Personalize your arXiv shortlist with a rating. Ask a follow-up and check the exact sentence in the abstract.', '给 arXiv 论文反馈，看看个性化推荐如何变化。围绕同一篇论文连续追问，点回摘要核对原句。'],
    practice: ['I turned a shared research digest into a personal reading list. Your feedback changes what comes first. Ask “What numbers support that?” and follow the quote back to the abstract. I also tested when Qwen should decline to answer.', '我把团队论文日报做成了能按个人反馈调整推荐的研究 Agent。读者可以连续追问「主要发现是什么？」「具体数字呢？」，点回摘要核对。我还在本机评测了 Qwen 何时该拒答。'],
    action: ['Search arXiv', '实时检索 arXiv'],
    alt: ['Paper Radar with a research question, reader selection, a ranked brief and controls to compare evidence and follow up.', 'Paper Radar 的研究任务、阅读视角、入选论文和跨篇提问入口。'],
    question: ['Which paper moves up, and what does it actually say?', '哪篇论文排到了前面？它的结论有什么依据？'],
    role: ['I built an agent that searched conference and journal publications on human data collection and sent a daily digest to the team. I wrote the analysis around three decisions. Which scenes should we capture? Which labels need another check? What could a customer use as an acceptance criterion?', '我搭建了论文检索和每日推送 Agent，自动筛选会议和期刊中与人类数据采集相关的研究。我按三方的实际决策拆解论文。采集方接下来补拍什么场景？处理方要复核哪些标注？需求方能把哪些指标写进验收标准？'],
    decision: ['A team can share a source while each reader needs a different next step. I kept the evidence fixed when the reader changes. Personal feedback affects only that reader’s recommendations. A follow-up should take the reader back to the passage that supports the answer.', '同一份研究可以支持不同的下一步行动。我把文献证据和角色建议分开，切换角色时保留同一段证据。个人反馈只调整自己的推荐顺序。追问具体数字时，读者可以点回出处，核对它究竟衡量了什么。'],
    steps: [
      ['Build the daily digest', '从自动检索到三方日报', 'I connected paper discovery to daily delivery and wrote separate guidance for collection, processing and acceptance.', '把论文检索接到每日推送，分别给出采集、处理和验收建议。'],
      ['Personalize the shortlist', '让个人反馈影响选文', 'In a later AI quality project, I added topic subscriptions, feedback and follow-ups on individual papers. In the demo, a reader can undo a rating and return to each paper’s own discussion.', '后来在 AI 质检场景加入主题订阅、个人反馈和单篇连续追问。公开版可以撤销反馈，每篇论文单独保留对话。'],
      ['Search live and check the source', '实时选文，追问到原句', 'The public version searches arXiv records through DataCite and ranks up to eight abstracts for three spots. Follow-ups retrieve quotes in the browser. I kept the two-day digest so readers can compare their ranking with the unchanged team list.', '公开版通过 DataCite 实时检索 arXiv 论文，从最多 8 篇摘要中推荐至多 3 篇。连续追问时，浏览器直接检索摘要原句。我保留了两天的模拟日报，方便对照个人排序和未变动的团队榜单。']
    ],
    proof: ['Search for “robotics” and mark the top paper “Show less”. Choose “Ask this paper” on the new first pick. Select “Main findings”, then ask “What numbers support that?” Open a quote to check it in context. You can undo a rating. Reloading clears feedback and conversations.', '搜索 robotics，给首篇点「少看这类」。在新排到首位的论文上点「追问这篇」，先选「主要发现」，接着问「具体数字呢？」。点击引文核对上下文。反馈可以撤销，刷新页面会清空反馈和对话。']
  },
  {
    id: 'listening-lab', repo: 'Listening-Lab', title: 'Listening Lab', test: 'test_pipeline', flagship: false,
    field: ['Voice studio', '听力配音工作室'],
    focus: ['Speaker routing', '多角色语音分流'],
    highlight: ['Mia speaks to Leo. Qwen assigns her line to Leo, who then answers himself. Compare the script with the speaker tracks.', 'Mia 叫了 Leo 的名字，Qwen 却把这句分给了 Leo。他接着又回答了自己。对照教材原文和角色分轨。'],
    practice: ['I used Coze to process multiple textbook editions. In this public rebuild, I designed a voice studio that keeps the edition, script and speaker together from import to audio export.', '我用 Coze 处理多版本教材。公开重建时，我设计了配音工作室，让教材版本、台词和角色从导入到音频导出始终对应。'],
    action: ['Play a dialogue', '试听对白'],
    alt: ['Mia and Leo have separate tracks above the five-line script and per-speaker voice controls.', 'Mia 和 Leo 的分轨、五句台词和各自的声线设置。'],
    question: ['Two textbooks, one lesson title. Which script gets recorded?', '两套教材用了同一个课名，录音时怎样避免串稿？'],
    role: ['I used Coze to build a workflow that took in different editions of school textbooks. For this portfolio I designed a new editing and audio workflow using fictional lessons. The speaker routing and speech generation are my public redesign.', '实习中，我使用 Coze 搭建接收多版本教材的工作流。这次我用虚构的课文重新设计听力编辑和音频生成流程，其中角色分流与语音合成是为公开版新做的设计。'],
    decision: ['A title is a poor identifier. I keep the edition, unit and source text attached to a lesson. Editors can check the dialogue and speaker turns before spending time generating audio.', '课名不能唯一定位一节课。我保留教材版本、单元和来源文本，让编辑在生成音频前先核对正文与角色轮次。'],
    steps: [
      ['Keep both editions', '保留版本信息', 'I kept same-title lessons with different content and removed a repeated fragment from the same source.', '同名但内容不同的课文都保留，只去掉同一来源里重复的片段。'],
      ['Flag an incomplete script', '拦住缺稿', 'I separated teacher instructions from dialogue and gave incomplete material a review queue.', '把教师指令从对话中分离。缺少正文的材料进入待补录队列。'],
      ['Route by speaker', '按角色分流', 'I added per-speaker previews and a recording export with subtitles, so the editor can check the final pacing.', '增加角色试听、录音和字幕导出，编辑可以检查成品的换人节奏。']
    ],
    proof: ['Play At the library in Harbor 7. Mia and Leo arrange to meet after class. Switch to Meadow 7 and the same title now opens Jo and Pat’s conversation about a bird guide. Preview a line, adjust a speaker’s voice and speed, then generate the full recording, separate tracks and subtitles.', '在 Harbor 7 里连播 At the library，Mia 和 Leo 约放学后见面。切换到 Meadow 7，同名课文里 Jo 向 Pat 借鸟类图鉴。点编号试听单句，调整角色声线和语速，再生成整课录音、角色分轨和字幕。']
  },
  {
    id: 'talent-match', repo: 'Talent-Match', title: 'Talent Match', test: 'test_agent', flagship: false,
    field: ['Recruiting agent', '招聘辅助 Agent'],
    focus: ['Résumé evidence', '简历证据核对'],
    highlight: ["Who maintained the weekly SQL report? See how Qwen missed documented work and credited a writer for a colleague’s report.", "谁在维护 SQL 周报？看 Qwen 怎样漏掉本人做过的工作，又把同事的经历写进推荐稿。"],
    practice: ['I helped recruiters at a home robotics company match résumés to business roles. My public recruiting agent links each recommendation and interview question to a candidate’s own words.', '我协助家用机器人公司的招聘团队匹配职能岗简历。公开版招聘 Agent 把推荐理由和面试追问关联到候选人简历中的原句。'],
    action: ['Compare résumés', '对照简历'],
    alt: ['Three fictional résumés with the relevant verbs highlighted, evidence labels and different interview questions.', '三份模拟简历并排显示原句、高亮动词、证据状态和面试追问。'],
    question: ['Does “helped a colleague maintain a weekly SQL report” show ownership?', '写着「协助同事维护 SQL 周报」，就代表能独立维护 SQL 报表吗？'],
    role: ['I helped a recruiting team match résumés to open roles. In my public rebuild I wrote fictional job descriptions and résumés to test how much a recruiter can safely infer from a single line.', '我协助招聘团队做岗位与候选人简历匹配。公开重建时，我编写了虚构的岗位说明和简历，用同一条要求检验一行经历到底能支持多强的结论。'],
    decision: ['I show the words behind each recommendation. A missing detail becomes an interview question, and the recruiter can correct an evidence label and regenerate the brief. The hiring decision stays with the team.', '推荐理由要能回到简历原句。信息不足时生成面试追问，招聘人员可以修正证据标签、重新生成简报。录用决定由团队作出。'],
    steps: [
      ['Break down the role', '拆解岗位要求', 'I turned each requirement into a separate question that a reviewer can check against the résumé.', '把岗位条件拆成可逐条对照简历的问题。'],
      ['Distinguish the verbs', '判断动作强度', 'I checked what “handled”, “maintained independently” and “helped” said about ownership, even when all three résumés mentioned the report.', '同样提到周报，也要分清「负责」「独立维护」和「协助」各自能证明什么。'],
      ['Make a correction visible', '让修订可追溯', 'I kept the supporting quote, the reviewer’s note and the revision history alongside the regenerated brief.', '重新生成推荐简报时，保留引用原句、复核理由和修改历史。']
    ],
    proof: ['Select Operations Analyst Intern and the requirement to own weekly SQL reporting. C01 handled the report, C02 maintained it independently and C03 helped a colleague. Only C02 explicitly states independent ownership. Compare the follow-up questions, check a quote in context and regenerate the brief after human review.', '选择运营分析实习生的「独立维护 SQL 周报」要求。C01 写「负责」，C02 写「独立维护」，C03 写「协助」。只有 C02 明确写出了独立维护的经历。对比三人的面试追问，点回原句核实，人工复核后再生成推荐简报。']
  }
];
