# Product evaluations · 产品评测

[Interactive cases](https://rita020903.github.io/Rita020903/#evaluations) · [中文交互案例](https://rita020903.github.io/Rita020903/?lang=zh#evaluations) · [Run the checks](evaluate.py)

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

### Paper Radar · Agent evaluation

[Run a separate evaluation](https://github.com/Rita020903/Paper-Radar/blob/main/evaluate_agent.py) inside Paper Radar with `python3 evaluate_agent.py --json`. The 21 fixed cases cover target retrieval, quoted evidence, abstention, dates, recovery and feedback isolation. They overlap with the regressions above and are reported separately. 这 21 个固定用例覆盖目标论文召回、引文定位、缺证拒答、年份、检索恢复和个人反馈隔离。与上面的回归场景有重叠，成绩分开报告。

## Reproduce locally · 本机复测

Use trusted, unmodified checkouts. This runner imports the project code. Place the six repositories and the profile repository side by side. Each product still works independently. Run the following commands from their common parent using Python 3.10+ with SQLite.

将六个公开项目仓库和主页仓库放在同一目录。从共同的上级目录运行以下命令。仅在运行跨项目检查时需要把仓库放在一起。

```sh
python3 -B Rita020903/evaluate.py .
python3 -B Rita020903/evaluate.py . --text-only
```

The first command runs all groups. The second repeats just the original 14. A failed check returns a nonzero exit code. Each product also has its own broader suite under `tests/`, run with `python3 -m unittest discover -s tests -v` inside that repository. The profile numbers above are a release snapshot. They do not update automatically.

For an independent baseline replay, check out the following commits in separate copies of the four projects and pass the parent directory of those copies to the current runner with `--text-only`. The baseline is expected to fail P2, P3, C2, C4, T2, T3 and L2.

使用下方四个旧版本的独立副本，可以对照复测修改前的 7 个失败项。当前脚本支持传入另一个目录，不必切换工作区分支。

[Paper Radar 7c1d49c](https://github.com/Rita020903/Paper-Radar/tree/7c1d49c) · [Cost e7f8d5f](https://github.com/Rita020903/Cost-Intelligence/tree/e7f8d5f) · [Talent c3c158b](https://github.com/Rita020903/Talent-Match/tree/c3c158b) · [Listening 0bcb8b3](https://github.com/Rita020903/Listening-Lab/tree/0bcb8b3)

## Additional manual checks · 还要人工核对什么

- **Research** — Switch the reader, inspect the quote and undo a rating on day two. A verbatim excerpt may still fail to support an interpretation. Check meaning against the original paper. 阅读视角和反馈会改变建议与排序，仍需核对原文含义。
- **Cost and delivery** — Follow the answer back to ledger rows and compare both capacity assumptions on the same due date. 复核分子、分母、适用范围以及实际可调配的人力。
- **Review workflows** — Read the final résumé draft, listen to the corrected recording and review the release rationale. 在最终交付物里验证人工修订与证据是否一致。

A future round should use unseen cases, independent annotation and task completion measurements. Keep new examples separate from this fixed regression set. 下一轮应用未参与修复的新样例、独立人工标注和实际任务完成记录来评估泛化。
