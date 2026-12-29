// The public exercises use fictional data or public reading notes.
const work = [
  {
    id: 'ai-qa-lab', repo: 'AI-QA-Lab', title: 'AI QA Lab', test: 'test_scenario', flagship: true,
    field: ['Multilingual QA', '多语种质检'],
    focus: ['Release review', '上线评审'],
    highlight: ['Retry eight Spanish timeouts. Only six results have a human review of the same text.', '只补跑西班牙语的 8 张超时图稿。结果全部返回，仍有 2 张缺少同版人审。'],
    practice: ['I checked delivery volumes across 11 languages and traced disagreements to the translation each reviewer saw.', '我核对了 11 个语种的交付量，逐条追查模型与人工判定出现分歧时各自看到的译文。'],
    action: ['Retry Spanish', '补跑西语'],
    alt: ['A six-language coverage grid with eight Spanish timeouts next to the Chinese and Spanish versions of a sign.', '六语种覆盖矩阵中西班牙语有 8 张超时，旁边展示一张中西双语图稿。'],
    question: ['Would you ship a model with 89.7% reviewer agreement?', '人机一致率有 89.7%，能发布新模型吗？'],
    role: ['I ran multilingual evaluations and traced disagreements back to individual translations. When a reviewer saw a newer revision than the model, even a perfectly calculated score could describe a disagreement that never happened.', '我参与多语种评测，逐条定位模型与人工的分歧，复核看板的统计口径。如果人审看的是修订稿，模型判断的是原稿，把两次结果算在一起就可能制造一场不存在的分歧。'],
    decision: ['I compare independent judgments on the same revision and show coverage alongside agreement. An appeal can change whether a delivery goes ahead. The original evaluation must survive that decision.', '我把同一版材料上的独立判定配成一对，同时展示覆盖情况和一致率。申诉可以改变一单能否继续交付，原始人机判定要保留，方便日后复盘。'],
    steps: [
      ['Expose the gap', '让缺口可见', 'My first public prototype showed what disappeared when a request timed out. The next question was which language had gone missing.', '第一版公开原型展示了超时样本如何退出统计。再往下问，就要能查出少了哪个语种。'],
      ['Compare like with like', '对齐比较对象', 'The prototype already let me filter by language and compare both models on shared signs. I added retries by language and a history of the judgments before and after each edit.', '在原型已有的语种筛选和共同样本比较基础上，加入按语种补跑和修订前后判定追溯。'],
      ['Keep the original verdict', '保留原判', 'I separated a sign’s review history from the outcome of the whole submission. Accepting EN-01 leaves the original disagreement visible.', '把单张图稿的评审历史与整单验收拆开。即使 EN-01 申诉通过并完成验收，最初的分歧也能查到。']
    ],
    proof: ['Model B agreed with reviewers on 26 of 29 comparable signs. Model A agreed on 23 of those same 29. The missing language changes the release decision. In the coverage grid, select Spanish and retry B. Six of eight returned signs have matching reviews, bringing the shared sample to 35. Inspect the other two before deciding whether to release.', '共同样本中，模型 B 与人审一致的有 26 张，A 有 23 张，分母都是 29。打开语种覆盖矩阵，选中西班牙语，只补跑 B 的 8 张超时图稿。6 张能配上同版人审，共同样本增至 35 张。发布前还要检查另外 2 张。']
  },
  {
    id: 'delivery-flow', repo: 'Delivery-Flow', title: 'Delivery Flow', test: 'test_domain', flagship: true,
    field: ['Video delivery', '视频交付'],
    focus: ['Six-stage pipeline', '六环节交付追踪'],
    highlight: ['Follow one video through six stages. Catch a left–right error in the storyboard and see when the supplier can bill for it.', '沿六个节点追踪一条视频。对照分镜找出左右错译，复验后再查何时能计入供应商对账。'],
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
    proof: ['In the annotation queue, open DF-0001. The second frame shows the star on the left, while the caption says “right”. Submit the corrected line. The score moves from 2/3 to 2/2 because that line is awaiting review. Recheck it to reach 3/3, send the clip and accept it as the client. Only then does the payable count rise by one.', '在标注队列打开 DF-0001。第二帧里纸星放进左格，译文却写成了右格。提交修订后，正确率从 2/3 变成 2/2，因为改过的那一行正在等待复验。复验到 3/3 后，送交客户并完成验收，可对账量才增加一条。']
  },
  {
    id: 'cost-intelligence', repo: 'Cost-Intelligence', title: 'Cost Intelligence', test: 'test_chat', flagship: true,
    field: ['Cost analysis', '成本分析'],
    focus: ['Variance analysis', '预算偏差归因'],
    highlight: ['Reconcile a $15,000 project overrun with an $8,300 monthly gap. Ask “Why?” and open the ledger rows behind the answer.', '从单项超支 15,000 美元追到整月净超 8,300 美元。接着问「为什么」，回查对应账目。'],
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
    proof: ['In October, the other projects came in $6,700 under forecast in total. The variance chart shows how that offset part of the $15,000 overrun at Seabreeze Subtitles. Ask which project is most over budget, then ask “Why?” and open the source rows. Staffing stayed at 15 full-time equivalents while external labor cost per person-month rose from $2,000 to $2,400. I would check the rate agreement before confirming a cause.', '10 月，海风字幕超预测 15,000 美元，其余项目合计低于预测 6,700 美元。偏差拆解图解释了两者怎样抵消。点「哪个项目超预算最多？」，追问「为什么？」再查底表。外包投入同为 15 个全职当量，人月成本从 2,000 美元升至 2,400 美元。我会核对计价约定后再确认原因。']
  },
  {
    id: 'paper-radar', repo: 'Paper-Radar', title: 'Paper Radar', test: 'test_brief', flagship: true,
    field: ['Research agent', '论文研究 Agent'],
    focus: ['Research agent', '论文研究 Agent'],
    highlight: ['Get a personal shortlist. Switch readers, compare cited passages across papers and export the brief.', '根据研究问题和个人偏好选文。切换三方视角，跨篇核对证据，再导出带出处的简报。'],
    practice: ['I built an agent that found papers on human data collection and sent a daily digest. Later I added personalized recommendations and follow-up questions for AI quality reviewers.', '我搭建了自动检索人类数据采集论文、每日推送简报的 Agent，后来在 AI 质检场景加入个性化推荐与连续追问。'],
    action: ['Run the agent', '体验研究 Agent'],
    alt: ['Paper Radar with a research question, reader selection, a ranked brief and controls to compare evidence and follow up.', 'Paper Radar 的研究任务、阅读视角、入选论文和跨篇提问入口。'],
    question: ['What can one paper tell a collector, a processor and a data buyer?', '同一篇论文，采集方、处理方和需求方能各自用来做什么？'],
    role: ['I built an agent that searched conference and journal publications on human data collection and sent a daily digest to the team. I wrote the analysis around three decisions. Which scenes should we capture? Which labels need another check? What could a customer use as an acceptance criterion?', '我搭建了论文检索和每日推送 Agent，自动筛选会议和期刊中与人类数据采集相关的研究。我按三方的实际决策拆解论文。采集方接下来补拍什么场景？处理方要复核哪些标注？需求方能把哪些指标写进验收标准？'],
    decision: ['A team can share a source while each reader needs a different next step. I kept the evidence fixed when the reader changes. Personal feedback affects only that reader’s recommendations. A follow-up should take the reader back to the passage that supports the answer.', '同一份研究可以支持不同的下一步行动。我把文献证据和角色建议分开，切换角色时保留同一段证据。个人反馈只调整自己的推荐顺序。追问具体数字时，读者可以点回出处，核对它究竟衡量了什么。'],
    steps: [
      ['Build the daily digest', '从自动检索到三方日报', 'I connected paper discovery to daily delivery and wrote separate guidance for collection, processing and acceptance.', '把论文检索接到每日推送，分别给出采集、处理和验收建议。'],
      ['Personalize the shortlist', '让个人反馈影响选文', 'In a later AI quality project, I added topic subscriptions, feedback and follow-ups on individual papers. In the demo, a reader can undo a rating and return to each paper’s own discussion.', '后来在 AI 质检场景加入主题订阅、个人反馈和单篇连续追问。公开版可以撤销反馈，每篇论文单独保留对话。'],
      ['Compare the evidence', '公开版新增跨篇核对', 'I added a comparison that asks up to three papers the same question. Each paper gets its own excerpt or a notice that evidence is missing. The comparison can travel with the exported Markdown brief.', '我在公开版新增了跨篇提问。对最多三篇入选论文逐篇检索同一问题，分别展示摘句或标出证据不足，再把对照结果一起导出为 Markdown。']
    ],
    proof: ['Select Embodied AI. The agent shortlists Ego4D and RT-2. Switch from Data collector to Data buyer, then open Compare evidence and choose Limitations. Check each passage before exporting the brief. The demo searches bilingual notes and your imports with local rules. Role suggestions are prewritten. The local app also supports live arXiv updates and an optional model for single-paper questions.', '选「具身智能」，Agent 会筛出 Ego4D 和 RT-2。把视角从「数据采集方」切到「数据需求方」，在「跨篇提问」选「研究局限」，回看每篇的高亮段落，再导出简报。在线版按规则检索双语导读和个人导入的材料，角色建议为预写内容。本机版可联网更新 arXiv，也可为单篇问答配置模型。']
  },
  {
    id: 'listening-lab', repo: 'Listening-Lab', title: 'Listening Lab', test: 'test_pipeline', flagship: false,
    field: ['Voice studio', '听力配音工作室'],
    focus: ['Speaker routing', '多角色语音分流'],
    highlight: ['Switch between two textbooks with the same lesson title. Play each speaker’s lines and export separate audio tracks with subtitles.', '同名课文切换教材，台词和角色跟着切换。逐句试听后，导出整课录音、角色分轨和字幕。'],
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
    highlight: ['Compare “handled”, “independently” and “helped” against one job requirement. Turn each evidence gap into an interview question.', '把三份简历放在同一条岗位要求下，对照「负责」「独立维护」「协助」，让 Agent 针对证据缺口生成面试追问。'],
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
