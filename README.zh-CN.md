# Rita Guo · AI 产品与数据产品

[English](https://github.com/Rita020903/Rita020903/#readme) · 中文 · [个人网站](https://rita020903.github.io/Rita020903/?lang=zh) · [项目概览](https://rita020903.github.io/Rita020903/?lang=zh#resume) · [评测与实验](https://rita020903.github.io/Rita020903/?lang=zh#evaluations)

我在西交利物浦大学学习数据科学，做研究 Agent 和数据产品，从梳理业务问题到独立开发应用。

[**AI 产品 ↗**](https://rita020903.github.io/Rita020903/?lang=zh#ai-products)　Paper Radar → AI QA Lab<br>
[**数据产品 ↗**](https://rita020903.github.io/Rita020903/?lang=zh#data-products)　Cost Intelligence → Delivery Flow

## 旗舰项目

[**AI QA Lab**](https://rita020903.github.io/Rita020903/?lang=zh#ai-qa-lab)　我核对了 **11 个语种、约 11.7 万个案例**的交付量。团队人工处理占比下降**约 20 个百分点**。 [看 Qwen 的 144 条判定 ↗](https://rita020903.github.io/AI-QA-Lab/docs/study.html?lang=zh#ES-03-2-B) · [补跑西语 ↗](https://rita020903.github.io/AI-QA-Lab/?lang=zh&tour=1) · [源码](https://github.com/Rita020903/AI-QA-Lab/blob/main/README.zh-CN.md)

[**Delivery Flow**](https://rita020903.github.io/Rita020903/?lang=zh#delivery-flow)　我独立开发采集和标注两套看板，项目涉及 **2 家供应商、约 300 名标注人员**。 [Qwen 漏报实测](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/delivery-flow) · [追踪 DF-0001 ↗](https://rita020903.github.io/Delivery-Flow/?lang=zh&tour=1) · [源码](https://github.com/Rita020903/Delivery-Flow/blob/main/README.zh-CN.md)

[**Cost Intelligence**](https://rita020903.github.io/Rita020903/?lang=zh#cost-intelligence)　我独立开发 v0 至 v2，覆盖 **20 个项目**，后续核对 **35 组独立汇总数**。 [Qwen 追问实测](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/cost-intelligence) · [追查偏差 ↗](https://rita020903.github.io/Cost-Intelligence/?lang=zh&tour=1) · [源码](https://github.com/Rita020903/Cost-Intelligence/blob/main/README.zh-CN.md)

[**Paper Radar**](https://rita020903.github.io/Rita020903/?lang=zh#paper-radar)　我把论文日报做成了研究 Agent。**个性化推荐**会随阅读反馈调整，读者可以对同一篇论文**连续追问**，点击引文核对摘要原句。 [实时检索 ↗](https://rita020903.github.io/Paper-Radar/?lang=zh&mission=live) · [Qwen 本机实测 · 5/8](https://github.com/Rita020903/Paper-Radar/blob/main/docs/model-evaluation.md) · [源码](https://github.com/Rita020903/Paper-Radar/blob/main/README.zh-CN.md)

## 更多作品

[**Listening Lab**](https://rita020903.github.io/Rita020903/?lang=zh#listening-lab)　核对漏读的台词，切换教材版本，按角色导出录音。 [Qwen 实测](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/listening-lab) · [试听对白 ↗](https://rita020903.github.io/Listening-Lab/?lang=zh&tour=1) · [源码](https://github.com/Rita020903/Listening-Lab/blob/main/README.zh-CN.md)

[**Talent Match**](https://rita020903.github.io/Rita020903/?lang=zh#talent-match)　把候选人的实际贡献与同事的职责分开核对，再生成推荐理由。 [Qwen 实测](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/talent-match) · [对照简历 ↗](https://rita020903.github.io/Talent-Match/?lang=zh&tour=1) · [源码](https://github.com/Rita020903/Talent-Match/blob/main/README.zh-CN.md)

我用模拟数据或公开研究独立重建了六个演示。实习数字均已匿名汇总。每个项目可独立运行，支持中英文，刷新后在线样例会重置。

## 评测与实验

**90.2% 的一致率掩盖了什么？** 我在本机用 Qwen2.5-1.5B-Instruct 评测六语种模拟译文。常规样例中与同版模拟人审一致 37/41，全部放行也能达到 35/41。把 72 对正误译文拆开测试，模型**漏放了 56 条错译**，包括全部条件变化和信息遗漏。我会保留人工放行。[查看分歧](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/ai-qa-lab) · [试试盲审](https://rita020903.github.io/AI-QA-Lab/docs/study.html?lang=zh&mode=blind)

**零漏报的代价是什么？** 我在本机给 Qwen 出了 24 道模拟交付预警题。模型漏掉 2 个预计缺口，还发出 10 次误报。把程序算好的待办和产能给它，24 题全部报警。两轮都只答对 **12/24**。看板用程序触发预警，让复核人检查具体卡点。[查看两次漏报](https://rita020903.github.io/Delivery-Flow/docs/study.html?lang=zh&group=risk&result=missed) · [对照实验](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/delivery-flow)

**「上月呢？」** Qwen 答对了 10 月的 23,500 美元，追问上月却答 UNKNOWN。开新对话写明项目和月份后，它答对了 18,100。我用模拟账本在本机测了 40 道中文题，严格通过 **5/40**，其中追问 **2/12**。独立重问单计 **3/12**。看板用程序计算并显示查账范围。[回放这段对话](https://rita020903.github.io/Cost-Intelligence/docs/study.html?lang=zh#H16) · [查看评分](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/cost-intelligence)

**Mia 的声音去哪了？** 两版录音都有相同的四句台词，时长只差 **11 毫秒**。Qwen 把 Mia 的台词交给 Leo，下一句又由 Leo 自己回应。我用 24 页模拟教材实测，模型选中 **61/73** 句应读台词，单独测试角色时答对 **65/73** 句。[对照两版分轨](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=zh#H05) · [追查漏读](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=zh&result=missed#M04)

**谁在维护 SQL 周报？** 本机 Qwen 首轮把 44 条虚构履历判断全部标为有据，答对 **22/44**。改写提示后，同题复测答对 **40/44**，却漏掉两条有据经历，其中一条把 Excel 日报和 SQL 周报写在一起。我会把待核实的原句留给招聘人员追问。[查看两条漏判](https://rita020903.github.io/Talent-Match/docs/study.html?lang=zh&group=screen&result=reverse_missed) · [对比两轮结果](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/talent-match)

**研究助手什么时候该说「不知道」？** 我在本机用 8 道固定题评测 Qwen2.5-1.5B-Instruct，模型通过 5 道。两道切换上文的追问都答对了。我又用中英文各问了一次导读中没写的标注预算。模型两次都尝试作答，应用均拦截，两题都记为模型未通过。[查看四类题的结果](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/paper-radar)

当论文不满足年份条件，或一句「它的成本」可能指多个项目时，产品该怎样回答？ [查看改进前后的对照](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/paper-radar/checks) · [复跑用例](https://github.com/Rita020903/Rita020903/blob/main/EVALUATIONS.md)

### 六个产品决策

<details>
<summary><strong>AI QA Lab</strong> · 人机一致率有 89.7%，能发布新模型吗？</summary>

**Qwen 本机实测**　西语译文保留了车票，却漏掉了护照。模型两版都判通过。另有一人复核了四条英文，三条与模型有分歧，其中两条模型与预设参照一致。我把三方原判并列保留。[逐条看人工复核](https://rita020903.github.io/AI-QA-Lab/docs/study.html?lang=zh&mode=review) · [模型评测报告](https://github.com/Rita020903/AI-QA-Lab/blob/main/docs/model-evaluation.md)

**模拟 A/B 评审**　上线前我会暂缓全量放行，补齐人审，另查英语误杀与漏放。申诉通过可以改变交付结果，原始人机分歧仍应留在评测里。

[![六语种覆盖矩阵中西班牙语有 8 张超时，旁边展示一张中西双语图稿。](https://rita020903.github.io/AI-QA-Lab/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/AI-QA-Lab/?lang=zh&tour=1)

补跑西班牙语前，B 有 26/29 张与模拟人审一致。补跑新增 6 张可比图稿，B 的一致率变成 32/35，即 91.4%。两次的样本不同。单看同一组 5 张英语图稿，A 有 4 张与人工一致，B 只有 3 张。检查 EN-01 和 EN-02，记录放行还需要哪些证据。

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#ai-qa-lab) · [复测示例](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/ai-qa-lab) · [测试代码](https://github.com/Rita020903/AI-QA-Lab/blob/main/tests/test_release.py)

</details>

<details>
<summary><strong>Delivery Flow</strong> · 改完一条译文，正确率变成 100%，可以对账了吗？</summary>

供应商负责日常人员管理。我独立开发两套看板的前后端，跨批次跟踪错译，并按场景同步完成量用于对账。

**本机 Qwen 实测。** 48 道中文主测严格通过 20 道，进度 2/12，预警 12/24，归因 6/12。3 天内要交 9 条视频，按全团队速率能交 12 条，只算本组则不足 1 条。模型两次都放行。[对比产能范围](https://rita020903.github.io/Delivery-Flow/docs/study.html?lang=zh#R16) · [评测报告](https://github.com/Rita020903/Delivery-Flow/blob/main/docs/model-evaluation.md#中文)

[![六个交付节点、标注队列和 DF-0001 的三帧分镜。](https://rita020903.github.io/Delivery-Flow/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/Delivery-Flow/?lang=zh&tour=1)

DF-0001 的纸星在左格，译文却写了右格。修订后该行待复验，正确率从 2/3 变成 2/2。只有通过客户验收，可对账量才增加一条。再看首批交期，比较按本批近期速率和按全局近期速率推算的缺口。

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#delivery-flow) · [复测示例](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/delivery-flow) · [测试代码](https://github.com/Rita020903/Delivery-Flow/blob/main/tests/test_domain.py)

</details>

<details>
<summary><strong>Cost Intelligence</strong> · 单项目超出预测 1.5 万美元，全月为什么只超了 8,300 美元？</summary>

账单未到时，我把实际金额标成待补，避免误报节省。后续对账中，所查月份分摊前后的金额和人数合计一致。

**本机实测。** 模型在 14 道有据可查的题上答 UNKNOWN，11 次报错数字，另有 10 条格式不合规。机器费明确为零时，它说不知道。另一题缺机器费时，它却把小计报成完整总额。[检查缺数](https://rita020903.github.io/Cost-Intelligence/docs/study.html?lang=zh#C07) · [评测报告](https://github.com/Rita020903/Cost-Intelligence/blob/main/docs/model-evaluation.md#中文)

[![偏差图展示单项超支、其他项目抵消额和全月净偏差，右侧可直接追问。](https://rita020903.github.io/Cost-Intelligence/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/Cost-Intelligence/?lang=zh&tour=1)

海风字幕高于预测 15,000 美元，其余项目净抵消 6,700 美元。问「哪个项目超预算最多？」再问「它的 CPH 呢？」。打开底表，外包投入同为 15 个全职当量，人力费用从 30,000 美元升至 36,000 美元。我会核对计价约定，再判断涨价是否来自加急工作。

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#cost-intelligence) · [复测示例](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/cost-intelligence) · [测试代码](https://github.com/Rita020903/Cost-Intelligence/blob/main/tests/test_scope.py)

</details>

<details>
<summary><strong>Paper Radar</strong> · 哪篇论文会排到前面？哪句原文能支持回答？</summary>

我先为数据采集方、处理方和需求方搭建论文日报，后来在 AI 质检场景加入主题订阅和单篇对话。公开版可以[免登录实时检索 arXiv](https://rita020903.github.io/Paper-Radar/?lang=zh&mission=live)，也可以[对照两期模拟日报](https://rita020903.github.io/Paper-Radar/?lang=zh&tour=1&mission=digest)。

[![Paper Radar 的研究任务、阅读视角、入选论文和跨篇提问入口。](https://rita020903.github.io/Paper-Radar/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/Paper-Radar/?lang=zh&mission=live)

1. **个性化推荐**　搜索 `robotics`，给第一篇点「少看这类」，看看哪篇排到了前面。撤销反馈，再对照推荐顺序。
2. **连续追问**　点「追问这篇」，先选「主要发现」，接着问「具体数字呢？」。点击引文可以回到摘要核对。在线版在浏览器里检索原句，刷新后反馈和对话会重置。
3. **真实模型评测**　我在本机单独测试了 Qwen，8 道固定题通过 **5 道**，其中两道切换上文的追问都答对了。这组小样本无法推算线上准确率。

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#paper-radar) · [模型评测报告](https://github.com/Rita020903/Paper-Radar/blob/main/docs/model-evaluation.md) · [逐题结果](https://github.com/Rita020903/Paper-Radar/blob/main/docs/qwen-local.json) · [Agent 测试](https://github.com/Rita020903/Paper-Radar/blob/main/tests/test_agent.py)

</details>

<details>
<summary><strong>Listening Lab</strong> · 两套教材用了同一个课名，录音时怎样避免串稿？</summary>

我用 Coze 处理多版本教材。公开版重新设计了台词编辑、语音分流和音频生成，使用虚构的课文。

**从文稿到录音。** 我用本机语音引擎分别合成参考稿和 Qwen 生成的文稿。模型稿的 22 份录音全部通过文件检查，只有 **4 份**的台词和角色与参考稿完全一致。其中一段独白只有「Listen again」进入了录音，另外两句的角色栏都填了行号。遇到无效角色，我会先让编辑核对再合成。[回放这段独白](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=zh#O02)

[![Mia 和 Leo 的分轨、五句台词和各自的声线设置。](https://rita020903.github.io/Listening-Lab/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/Listening-Lab/?lang=zh&tour=1)

在 Harbor 7 里连播 At the library，Mia 和 Leo 约放学后见面。切换到 Meadow 7，同名课文里 Jo 向 Pat 借鸟类图鉴。点编号试听单句，调整角色声线和语速，再生成整课录音、角色分轨和字幕。

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#listening-lab) · [评测报告](https://github.com/Rita020903/Listening-Lab/blob/main/docs/model-evaluation.md#中文) · [应用回归测试](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/listening-lab/checks) · [测试代码](https://github.com/Rita020903/Listening-Lab/blob/main/tests/test_pipeline.py)

</details>

<details>
<summary><strong>Talent Match</strong> · 写着「协助同事维护 SQL 周报」，就代表能独立维护 SQL 报表吗？</summary>

我曾协助招聘团队做岗位匹配。公开版用虚构履历测试证据强度，并把不确定的经历变成追问。由招聘人员做最终判断。

**模型推荐稿。** 一份简历写明本人只做图表美化，模型却说本人独立维护 SQL 周报。12 份稿件中，2 份理由有据，8 份至少有一个可用追问，没有一份按要求单列逐字引文。引文由脚本核对，语义由 AI 辅助复核。[回看原话](https://rita020903.github.io/Talent-Match/docs/study.html?lang=zh#G12) · [评分方法](https://github.com/Rita020903/Talent-Match/blob/main/docs/model-evaluation.md#中文)

[![三份模拟简历并排显示原句、高亮动词、证据状态和面试追问。](https://rita020903.github.io/Talent-Match/docs/screenshots/demo-zh-CN.jpg)](https://rita020903.github.io/Talent-Match/?lang=zh&tour=1)

选择运营分析实习生的「独立维护 SQL 周报」要求。C01 写「负责」，C02 写「独立维护」，C03 写「协助」。只有 C02 明确写出了独立维护的经历。对比三人的面试追问，点回原句核实，人工复核后再生成推荐简报。

[案例详解](https://rita020903.github.io/Rita020903/?lang=zh#talent-match) · [复测示例](https://rita020903.github.io/Rita020903/?lang=zh#evaluations/talent-match) · [测试代码](https://github.com/Rita020903/Talent-Match/blob/main/tests/test_agent.py)

</details>

## 团队项目

[U Use](https://github.com/Rita020903/U-Use/tree/refactor/marketplace-product) 是团队合作开发的校园交易平台，支持买卖、租赁与交换。链接指向重构分支。
