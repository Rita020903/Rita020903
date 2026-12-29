# Rita Guo · AI 产品与数据产品

[English](https://github.com/Rita020903/Rita020903#readme) · 中文 · [个人网站](https://rita020903.github.io/Rita020903/?lang=zh) · [精简简历](https://rita020903.github.io/Rita020903/?lang=zh#resume)

我在西交利物浦大学学习数据科学。我做过论文研究 Agent，也为团队开发工具，帮助他们决定模型何时上线、数据能否验收、哪些账目需要复查。

## 旗舰项目

| 项目案例 | 我在实习中负责的工作 | 公开版亮点 |
| --- | --- | --- |
| [**AI QA Lab**](https://rita020903.github.io/Rita020903/?lang=zh#ai-qa-lab) | 我核对 **11 个语种**的交付量和人机分歧。团队人工处理占比**下降约 20 个百分点**。 | 人机一致率有 89.7%，为什么还有一个语种不宜上线？ [补跑西语 ↗](https://rita020903.github.io/AI-QA-Lab/?lang=zh&tour=1) |
| [**Delivery Flow**](https://rita020903.github.io/Rita020903/?lang=zh#delivery-flow) | 我独立开发采集和标注两套看板的前后端，项目涉及 **2 家供应商、约 300 名标注人员**。 | 从分镜发现左右错译，沿六个节点跟踪返修、复验和对账。 [追踪 DF-0001 ↗](https://rita020903.github.io/Delivery-Flow/?lang=zh&tour=1) |
| [**Cost Intelligence**](https://rita020903.github.io/Rita020903/?lang=zh#cost-intelligence) | 我独立开发成本看板 v0 至 v2，覆盖 **20 个项目**，后续核对 **35 组独立汇总数**。 | 追查单项超支 15,000 美元、全月只超 8,300 美元的原因，连续追问并查底表。 [追查偏差 ↗](https://rita020903.github.io/Cost-Intelligence/?lang=zh&tour=1) |
| [**Paper Radar**](https://rita020903.github.io/Rita020903/?lang=zh#paper-radar) | 我搭建了面向采集、处理和需求三方的**论文日报 Agent**，后来又做了个性化推荐和连续追问。 | 输入研究问题，切换三方视角，跨篇核对证据并导出个性化简报。 [体验研究 Agent ↗](https://rita020903.github.io/Paper-Radar/?lang=zh&tour=1) |

## 更多作品

[**Listening Lab**](https://rita020903.github.io/Rita020903/?lang=zh#listening-lab)　同名课文切换教材，台词和角色跟着切换。逐句试听后，导出整课录音、角色分轨和字幕。 [试听对白 ↗](https://rita020903.github.io/Listening-Lab/?lang=zh&tour=1)

[**Talent Match**](https://rita020903.github.io/Rita020903/?lang=zh#talent-match)　把三份简历放在同一条岗位要求下，对照「负责」「独立维护」「协助」，让 Agent 针对证据缺口生成面试追问。 [对照简历 ↗](https://rita020903.github.io/Talent-Match/?lang=zh&tour=1)

六个双语演示均由我用模拟数据或公开研究独立重建，实习中的实际数据已匿名汇总。每个项目有独立仓库。刷新网页会重置样例，使用 Python 3.10 及以上版本在本机运行可保存工作。

## 六个产品决策

### 01 · [AI QA Lab](https://github.com/Rita020903/AI-QA-Lab/blob/main/README.zh-CN.md) — 多语种质检

**人机一致率有 89.7%，能发布新模型吗？**

我核对了**约 11.7 万个案例**的交付量。按同一口径比较，团队人工处理占比**下降约 20 个百分点**，放行质量另行抽检。复核中我发现按单一原因筛选却出现全部拒绝图稿的问题，修正后逐一核对列表和导出，确认只返回指定原因的样本。

<details>
<summary>查看界面、设计取舍和操作示例</summary>

[![六语种覆盖矩阵中西班牙语有 8 张超时，旁边展示一张中西双语图稿。](https://rita020903.github.io/AI-QA-Lab/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/AI-QA-Lab/?lang=zh)

1. **让缺口可见**　第一版公开原型展示了超时样本如何退出统计。再往下问，就要能查出少了哪个语种。
2. **对齐比较对象**　在原型已有的语种筛选和共同样本比较基础上，加入按语种补跑和修订前后判定追溯。
3. **保留原判**　把单张图稿的评审历史与整单验收拆开。即使 EN-01 申诉通过并完成验收，最初的分歧也能查到。

共同样本中，模型 B 与人审一致的有 26 张，A 有 23 张，分母都是 29。打开语种覆盖矩阵，选中西班牙语，只补跑 B 的 8 张超时图稿。6 张能配上同版人审，共同样本增至 35 张。发布前还要检查另外 2 张。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#ai-qa-lab) · [在线体验](https://rita020903.github.io/AI-QA-Lab/?lang=zh) · [项目源码](https://github.com/Rita020903/AI-QA-Lab/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/AI-QA-Lab/blob/main/tests/test_scenario.py)

### 02 · [Delivery Flow](https://github.com/Rita020903/Delivery-Flow/blob/main/README.zh-CN.md) — 视频交付

**改完一条译文，正确率变成 100%，可以对账了吗？**

供应商负责标注团队的日常管理。我对照采集和标注速率与剩余时间，追查卡住的单条记录，跟进模型错译的修订与复验。团队和供应商可以按同一份场景进度表核对工作量。

<details>
<summary>查看界面、设计取舍和操作示例</summary>

[![六个交付节点、标注队列和 DF-0001 的三帧分镜。](https://rita020903.github.io/Delivery-Flow/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/Delivery-Flow/?lang=zh)

1. **定位卡点**　拆开采集与标注进度。场景落后时，能继续追到具体流转节点和记录。
2. **追踪错译**　持续跟进批次间反复出现的翻译问题。修订可以改善本批交付，要判断模型是否进步，还要在同一组案例上复测。
3. **核对可结算量**　按场景同步表格，方便供应商核对进度。公开版增加了结算条件，一条视频通过客户验收后只计一次。

在标注队列打开 DF-0001。第二帧里纸星放进左格，译文却写成了右格。提交修订后，正确率从 2/3 变成 2/2，因为改过的那一行正在等待复验。复验到 3/3 后，送交客户并完成验收，可对账量才增加一条。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#delivery-flow) · [在线体验](https://rita020903.github.io/Delivery-Flow/?lang=zh) · [项目源码](https://github.com/Rita020903/Delivery-Flow/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/Delivery-Flow/blob/main/tests/test_domain.py)

### 03 · [Cost Intelligence](https://github.com/Rita020903/Cost-Intelligence/blob/main/README.zh-CN.md) — 成本分析

**单项目超出预测 1.5 万美元，全月为什么只超了 8,300 美元？**

账单未到时，我保留预测并把实际成本标为待补。分析人员可以先核查是否缺账，再判断是否节省了预算。分摊复核中，我逐月核对了金额和人数，所核月份均与来源合计一致。

<details>
<summary>查看界面、设计取舍和操作示例</summary>

[![偏差图展示单项超支、其他项目抵消额和全月净偏差，右侧可直接追问。](https://rita020903.github.io/Cost-Intelligence/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/Cost-Intelligence/?lang=zh)

1. **先能对上账**　用双语筛选和人力、机器费用下钻，把汇总数字还原到具体账目。
2. **再解释差异**　拆开人员规模与单位成本变化。没有业务事件佐证时，归因保留为待核查线索。
3. **让追问沿用条件**　短追问沿用项目和指标。公开版可以从回答打开对应账目，再带着同一组筛选条件回到看板。

10 月，海风字幕超预测 15,000 美元，其余项目合计低于预测 6,700 美元。偏差拆解图解释了两者怎样抵消。点「哪个项目超预算最多？」，追问「为什么？」再查底表。外包投入同为 15 个全职当量，人月成本从 2,000 美元升至 2,400 美元。我会核对计价约定后再确认原因。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#cost-intelligence) · [在线体验](https://rita020903.github.io/Cost-Intelligence/?lang=zh) · [项目源码](https://github.com/Rita020903/Cost-Intelligence/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/Cost-Intelligence/blob/main/tests/test_chat.py)

### 04 · [Paper Radar](https://github.com/Rita020903/Paper-Radar/blob/main/README.zh-CN.md) — 论文研究 Agent

**同一篇论文，采集方、处理方和需求方能各自用来做什么？**

我搭建了论文检索和每日推送 Agent，自动筛选会议和期刊中与人类数据采集相关的研究。我按三方的实际决策拆解论文。采集方接下来补拍什么场景？处理方要复核哪些标注？需求方能把哪些指标写进验收标准？

同一份研究可以支持不同的下一步行动。我把文献证据和角色建议分开，切换角色时保留同一段证据。个人反馈只调整自己的推荐顺序。追问具体数字时，读者可以点回出处，核对它究竟衡量了什么。

<details>
<summary>查看界面、设计取舍和操作示例</summary>

[![Paper Radar 的研究任务、阅读视角、入选论文和跨篇提问入口。](https://rita020903.github.io/Paper-Radar/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/Paper-Radar/?lang=zh)

1. **从自动检索到三方日报**　把论文检索接到每日推送，分别给出采集、处理和验收建议。
2. **让个人反馈影响选文**　后来在 AI 质检场景加入主题订阅、个人反馈和单篇连续追问。公开版可以撤销反馈，每篇论文单独保留对话。
3. **公开版新增跨篇核对**　我在公开版新增了跨篇提问。对最多三篇入选论文逐篇检索同一问题，分别展示摘句或标出证据不足，再把对照结果一起导出为 Markdown。

选「具身智能」，Agent 会筛出 Ego4D 和 RT-2。把视角从「数据采集方」切到「数据需求方」，在「跨篇提问」选「研究局限」，回看每篇的高亮段落，再导出简报。在线版按规则检索双语导读和个人导入的材料，角色建议为预写内容。本机版可联网更新 arXiv，也可为单篇问答配置模型。

单篇追问可以试试 CheckList。先问「主要发现是什么？」，再问「具体数字呢？」点回导读可以核实，13.5 和 5.8 指两组平均编写的测试项数。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#paper-radar) · [在线体验](https://rita020903.github.io/Paper-Radar/?lang=zh) · [项目源码](https://github.com/Rita020903/Paper-Radar/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/Paper-Radar/blob/main/tests/test_brief.py)

### 05 · [Listening Lab](https://github.com/Rita020903/Listening-Lab/blob/main/README.zh-CN.md) — 听力配音工作室

**两套教材用了同一个课名，录音时怎样避免串稿？**

实习中，我使用 Coze 搭建接收多版本教材的工作流。这次我用虚构的课文重新设计听力编辑和音频生成流程，其中角色分流与语音合成是为公开版新做的设计。

课名不能唯一定位一节课。我保留教材版本、单元和来源文本，让编辑在生成音频前先核对正文与角色轮次。

<details>
<summary>查看界面、设计取舍和操作示例</summary>

[![Mia 和 Leo 的分轨、五句台词和各自的声线设置。](https://rita020903.github.io/Listening-Lab/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/Listening-Lab/?lang=zh)

1. **保留版本信息**　同名但内容不同的课文都保留，只去掉同一来源里重复的片段。
2. **拦住缺稿**　把教师指令从对话中分离。缺少正文的材料进入待补录队列。
3. **按角色分流**　增加角色试听、录音和字幕导出，编辑可以检查成品的换人节奏。

在 Harbor 7 里连播 At the library，Mia 和 Leo 约放学后见面。切换到 Meadow 7，同名课文里 Jo 向 Pat 借鸟类图鉴。点编号试听单句，调整角色声线和语速，再生成整课录音、角色分轨和字幕。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#listening-lab) · [在线体验](https://rita020903.github.io/Listening-Lab/?lang=zh) · [项目源码](https://github.com/Rita020903/Listening-Lab/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/Listening-Lab/blob/main/tests/test_pipeline.py)

### 06 · [Talent Match](https://github.com/Rita020903/Talent-Match/blob/main/README.zh-CN.md) — 招聘辅助 Agent

**写着「协助同事维护 SQL 周报」，就代表能独立维护 SQL 报表吗？**

我协助招聘团队做岗位与候选人简历匹配。公开重建时，我编写了虚构的岗位说明和简历，用同一条要求检验一行经历到底能支持多强的结论。

推荐理由要能回到简历原句。信息不足时生成面试追问，招聘人员可以修正证据标签、重新生成简报。录用决定由团队作出。

<details>
<summary>查看界面、设计取舍和操作示例</summary>

[![三份模拟简历并排显示原句、高亮动词、证据状态和面试追问。](https://rita020903.github.io/Talent-Match/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/Talent-Match/?lang=zh)

1. **拆解岗位要求**　把岗位条件拆成可逐条对照简历的问题。
2. **判断动作强度**　同样提到周报，也要分清「负责」「独立维护」和「协助」各自能证明什么。
3. **让修订可追溯**　重新生成推荐简报时，保留引用原句、复核理由和修改历史。

选择运营分析实习生的「独立维护 SQL 周报」要求。C01 写「负责」，C02 写「独立维护」，C03 写「协助」。只有 C02 明确写出了独立维护的经历。对比三人的面试追问，点回原句核实，人工复核后再生成推荐简报。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#talent-match) · [在线体验](https://rita020903.github.io/Talent-Match/?lang=zh) · [项目源码](https://github.com/Rita020903/Talent-Match/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/Talent-Match/blob/main/tests/test_agent.py)

## 团队项目

[U Use](https://github.com/Rita020903/U-Use) 是团队合作开发的校园交易平台，支持买卖、租赁与交换。[重构分支](https://github.com/Rita020903/U-Use/tree/refactor/marketplace-product) 展示了从发布、预订到交接、归还的过程。
