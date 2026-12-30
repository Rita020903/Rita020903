# Product evaluations · 产品评测

[Interactive cases](https://rita020903.github.io/Rita020903/#evaluations) · [中文交互案例](https://rita020903.github.io/Rita020903/?lang=zh#evaluations) · [Run the checks](evaluate.py)

## Six product decisions · 六项产品对照

I replayed fixed inputs on the public apps. Each row has its own unit and baseline. The reports link to examples and runnable checks. The local Qwen results below come from earlier model runs. No model was retrained or rescored for these application comparisons.

六项对照复用模拟案例或公开资料。每个项目单独定义基线和判断单位，结果只用于检查产品行为。扩展题也参与了开发，尚无独立用户盲测。各项目报告中保留了原题、复跑方法和已知局限。

| Report · 报告 | Comparison · 对照 | What still matters · 代价或边界 |
| --- | --- | --- |
| [AI QA Lab](https://github.com/Rita020903/AI-QA-Lab/blob/main/docs/product-evaluation.md) | Pilot policy · 试点决策 3/8 → 8/8 | With 32 reviews, missed conditions and omissions fell from 9 to 4. 固定 32 个复核名额并假设人工能纠错，其他类型多漏 4 条，总漏错 39 → 38。 |
| [Delivery Flow](https://github.com/Rita020903/Delivery-Flow/blob/main/docs/product-evaluation.md) | B-02 shortage · 第二批缺口 32 → 32 → 8 | Original, first batch +2 days, all batches +2 days. 60 个模拟周中，固定与滚动速率均漏报 1 次，分别误报 3 和 4 次。 |
| [Cost Intelligence](https://github.com/Rita020903/Cost-Intelligence/blob/main/docs/product-evaluation.md) | Bilingual follow-ups and ledger checks · 双语追问及账本 7/16 → 16/16 | Missing rows require a separate roster. 少报一个项目，超支 8,300 美元会看似节省 6,700 美元。 |
| [Paper Radar](https://github.com/Rita020903/Paper-Radar/blob/main/docs/product-evaluation.md) | Three-turn dialogues · 完整三轮追问 0/4 → 4/4 | Preferences and scripted feedback lifted first-pick relevance from 4/16 to 8/16 to 16/16. 轮换 8 篇模拟摘要，反馈未增加前三篇总命中。 |
| [Listening Lab](https://github.com/Rita020903/Listening-Lab/blob/main/docs/product-evaluation.md) | Incorrect automatic approvals · 36 页错误放行 5 → 0 | Pages requiring review rose from 10 to 12. 校验台词、顺序和角色，音质另行试听。 |
| [Talent Match](https://github.com/Rita020903/Talent-Match/blob/main/docs/product-evaluation.md) | Evidence decisions · 原题 33/44 → 44/44 | Additional development cases rose from 15/24 to 21/24. 仍有 3 条有据职责未识别，须核对原文。 |

Run `python3 -B evaluate_product.py` from an individual repository to reproduce its check. See each report for the baseline source. Some checks read a saved earlier run, while others execute both policies. No API key is required.

在各仓库根目录执行 `python3 -B evaluate_product.py`。部分对照使用已保存的旧版输出，另一些直接运行两种策略。下面保留早期跨项目回归和独立模型研究的口径。

## Earlier cross-project checks · 早期跨项目回归

**What changed?** I replayed 14 fixed inputs against the public rebuilds. Seven met the acceptance criteria before the fixes, and all 14 did afterward. Nine additional checks exercise the new QA and delivery decisions. These are targeted regressions with known expected outcomes. They do not estimate production accuracy, user satisfaction or internship impact. All records are fictional or based on public reading notes.

**怎样读这些数字？** 同一组 14 个输入在修改前通过 7 个，修改后通过 14 个。质检和交付另有 9 项新增场景检查，没有可比的旧版成绩。样本是针对具体失效方式选取的，包含对照组和相近问法，未做随机抽样。以下结果只覆盖公开重建版。

| Product | Baseline | Current | Acceptance criterion · 验收标准 |
| --- | --- | --- | --- |
| [Paper Radar](https://github.com/Rita020903/Paper-Radar/blob/main/tests/test_agent.py) | 2/4 | 4/4 | P1–P4. The preset finds Ego4D and RT-2. Both languages exclude older work for “after 2025”. The cost question has no supporting quote. 具身智能预设、双语年份约束和缺证提示。 |
| [Cost Intelligence](https://github.com/Rita020903/Cost-Intelligence/blob/main/tests/test_scope.py) | 2/4 | 4/4 | C1–C4. Preserve the leading project's CPH or clarify an ambiguous request. Both project-list wordings return both names. 追问保留项目或主动澄清，两种列表问法都列出超预算项目。 |
| [Talent Match](https://github.com/Rita020903/Talent-Match/blob/main/tests/test_boundaries.py) | 2/4 | 4/4 | T1–T4. Preserve a direct claim while withholding credit for a colleague’s work or SQL used on a different task. 直接证据要同时对应本人、动作和工具，标点变化不能改变事实。 |
| [Listening Lab](https://github.com/Rita020903/Listening-Lab/blob/main/tests/test_boundaries.py) | 1/2 | 2/2 | L1–L2. Preserve an ordinary sentence and either retain the ambiguous line or require review. 普通台词不丢失，歧义句保留或触发复核。 |
| [AI QA Lab](https://github.com/Rita020903/AI-QA-Lab/blob/main/tests/test_release.py) | New | 5/5 | Preserve the reviewed sample, reject stale decisions, constrain pilots and test the sample retry and the in-memory API. 保留评审依据，防止过期决策，验证试点范围和补跑。 |
| [Delivery Flow](https://github.com/Rita020903/Delivery-Flow/blob/main/tests/test_capacity.py) | New | 4/4 | Compare capacity, daily targets and extensions, handle missing history, preserve dates. 对比共享与筛选产能，检查缺历史和顺延边界，确保模拟不写回。 |

### AI QA Lab · Local model evaluation / 本机模型评测

I ran Qwen2.5-1.5B-Instruct (4-bit) on 144 synthetic translations in six languages. Each prompt contained a single Chinese source and candidate translation. The model saw no alternative or label. 仅评测图稿中的文字，不涉及图像识别、公司样本或工作台模拟模型 A/B。下列样本互有重叠，分别报告。

| Scope · 范围 | Result · 结果 | Interpretation · 解读 |
| --- | --- | --- |
| Regular simulated reviews / 常规同版模拟人审 | 37/41 matched | Always passing would score 35/41. 6 条应拒中只拦下 2 条。 |
| Targeted simulated reviews / 专项同版模拟人审 | 14/20 matched | Always passing would score 13/20. 7 条应拒中只拦下 1 条。 |
| Matched translations / 正误译文对照 | 88/144 matched · 16/72 pairs fully correct | All 72 faithful translations passed, along with 56 flawed ones. 8 条条件变化和 6 条信息遗漏全部漏放。 |
| Rule order / 交换提示规则顺序 | 4/144 changed | I kept the original result as primary. 相同输入仅换两句规则的顺序，另有 4 条改判。 |
| One reviewer / 匿名人工复核 | 1/4 matched | Four English items, with a possible example-order effect. 题面带示例，可能影响选择。三处分歧未仲裁。 |

A high share of faithful translations can mask missed errors. I would keep manual sign-off and test omissions and conditions on unseen, independently labeled examples. 这组结果不能推算线上表现或给语种能力排名。下一轮优先复核并列清单、条件与方向。

[Explore disagreements](https://rita020903.github.io/AI-QA-Lab/docs/study.html?lang=en) · [三方对照](https://rita020903.github.io/AI-QA-Lab/docs/study.html?lang=zh&mode=review) · [Report and reproduction / 评测与复算](https://github.com/Rita020903/AI-QA-Lab/blob/main/docs/model-evaluation.md) · [Individual predictions / 逐题记录](https://github.com/Rita020903/AI-QA-Lab/blob/main/docs/qwen-local.json)

### Delivery Flow · Local model evaluation / 本机模型评测

[Replay both misses](https://rita020903.github.io/Delivery-Flow/docs/study.html?lang=en&group=risk&result=missed) · [查看误报](https://rita020903.github.io/Delivery-Flow/docs/study.html?lang=zh&group=risk&result=false_alarm) · [Full report / 完整报告](https://github.com/Rita020903/Delivery-Flow/blob/main/docs/model-evaluation.md) · [Outputs / 原始回答](https://github.com/Rita020903/Delivery-Flow/blob/main/docs/qwen-local.json)

I ran Qwen2.5-1.5B-Instruct (4-bit) locally on fictional delivery records in Chinese. The model passed **20/48** primary tasks, including 2/12 progress checks, 12/24 risk calls and 6/12 attribution questions. Four progress replies failed the format check. P01 included the correct number with extra text. The 24 retests and four app checks above are scored separately.

主测 48 题严格通过 20 题，进度 2/12、预警 12/24、归因 6/12。进度题有 4 条格式不合规，P01 虽算对 65 条但多写了算式。模型把等待客户验收误判成卡在标注，也未正确分类 4 条错译。以下 24 道复测及上面 4 道应用回归测试单列。

| Inputs / 输入 | Hits / 命中 | Missed / 漏报 | False alarms / 误报 | Correct clears / 正确放行 |
|---|---:|---:|---:|---:|
| Raw records / 原记录 | 10 | 2 | 10 | 2 |
| Same records plus computed demand and capacity / 同题补充待办和产能 | 12 | 0 | 12 | 0 |

Each of 12 pairs changes one input enough to flip the reference verdict. Neither run passed both sides of any pair. Always predicting ALERT also scores 12/24. These are projected capacity gaps under a fixed seven-day rule. The study did not track actual delays.

12 对预警案例各改一个条件，参考结论都应翻转，两轮都没有完整答对任何一对。始终报警也能得到 12/24。按近七个完整自然日的首交速度估算容量，只比较预计缺口，未跟踪实际逾期。

Run `python3 -B evaluate_model.py --check` in Delivery Flow to [recompute grades](https://github.com/Rita020903/Delivery-Flow/blob/main/evaluate_model.py) without downloading the model. 可在项目根目录离线复算。

### Cost Intelligence · Local model evaluation / 本机模型评测

[Replay a follow-up](https://rita020903.github.io/Cost-Intelligence/docs/study.html?lang=en#H16) · [逐题回放](https://rita020903.github.io/Cost-Intelligence/docs/study.html?lang=zh#H16) · [Report / 评测报告](https://github.com/Rita020903/Cost-Intelligence/blob/main/docs/model-evaluation.md) · [Run data / 逐题数据](https://github.com/Rita020903/Cost-Intelligence/blob/main/docs/qwen-local.json)

Qwen2.5-1.5B-Instruct (4-bit) saw fictional ledger excerpts and formulas in Chinese, without a calculator or database. I scored 40 prompts and 12 separate controls. The four app checks above use the demo’s own logic. 本机模型只读模拟账本和公式。40 道主测、12 道独立对照和上面 4 道应用回归测试分别统计。

| Task / 任务 | Strict passes / 严格通过 | What happened / 观察 |
|---|---:|---|
| Cost / 成本分析 | 0/12 | A recorded zero became UNKNOWN and a subtotal became a total. 明确的零值被当成缺数，缺机器费的小计又被当成完整总额。 |
| Attribution / 异常归因 | 3/12 | Qwen found the largest expense increase but missed both month-over-month and budget gaps. 找对增长金额最大的分项，却算错环比和预算差。 |
| Four chats / 四段对话 | 2/16 | Opening turns 0/4, follow-ups 2/12. 首问 0/4，保留模型原话的追问 2/12。 |
| Main / 主测合计 | **5/40** | 14 unnecessary UNKNOWN replies, 11 wrong numbers, 10 invalid formats. 14 次无须拒答，11 次报错数字，10 次格式不合规。 |
| Separate controls / 独立对照 | **3/12** | Same ledger, fresh chat, explicit scope. 同一账本，独立重问并写明条件。 |

Only two pairs passed solely in a fresh chat. One passed only in context, one passed both ways and eight failed both. Wording and history both change. In H16 the previous answer was correct, yet the model needed the explicit question to recover September’s $18,100 in this run. I would compute amounts in code and show the selected scope.

12 对中，仅独立重问通过 2 对，仅追问通过 1 对，两种都通过 1 对，均未通过 8 对。H16 上一轮已答对 10 月金额，追问「上月呢」仍答 UNKNOWN，独立重问答对 9 月的 18,100 美元。措辞与对话历史同时改变，无法单独归因于记忆。产品里用程序算账，明确展示筛选范围。

Run `python3 -B evaluate_model.py --check` in Cost Intelligence to rescore saved outputs. 在成本项目根目录可离线复算。The [runner](https://github.com/Rita020903/Cost-Intelligence/blob/main/evaluate_model.py) keeps the checkpoint and prompt fixed.

### Listening Lab · Local model and audio evaluation / 本机模型与录音评测

[Compare scripts](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=en#H01) · [逐页回放](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=zh#H01) · [Report / 评测报告](https://github.com/Rita020903/Listening-Lab/blob/main/docs/model-evaluation.md) · [Qwen replies / 原始回答](https://github.com/Rita020903/Listening-Lab/blob/main/docs/qwen-local.json) · [Audio checks / 音频记录](https://github.com/Rita020903/Listening-Lab/blob/main/docs/audio-local.json)

I tested eight pages from each of three fictional English textbooks. Each edition includes a page with exercises but no script. I asked Qwen2.5-1.5B-Instruct (4-bit) to select lines by number and tested speaker assignment separately. This lets me check whether the model knew who spoke a line even if it skipped that line.

Harbor 7、Meadow 7 和 Orbit 8 各有 8 页模拟教材，其中各 1 页只有练习、没有听力稿。我让本机 Qwen 按行号选句，再单独问每句该由谁读。这样即使某句漏选，仍能判断模型能否分对角色。

| Check / 环节 | Result / 结果 | What went wrong / 错例 |
|---|---:|---|
| Intended lines selected / 应读台词提取 | 61/73 | 12 misses and 20 extras. [M04](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=en#M04) kept only the final turn in a four-line conversation. 共漏选 12 句，另误收 20 句。这段四句对话只保留了最后一句。 |
| Independent speaker test / 独立角色判断 | 65/73 | Three wrong names and five unusable replies. [H05](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=zh#H05) 中，Mia 对 Leo 说话，模型却让 Leo 读了这句。角色判断共分错 3 句，另有 5 条无效回答。 |
| Entire plan matched / 整页计划一致 | 5/24 | Four complete scripts and one correctly empty plan after filtering. [O08](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=zh#O08) 没有听力稿，模型却把问题和答案都分给了 Nora。整页通过的 5 页包含 1 页过滤后正确留空的稿件。 |
| Script and speakers matched in generated recordings / 录音的台词和角色一致 | 4/22 | A local speech engine rendered 22 model scripts. [O02](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=en#O02) retained just “Listen again.” 两句独白的角色标签无效，三句台词最终只合成了一句。 |

Of 73 intended lines, 54 reached the correct voice. All 21 reference and 22 model recordings passed file checks. On H05 the model recording was just 11 ms shorter, with one speaker track missing. I check speaker assignments before export. Pronunciation and naturalness need a listener.

73 句应读台词里有 54 句进入正确声轨。21 份参考稿录音与 22 份模型稿录音都通过文件检查。H05 的模型稿录音只短了 11 毫秒，角色分轨却少了一条。导出前需要核对发言人，发音和自然度仍需人工试听。

In Listening Lab, run `python3 -B evaluate_model.py --check` and `python3 -B study_audio.py --check` to verify the recorded results. 这两条命令复核已保存的模型回答与音频记录。文首两项听力应用回归测试单独统计。

### Talent Match · Local model evaluation / 本机模型评测

[Inspect missed evidence](https://rita020903.github.io/Talent-Match/docs/study.html?lang=en&group=screen&result=reverse_missed) · [检查推荐稿](https://rita020903.github.io/Talent-Match/docs/study.html?lang=zh#G12) · [Full report / 完整报告](https://github.com/Rita020903/Talent-Match/blob/main/docs/model-evaluation.md) · [Raw outputs / 逐题原文](https://github.com/Rita020903/Talent-Match/blob/main/docs/qwen-local.json)

I tested Qwen2.5-1.5B-Instruct (4-bit) locally on five fictional roles. It answered SUPPORTED on every Chinese evidence check. I then described VERIFY first and rephrased the conditions. The retest reused the same examples. The rule comparison treats a requirement as supported only when the app returns direct evidence.

| Method / 方法 | Single duty / 单项筛选 | All required duties / 全岗匹配 | Missed / 有据却判待核实 | Overclaimed / 无充分证据却认定 |
|---|---:|---:|---:|---:|
| First prompt / 首轮 | 12/24 | 10/20 | 0/22 | 22/22 |
| Reworded / 同题改写复测 | 21/24 | 19/20 | 2/22 | 2/22 |
| App rule mapping / 应用规则映射 | 19/24 | 14/20 | 9/22 | 2/22 |

The rewrite missed weekly SQL maintenance listed next to daily Excel reporting, and sourcing listed next to a colleague’s scheduling work. It credited a future plan and a warehouse team’s monitoring to the writer. VERIFY is a reason to follow up. The synthetic results cannot validate actual hiring decisions.

首轮 44 题全部判有据。探索性复测先写待核实条件，同时改写措辞，纠正 20 次过度认定，但漏掉并列描述的 SQL 周报和本人负责的人才寻访。仍误认了计划中的工作和仓库负责的库存监控。复测沿用原题，无法推算新样本表现。「待核实」保留给招聘人员追问。

I evaluated 12 separate drafts. A script checked the requested excerpt field (0/12). AI-assisted review found two supported rationales and eight drafts with at least one usable follow-up. No draft passed all three. Some prose contained source wording. 另测 12 份推荐稿。单列逐字引文 0/12、理由有据 2/12、含可用追问 8/12，三项全过 0/12。部分正文包含原话。语义采用 AI 辅助复核，未经真人招聘人员盲评。

Run `python3 -B evaluate_model.py --check` in Talent Match to recompute the scores using the recorded replies and annotations. 可在 Talent Match 仓库根目录离线复核。The application regression cases above are separate.

### Paper Radar · Local model evaluation / 本机模型评测

I ran Qwen2.5-1.5B-Instruct (4-bit) locally once on eight fixed questions. **5/8 passed.** Both unsupported answers count as model failures even though the app blocked them. The live demo searches arXiv records through DataCite and retrieves quotes from abstracts in the browser. It runs without a hosted model.

我在本机用 8 道固定题评测了一次 Qwen，模型通过 **5/8**。其中两道题用中英文询问导读未提及的 Ego4D 标注预算。模型两次都尝试作答，应用均拦截。两题均计为模型失败。在线版通过 DataCite 检索 arXiv 论文，在浏览器里从摘要中检索原句。

| Check · 检查 | Passed · 通过 | What changed · 如何验证 |
| --- | --- | --- |
| E1–E2 · Source facts / 事实提取 | 1/2 | The hours question passed. The wearer count failed evidence validation. 录制时长题通过，人数题未通过证据校验。 |
| C1–C2 · Swapped numbers / 调换数字 | 2/2 | I swapped the two regions’ counts in the source. The answer followed the change. 互换两区数据后，回答随之改变。 |
| H1–H2 · Follow-ups / 追问指代 | 2/2 | I changed only the region named in the previous turn. The same follow-up returned 27 and 43. 只改上一轮提到的地区，同一句追问分别得到 27 和 43。 |
| N1–N2 · Missing evidence / 缺证拒答 | 0/2 | Qwen attempted both budget questions. The app blocked both answers. 模型两次都没有主动拒答，应用两次都拦截。 |

[Model report · 评测报告](https://github.com/Rita020903/Paper-Radar/blob/main/docs/model-evaluation.md) · [Per-case results · 逐题记录](https://github.com/Rita020903/Paper-Radar/blob/main/docs/qwen-local.json) · [Questions and scoring · 问题与评分逻辑](https://github.com/Rita020903/Paper-Radar/blob/main/evaluate_model.py)

The model run, the four app regressions above and the 21 agent checks below have separate scores. The eight questions cannot estimate production accuracy. 模型实测、上面的 4 道应用回归题和下面的 21 个 Agent 用例分开计分。这 8 道题不能用于估计线上准确率。

### Paper Radar · Agent evaluation

[Run a separate evaluation](https://github.com/Rita020903/Paper-Radar/blob/main/evaluate_agent.py) inside Paper Radar with `python3 evaluate_agent.py --json`. The 21 fixed cases cover target retrieval, quoted evidence, abstention, dates, recovery and feedback isolation. They overlap with the regressions above and are reported separately. 这 21 个固定用例覆盖目标论文召回、引文定位、缺证拒答、年份、检索恢复和个人反馈隔离。与上面的回归场景有重叠，成绩分开报告。

## Reproduce locally · 本机复测

Use trusted, unmodified checkouts. This runner imports the project code. Place the six repositories and the profile repository side by side. Each product still works independently. Run the following commands from their common parent using Python 3.10+ with SQLite.

将六个公开项目仓库和主页仓库放在同一目录。从共同的上级目录运行以下命令。仅在运行跨项目检查时需要把仓库放在一起。

```sh
python3 -B Rita020903/evaluate.py .
python3 -B Rita020903/evaluate.py . --text-only
```

The first command runs the cross-project checks. The second repeats just the original 14. Neither calls a model. A failed check returns a nonzero exit code. Each product also has its own broader suite under `tests/`, run with `python3 -m unittest discover -s tests -v` inside that repository. The profile numbers above are a release snapshot. They do not update automatically.

For an independent baseline replay, check out the following commits in separate copies of the four projects and pass the parent directory of those copies to the current runner with `--text-only`. The baseline is expected to fail P2, P3, C2, C4, T2, T3 and L2.

使用下方四个旧版本的独立副本，可以对照复测修改前的 7 个失败项。当前脚本支持传入另一个目录，不必切换工作区分支。

[Paper Radar 7c1d49c](https://github.com/Rita020903/Paper-Radar/tree/7c1d49c) · [Cost e7f8d5f](https://github.com/Rita020903/Cost-Intelligence/tree/e7f8d5f) · [Talent c3c158b](https://github.com/Rita020903/Talent-Match/tree/c3c158b) · [Listening 0bcb8b3](https://github.com/Rita020903/Listening-Lab/tree/0bcb8b3)

## Additional manual checks · 还要人工核对什么

- **Research** — [Search arXiv](https://rita020903.github.io/Paper-Radar/?lang=en&mission=live) for `robotics`, rate the top paper and compare the shortlist. Ask about findings, then ask for numbers and inspect the quote in context. [实时检索](https://rita020903.github.io/Paper-Radar/?lang=zh&mission=live)后，给第一篇点「少看这类」，对照排序。选择「主要发现」，再问「具体数字呢？」，点回摘要核对。
- **Cost and delivery** — Follow the answer back to ledger rows and compare both capacity assumptions on the same due date. 复核分子、分母、适用范围以及实际可调配的人力。
- **Review workflows** — Read the final résumé draft, listen to the corrected recording and review the release rationale. 在最终交付物里验证人工修订与证据是否一致。

A future round should use unseen cases, independent annotation and task completion measurements. Keep new examples separate from this fixed regression set. 下一轮应用未参与修复的新样例、独立人工标注和实际任务完成记录来评估泛化。
