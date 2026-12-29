// The figures in these stories come from the six public demos.
const work = [
  {
    id: 'ai-qa-lab', repo: 'AI-QA-Lab', title: 'AI QA Lab', test: 'test_scenario',
    field: ['Multilingual evaluation', '多语种评测'],
    question: ['Would you ship a model with 89.7% reviewer agreement?', '人机一致率有 89.7%，能发布新模型吗？'],
    role: ['I ran multilingual evaluations and traced disagreements back to individual translations. When a reviewer saw a newer revision than the model, even a perfectly calculated score could describe a disagreement that never happened.', '我参与多语种评测，逐条定位模型与人工的分歧，复核看板的统计口径。如果人审看的是修订稿，模型判断的是原稿，把两次结果算在一起就可能制造一场不存在的分歧。'],
    decision: ['I compare independent judgments on the same revision and show coverage alongside agreement. An appeal can change whether a delivery goes ahead. The original evaluation must survive that decision.', '我把同一版材料上的独立判定配成一对，同时展示覆盖情况和一致率。申诉可以改变一单能否继续交付，原始人机判定要保留，方便日后复盘。'],
    steps: [
      ['Expose the gap', '让缺口可见', 'My first public prototype showed what disappeared when a request timed out. The next question was which language had gone missing.', '第一版公开原型展示了超时样本如何退出统计。再往下问，就要能查出少了哪个语种。'],
      ['Compare like with like', '对齐比较对象', 'The prototype already let me filter by language and compare both models on shared signs. I added retries by language and a history of the judgments before and after each edit.', '在原型已有的语种筛选和共同样本比较基础上，加入按语种补跑和修订前后判定追溯。'],
      ['Keep the original verdict', '保留原判', 'I separated a sign’s review history from the outcome of the whole submission. Accepting EN-01 leaves the original disagreement visible.', '把单张图稿的评审历史与整单验收拆开。即使 EN-01 申诉通过并完成验收，最初的分歧也能查到。']
    ],
    proof: ['In Alignment, A agrees on 33 of 41 comparable signs and B on 26 of 29. On the same 29 signs, A agrees on 23 and B on 26. All eight Spanish requests to B timed out. I would retry Spanish and fill the missing reviews before recommending a multilingual release.', '打开「人机对齐」。A 的一致数为 33/41，B 为 26/29。只看双方可比的 29 张，A 为 23/29，B 为 26/29。但 B 的 8 张西语图稿全部超时。我会先补跑西语、补齐人审，再判断是否适合全语种发布。']
  },
  {
    id: 'delivery-flow', repo: 'Delivery-Flow', title: 'Delivery Flow', test: 'test_domain',
    field: ['Data operations', '数据交付'],
    question: ['A corrected video scores 100%. Is it ready for payment?', '改完一条译文，正确率变成 100%，可以对账了吗？'],
    role: ['I independently built the frontend and backend for collection and annotation dashboards with AI-assisted coding. I tracked delivery speed and deadline risk down to individual items, and followed translation errors through correction and recheck.', '我用 AI 辅助编程，独立开发采集和标注两套看板的前后端。从交付速率和剩余时间判断延期风险，下钻到单条数据定位阻塞，持续跟进模型错译的修订和复验。'],
    decision: ['In the public version, clients accept videos, reviewers check lines and suppliers reconcile by scene. I kept these units separate so that editing one line could never silently clear an entire video for payment.', '在公开版中，客户按视频验收，质检按行核对，供应商按场景对账。三个环节看的单位不同，所以我把它们拆开，避免一次改稿就把整条视频计入结算。'],
    steps: [
      ['Find the bottleneck', '定位卡点', 'I separated capture from annotation so a scene falling behind could be traced to a specific handoff and record.', '拆开采集与标注进度。场景落后时，能继续追到具体流转节点和记录。'],
      ['Follow the error', '追踪错译', 'I followed recurring translation issues across batches. One corrected delivery tells me what was fixed. Model gains need a repeat evaluation on the same cases.', '持续跟进批次间反复出现的翻译问题。修订可以改善本批交付，要判断模型是否进步，还要在同一组案例上复测。'],
      ['Reconcile accepted work', '核对可结算量', 'Scene-level spreadsheet sync helped suppliers check completion. In my rebuild, the client’s acceptance unlocks reconciliation exactly once.', '按场景同步表格，方便供应商核对进度。公开版增加了结算条件，一条视频通过客户验收后只计一次。']
    ],
    proof: ['Open DF-0001, fix the reversed direction and submit the revision. The score moves from 2/3 to 2/2 because the edited line is awaiting review. Recheck it to reach 3/3. Send the video and accept it as the client to see one new item eligible for reconciliation.', '打开 DF-0001，修正左右方向并提交修订。初审是 2/3，改完变成 2/2，因为改动的那一行还在等待复验。复验到 3/3 后，继续送交客户并完成验收，可对账量才会增加一条。']
  },
  {
    id: 'cost-intelligence', repo: 'Cost-Intelligence', title: 'Cost Intelligence', test: 'test_chat',
    field: ['Cost analytics', '成本分析'],
    question: ['How can one project run $15,000 over when the month is only $8,300 over?', '单项目超出预测 1.5 万美元，全月为什么只超了 8,300 美元？'],
    role: ['I was the sole developer of the cost dashboard from v0 through v2. I built the data views, budget monitoring, variance analysis and follow-up queries. My main usability test was whether a reader could trace a number back to the same month, project and cost category.', '我独立完成成本看板 v0 至 v2 的开发，涵盖数据展示、预算监控、异常归因和连续追问。验收时我会从一个数字反查，确认页面、问答与明细里的月份、项目和费用类别一致。'],
    decision: ['A project can spend more than last month and still come in under forecast. I separated those comparisons, kept missing invoices visible and made reviewers supply evidence before confirming a cause.', '项目可能比上月多花了钱，却仍低于本月预测。我把环比和预测偏差分开，账单未到时保留缺数提示。公开版里，复核人还要提供依据才能确认原因。'],
    steps: [
      ['Start with the ledger', '先能对上账', 'I built bilingual filters and drill-downs for labor and machine costs so the total could be reconciled with individual rows.', '用双语筛选和人力、机器费用下钻，把汇总数字还原到具体账目。'],
      ['Investigate the variance', '再解释差异', 'I separated changes in staffing from changes in unit cost. A missing business event leaves a possible explanation open for review.', '拆开人员规模与单位成本变化。没有业务事件佐证时，归因保留为待核查线索。'],
      ['Keep the question in context', '让追问沿用条件', 'I carried the project and metric into short follow-ups. In the public version, a reader can open the source rows behind each answer and return to the dashboard with that scope.', '短追问沿用项目和指标。公开版可以从回答打开对应账目，再带着同一组筛选条件回到看板。']
    ],
    proof: ['Ask which project is most over budget, then ask “Why?”, “What about CPH?” and “Last month?”. In October, Seabreeze Subtitles ran $15,000 over forecast. Other projects offset $6,700. Its external labor cost rose from $2,000 to $2,400 per FTE-month with staffing steady at 15 FTEs. I would check the rate agreement before naming a cause.', '先问「哪个项目超预算最多」，再问「为什么」「CPH 呢」「上月呢」。10 月海风字幕超预测 15,000 美元，其他项目合计抵消 6,700 美元。外包投入同为 15 个全职当量，外包人月成本从 2,000 美元升至 2,400 美元。我会再查计价约定，确认原因。']
  },
  {
    id: 'paper-radar', repo: 'Paper-Radar', title: 'Paper Radar', test: 'test_qa',
    field: ['Research agent', '研究助手'],
    question: ['How should the same paper read differently for three teams?', '同一篇论文，采集、处理和需求方分别要看什么？'],
    role: ['I built a daily paper digest on human data collection. I wrote the analysis from three perspectives, covering what to capture, how to process it and what a buyer could verify. In a later QA project I worked on personal recommendations and follow-up questions.', '我先搭建面向人类数据采集的论文检索与每日推送助手，从采集方、处理方和需求方三个视角拆解论文。后来在质检场景中，我又做了个性化推荐和围绕单篇论文的追问。'],
    decision: ['A shared reading list gives teammates a common reference. Personal feedback should change my queue without quietly changing theirs. A numerical answer should take me back to the passage that defines the number.', '团队需要一份共同的阅读清单。我的反馈只应影响自己的排序。遇到数字追问，回答还得让我回到解释这个数字的原文位置。'],
    steps: [
      ['Design for three readers', '从三方决策出发', 'The first digest translated a research result into a collection choice, a processing check and an acceptance question.', '最初的日报把论文结论分别落到采集选择、处理检查和验收问题上。'],
      ['Learn individual preferences', '引入个人偏好', 'In a second setting I added topic subscriptions and reader feedback. The public demo makes the effect of each rating immediate.', '第二个场景加入主题订阅和个人反馈。公开版让每次反馈即时影响推荐，方便观察变化。'],
      ['Verify a follow-up', '给追问找出处', 'I tied questions to the selected paper and worked through cross-language retrieval. The demo links each answer to a passage in the reading notes.', '把问题绑定到当前文章，处理跨语言检索。公开演示把回答链接到导读中的对应段落。']
    ],
    proof: ['Rate a paper and inspect your ranking. Open CheckList, ask “What are the main findings?” and follow up with “What numbers support this?” Follow the citation to see what 13.5 and 5.8 count. Both are averages of tests written, so treating them as defects found would change the claim.', '评价一篇文章并查看个人排序。打开 CheckList，先问「主要发现是什么？」，再问「具体数字呢？」沿引用回看 13.5 和 5.8 的单位，两者都是平均编写的测试项数，读成发现的缺陷数就改变了论文的含义。']
  },
  {
    id: 'listening-lab', repo: 'Listening-Lab', title: 'Listening Lab', test: 'test_extract',
    field: ['Audio workflow', '听力工作流'],
    question: ['Two textbooks, one lesson title. Which script gets recorded?', '两套教材用了同一个课名，录音时怎样避免串稿？'],
    role: ['I used Coze to build a workflow that took in different editions of school textbooks. For this portfolio I designed a new editing and audio workflow using fictional lessons. The speaker routing and speech generation are my public redesign.', '实习中，我使用 Coze 搭建接收多版本教材的工作流。这次我用虚构的课文重新设计听力编辑和音频生成流程，其中角色分流与语音合成是为公开版新做的设计。'],
    decision: ['A title is a poor identifier. I keep the edition, unit and source text attached to a lesson. Editors can check the dialogue and speaker turns before spending time generating audio.', '课名不能唯一定位一节课。我保留教材版本、单元和来源文本，让编辑在生成音频前先核对正文与角色轮次。'],
    steps: [
      ['Keep both editions', '保留版本信息', 'I kept same-title lessons with different content and removed a repeated fragment from the same source.', '同名但内容不同的课文都保留，只去掉同一来源里重复的片段。'],
      ['Flag an incomplete script', '拦住缺稿', 'I separated teacher instructions from dialogue and gave incomplete material a review queue.', '把教师指令从对话中分离。缺少正文的材料进入待补录队列。'],
      ['Route by speaker', '按角色分流', 'I added per-speaker previews and a recording export with subtitles, so the editor can check the final pacing.', '增加角色试听、录音和字幕导出，编辑可以检查成品的换人节奏。']
    ],
    proof: ['Compare At the library in Harbor 7 and Meadow 7. One conversation is about meeting after class and the other about borrowing a bird guide. Nine fragments yield seven ready lessons, one incomplete script and one duplicate. Complete The missing notebook in Quality checks, confirm and save it, then preview Eli and Rae.', '对照 Harbor 7 和 Meadow 7 的 At the library，一篇约放学见面，另一篇借鸟类图鉴。9 段材料中有 1 段重复、7 课可生成，还有 1 课待补录。在「质量检查」补齐 The missing notebook，确认保存后试听 Eli 和 Rae 两个角色。']
  },
  {
    id: 'talent-match', repo: 'Talent-Match', title: 'Talent Match', test: 'test_engine',
    field: ['Recruiting tools', '招聘工具'],
    question: ['Does “helped a colleague maintain a weekly SQL report” show ownership?', '写着「协助同事维护 SQL 周报」，就代表能独立维护 SQL 报表吗？'],
    role: ['I helped a recruiting team match résumés to open roles. In my public rebuild I wrote fictional job descriptions and résumés to test how much a recruiter can safely infer from a single line.', '我协助招聘团队做岗位与候选人简历匹配。公开重建时，我编写了虚构的岗位说明和简历，用同一条要求检验一行经历到底能支持多强的结论。'],
    decision: ['I show the words behind each recommendation. A missing detail becomes an interview question, and the recruiter can correct an evidence label and regenerate the brief. The hiring decision stays with the team.', '推荐理由要能回到简历原句。信息不足时生成面试追问，招聘人员可以修正证据标签、重新生成简报。录用决定由团队作出。'],
    steps: [
      ['Break down the role', '拆解岗位要求', 'I turned each requirement into a separate question that a reviewer can check against the résumé.', '把岗位条件拆成可逐条对照简历的问题。'],
      ['Distinguish the verbs', '判断动作强度', 'I gave “mentioned”, “assisted” and “maintained independently” different interpretations even when the same keywords appeared.', '同样包含报表关键词，也要区分提过、协助和独立负责。'],
      ['Make a correction visible', '让修订可追溯', 'I kept the supporting quote, the reviewer’s note and the revision history alongside the regenerated brief.', '重新生成推荐简报时，保留引用原句、复核理由和修改历史。']
    ],
    proof: ['Choose Operations Analyst Intern (J01) and compare C01, C02 and C03. Only C02 explicitly describes independent maintenance of a weekly SQL report. For C03, I would ask which parts they wrote and who handled failures. Open a brief and follow a citation to verify it.', '选择运营分析实习生（J01），对比 C01、C02 和 C03。只有 C02 明确写了独立维护 SQL 周报。对 C03，我会追问具体写了哪一段，出错时谁负责处理。打开推荐简报，沿引用核对原句。']
  }
];
