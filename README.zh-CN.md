# Rita Guo · AI 产品与数据产品

[English](https://github.com/Rita020903/Rita020903#readme) · 中文 · [个人网站](https://rita020903.github.io/Rita020903/?lang=zh) · [精简简历](https://rita020903.github.io/Rita020903/?lang=zh#resume)

我在西交利物浦大学学习数据科学。我做产品时，通常先找出使用者眼下要做的决定。模型能发吗？这批数据能验收吗？要解释这笔费用，还缺哪条证据？

## 实习项目成果

| 项目 | 我负责的工作 | 结果与范围 |
| --- | --- | --- |
| [AI QA Lab](https://rita020903.github.io/Rita020903/?lang=zh#ai-qa-lab) | 核对 **11 个语种**的交付量，逐条追查人机分歧。 | 按同一口径比较，团队人工处理占比**下降约 20 个百分点**。 |
| [Delivery Flow](https://rita020903.github.io/Rita020903/?lang=zh#delivery-flow) | 独立开发采集、标注两套看板的前后端，从场景下钻到单条记录。 | 支持团队定位交付卡点。项目涉及 **2 家供应商、约 300 名标注人员**。 |
| [Cost Intelligence](https://rita020903.github.io/Rita020903/?lang=zh#cost-intelligence) | 独立完成成本看板 v0 至 v2，覆盖 **20 个项目**。 | 后续一次对账核查了 **35 组独立汇总数**，分摊后各月金额与人数均与来源合计一致。 |

实习数字已匿名处理。六个演示均由我用虚构数据或公开材料独立重建。下文的演示问题和试验结果来自各自的示例工作区。

## 从一个问题开始

**AI 产品方向**可以先看 [AI QA Lab](https://rita020903.github.io/AI-QA-Lab/?lang=zh&tour=1) 和 [Paper Radar](https://rita020903.github.io/Paper-Radar/?lang=zh&tour=1)。先找出一致率漏掉的样本，再沿着一条数字结论回到导读原文。

**数据产品方向**可以从 [Delivery Flow](https://rita020903.github.io/Delivery-Flow/?lang=zh&tour=1) 和 [Cost Intelligence](https://rita020903.github.io/Cost-Intelligence/?lang=zh&tour=1) 开始。追一条视频从返修到验收，再核对单个项目的偏差怎样影响整月总额。

| 项目与源码 | 可以亲手验证的问题 | 导览 |
| --- | --- | --- |
| [AI QA Lab](https://github.com/Rita020903/AI-QA-Lab/blob/main/README.zh-CN.md) | 人机一致率有 89.7%，能发布新模型吗？ | [一分钟导览](https://rita020903.github.io/AI-QA-Lab/?lang=zh&tour=1) |
| [Delivery Flow](https://github.com/Rita020903/Delivery-Flow/blob/main/README.zh-CN.md) | 改完一条译文，正确率变成 100%，可以对账了吗？ | [一分钟导览](https://rita020903.github.io/Delivery-Flow/?lang=zh&tour=1) |
| [Cost Intelligence](https://github.com/Rita020903/Cost-Intelligence/blob/main/README.zh-CN.md) | 单项目超出预测 1.5 万美元，全月为什么只超了 8,300 美元？ | [一分钟导览](https://rita020903.github.io/Cost-Intelligence/?lang=zh&tour=1) |
| [Paper Radar](https://github.com/Rita020903/Paper-Radar/blob/main/README.zh-CN.md) | 同一篇论文，采集、处理和需求方分别要看什么？ | [一分钟导览](https://rita020903.github.io/Paper-Radar/?lang=zh&tour=1) |
| [Listening Lab](https://github.com/Rita020903/Listening-Lab/blob/main/README.zh-CN.md) | 两套教材用了同一个课名，录音时怎样避免串稿？ | [一分钟导览](https://rita020903.github.io/Listening-Lab/?lang=zh&tour=1) |
| [Talent Match](https://github.com/Rita020903/Talent-Match/blob/main/README.zh-CN.md) | 写着「协助同事维护 SQL 周报」，就代表能独立维护 SQL 报表吗？ | [一分钟导览](https://rita020903.github.io/Talent-Match/?lang=zh&tour=1) |

演示都支持中英切换，刷新页面会重置示例工作区。想长期保存记录，可以单独下载任一项目，在 Python 3.10 或更高版本下运行 `python3 run.py`。每个仓库都有独立的使用说明与测试。

## 六次产品取舍

### 01 · AI QA Lab — 多语种评测

我核对了**约 11.7 万个案例**的交付量。复核人选中某个失败原因后，点进明细曾经会看到所有未通过的图片。我核对修正后的列表和导出，确认两处只显示对应样本。判断放行质量时，我们另看放行后的抽检结果。

**模拟案例**　人机一致率有 89.7%，能发布新模型吗？

<details>
<summary>迭代经过与验证方法</summary>

1. **让缺口可见**　第一版公开原型展示了超时样本如何退出统计。再往下问，就要能查出少了哪个语种。
2. **对齐比较对象**　在原型已有的语种筛选和共同样本比较基础上，加入按语种补跑和修订前后判定追溯。
3. **保留原判**　把单张图稿的评审历史与整单验收拆开。即使 EN-01 申诉通过并完成验收，最初的分歧也能查到。

打开「人机对齐」。A 的一致数为 33/41，B 为 26/29。只看双方可比的 29 张，A 为 23/29，B 为 26/29。但 B 的 8 张西语图稿全部超时。补跑后 8 张全部返回，其中 6 张有人审，共同样本从 29 增至 35 张。剩余两张还要补齐人审。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#ai-qa-lab) · [在线体验](https://rita020903.github.io/AI-QA-Lab/?lang=zh) · [项目源码](https://github.com/Rita020903/AI-QA-Lab/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/AI-QA-Lab/blob/main/tests/test_scenario.py)

### 02 · Delivery Flow — 数据交付

供应商负责标注团队的日常管理。我把各节点速率与剩余时间对照，追查流转卡点，跟进模型错译的修订与复验。团队和供应商可以用同一份场景进度表核对工作量。

**模拟案例**　改完一条译文，正确率变成 100%，可以对账了吗？

<details>
<summary>迭代经过与验证方法</summary>

1. **定位卡点**　拆开采集与标注进度。场景落后时，能继续追到具体流转节点和记录。
2. **追踪错译**　持续跟进批次间反复出现的翻译问题。修订可以改善本批交付，要判断模型是否进步，还要在同一组案例上复测。
3. **核对可结算量**　按场景同步表格，方便供应商核对进度。公开版增加了结算条件，一条视频通过客户验收后只计一次。

打开 DF-0001，修正左右方向并提交修订。初审是 2/3，改完变成 2/2，因为改动的那一行还在等待复验。复验到 3/3 后，继续送交客户并完成验收，可对账量才会增加一条。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#delivery-flow) · [在线体验](https://rita020903.github.io/Delivery-Flow/?lang=zh) · [项目源码](https://github.com/Rita020903/Delivery-Flow/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/Delivery-Flow/blob/main/tests/test_domain.py)

### 03 · Cost Intelligence — 成本分析

我把成本看板和连续追问接到底表。遇到账单未到的项目，保留预测并标出实际成本待补，方便复核人先确认是否缺账，再判断有没有节省预算。

**模拟案例**　单项目超出预测 1.5 万美元，全月为什么只超了 8,300 美元？

<details>
<summary>迭代经过与验证方法</summary>

1. **先能对上账**　用双语筛选和人力、机器费用下钻，把汇总数字还原到具体账目。
2. **再解释差异**　拆开人员规模与单位成本变化。没有业务事件佐证时，归因保留为待核查线索。
3. **让追问沿用条件**　短追问沿用项目和指标。公开版可以从回答打开对应账目，再带着同一组筛选条件回到看板。

先问「哪个项目超预算最多」，再问「为什么」「CPH 呢」「上月呢」。10 月海风字幕超预测 15,000 美元，其他项目合计抵消 6,700 美元。外包投入同为 15 个全职当量，外包人月成本从 2,000 美元升至 2,400 美元。我会再查计价约定，确认原因。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#cost-intelligence) · [在线体验](https://rita020903.github.io/Cost-Intelligence/?lang=zh) · [项目源码](https://github.com/Rita020903/Cost-Intelligence/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/Cost-Intelligence/blob/main/tests/test_chat.py)

### 04 · Paper Radar — 研究助手

**同一篇论文，采集、处理和需求方分别要看什么？**

我先搭建面向人类数据采集的论文检索与每日推送助手，从采集方、处理方和需求方三个视角拆解论文。后来在质检场景中，我又做了个性化推荐和围绕单篇论文的追问。

团队需要一份共同的阅读清单。我的反馈只应影响自己的排序。遇到数字追问，回答还得让我回到解释这个数字的原文位置。

<details>
<summary>迭代经过与验证方法</summary>

1. **从三方决策出发**　最初的日报把论文结论分别落到采集选择、处理检查和验收问题上。
2. **引入个人偏好**　第二个场景加入主题订阅和个人反馈。公开版让每次反馈即时影响推荐，方便观察变化。
3. **给追问找出处**　把问题绑定到当前文章，处理跨语言检索。公开演示把回答链接到导读中的对应段落。

评价一篇文章并查看个人排序。打开 CheckList，先问「主要发现是什么？」，再问「具体数字呢？」沿引用回看 13.5 和 5.8 的单位，两者都是平均编写的测试项数，读成发现的缺陷数就改变了论文的含义。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#paper-radar) · [在线体验](https://rita020903.github.io/Paper-Radar/?lang=zh) · [项目源码](https://github.com/Rita020903/Paper-Radar/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/Paper-Radar/blob/main/tests/test_qa.py)

### 05 · Listening Lab — 听力工作流

**两套教材用了同一个课名，录音时怎样避免串稿？**

实习中，我使用 Coze 搭建接收多版本教材的工作流。这次我用虚构的课文重新设计听力编辑和音频生成流程，其中角色分流与语音合成是为公开版新做的设计。

课名不能唯一定位一节课。我保留教材版本、单元和来源文本，让编辑在生成音频前先核对正文与角色轮次。

<details>
<summary>迭代经过与验证方法</summary>

1. **保留版本信息**　同名但内容不同的课文都保留，只去掉同一来源里重复的片段。
2. **拦住缺稿**　把教师指令从对话中分离。缺少正文的材料进入待补录队列。
3. **按角色分流**　增加角色试听、录音和字幕导出，编辑可以检查成品的换人节奏。

对照 Harbor 7 和 Meadow 7 的 At the library，一篇约放学见面，另一篇借鸟类图鉴。9 段材料中有 1 段重复、7 课可生成，还有 1 课待补录。在「质量检查」补齐 The missing notebook，确认保存后试听 Eli 和 Rae 两个角色。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#listening-lab) · [在线体验](https://rita020903.github.io/Listening-Lab/?lang=zh) · [项目源码](https://github.com/Rita020903/Listening-Lab/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/Listening-Lab/blob/main/tests/test_extract.py)

### 06 · Talent Match — 招聘工具

**写着「协助同事维护 SQL 周报」，就代表能独立维护 SQL 报表吗？**

我协助招聘团队做岗位与候选人简历匹配。公开重建时，我编写了虚构的岗位说明和简历，用同一条要求检验一行经历到底能支持多强的结论。

推荐理由要能回到简历原句。信息不足时生成面试追问，招聘人员可以修正证据标签、重新生成简报。录用决定由团队作出。

<details>
<summary>迭代经过与验证方法</summary>

1. **拆解岗位要求**　把岗位条件拆成可逐条对照简历的问题。
2. **判断动作强度**　同样包含报表关键词，也要区分提过、协助和独立负责。
3. **让修订可追溯**　重新生成推荐简报时，保留引用原句、复核理由和修改历史。

选择运营分析实习生（J01），对比 C01、C02 和 C03。只有 C02 明确写了独立维护 SQL 周报。对 C03，我会追问具体写了哪一段，出错时谁负责处理。打开推荐简报，沿引用核对原句。

</details>

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#talent-match) · [在线体验](https://rita020903.github.io/Talent-Match/?lang=zh) · [项目源码](https://github.com/Rita020903/Talent-Match/blob/main/README.zh-CN.md) · [相关测试](https://github.com/Rita020903/Talent-Match/blob/main/tests/test_engine.py)

## 团队项目

[U Use](https://github.com/Rita020903/U-Use) 是团队合作开发的校园交易平台，支持买卖、租赁与交换。[重构分支](https://github.com/Rita020903/U-Use/tree/refactor/marketplace-product) 展示了从发布、预订到交接、归还的过程。
