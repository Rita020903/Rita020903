# Rita Guo · AI & Data Products

[中文](https://github.com/Rita020903/Rita020903/blob/main/README.zh-CN.md) · [Portfolio](https://rita020903.github.io/Rita020903/) · [Six product comparisons](https://github.com/Rita020903/Rita020903/blob/main/EVALUATIONS.md)

I study data science at Xi’an Jiaotong-Liverpool University. I build tools that help teams decide what needs review, which costs to investigate and whether a delivery is at risk. Each decision leads back to a source record.

[**AI products**](https://rita020903.github.io/Rita020903/#ai-products)　AI QA Lab → Paper Radar · Set review criteria and verify an agent’s answers.<br>
[**Data products**](https://rita020903.github.io/Rita020903/#data-products)　Cost Intelligence → Delivery Flow · Reconcile costs and test a deadline change.

| Project | Try a decision |
| --- | --- |
| [**AI QA Lab**](https://rita020903.github.io/Rita020903/#ai-qa-lab) | I checked volumes for ~117k cases in 11 languages. Would you pilot two models that made the same mistake? |
| [**Delivery Flow**](https://rita020903.github.io/Rita020903/#delivery-flow) | I built the collection and annotation dashboards. What happens to batch two if only batch one gets an extension? |
| [**Cost Intelligence**](https://rita020903.github.io/Rita020903/#cost-intelligence) | I built v0–v2 for 20 projects. How can a missing row turn an overrun into apparent savings? |
| [**Paper Radar**](https://rita020903.github.io/Rita020903/#paper-radar) | Give my research agent feedback on its arXiv picks. Follow up until you find the exact sentence. |
| [**Listening Lab**](https://rita020903.github.io/Listening-Lab/?lang=en&case=H05) | Give Mia her line back and compare both recordings. |
| [**Talent Match**](https://rita020903.github.io/Rita020903/#talent-match) | Check who handled inventory alerts before drafting a recommendation. |

Internship figures are anonymized. The six independent demos use fictional data or public research and reset on reload. Expand a project for the product comparison, separate local Qwen study, screenshots and code.

### Six product decisions

<details>
<summary><strong>AI QA Lab</strong> · Would you ship a model with 89.7% reviewer agreement?</summary>

I checked volumes for about 117,000 cases across 11 languages and traced disagreements. Across comparable periods, the team’s share of work routed to people fell by about 20 percentage points.

**[Product comparison](https://github.com/Rita020903/AI-QA-Lab/blob/main/docs/product-evaluation.md)**　Pilot decisions meeting the review policy rose from 3/8 to 8/8. One shared example can no longer qualify Portuguese. A pilot still needs human sign-off. With 32 simulated reviews, prioritizing risky cases cut missed conditions and omissions from 9 to 4. Four more errors slipped through elsewhere. Total misses fell from 39 to 38.

**What can 90.2% agreement hide?** I ran Qwen2.5-1.5B-Instruct locally on synthetic translations in six languages. It matched 37 of 41 regular simulated reviews. Approving everything would match 35. On 72 pairs of faithful and altered translations, it missed **56 of 72 errors**, including every omission and changed condition. I’d keep human sign-off. [Inspect the evidence](https://rita020903.github.io/Rita020903/#evaluations/ai-qa-lab) · [Try blind review](https://rita020903.github.io/AI-QA-Lab/docs/study.html?lang=en&mode=blind)

**Local Qwen study.** A Spanish translation kept the ticket but dropped the passport. Qwen passed both versions. In a separate four-item English review, one reader and Qwen disagreed three times. The preset label sided with the model in two of those cases. I kept all three judgments visible. [Compare the four decisions](https://rita020903.github.io/AI-QA-Lab/docs/study.html?lang=en&mode=review) · [Model report](https://github.com/Rita020903/AI-QA-Lab/blob/main/docs/model-evaluation.md)

**Simulated A/B release.** I would pause a full release, complete the missing reviews and investigate both English regressions. A successful appeal can change delivery without rewriting the original model evaluation.

[![A six-language coverage grid with eight Spanish timeouts next to the Chinese and Spanish versions of a sign.](https://rita020903.github.io/AI-QA-Lab/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/AI-QA-Lab/?lang=en&tour=1)

Before retrying Spanish, B agrees with simulated reviewers on 26 of 29 shared signs. The retry adds six comparable signs. B now matches 32 of 35, or 91.4%. The sample changed. On the same five English signs, A matches four and B matches three. Inspect EN-01 and EN-02 and record what you need to verify before releasing.

[Case study](https://rita020903.github.io/Rita020903/#ai-qa-lab) · [Experiment](https://rita020903.github.io/Rita020903/#evaluations/ai-qa-lab) · [Tests](https://github.com/Rita020903/AI-QA-Lab/blob/main/tests/test_release.py)

</details>

<details>
<summary><strong>Delivery Flow</strong> · A corrected video scores 100%. Is it ready for payment?</summary>

About 300 annotators worked across two suppliers. My responsibility was delivery tracking and tooling.

**[Product comparison](https://github.com/Rita020903/Delivery-Flow/blob/main/docs/product-evaluation.md)**　In a fixed replay, B-02 was 32 clips short. Giving only B-01 two extra days left the same gap. Moving every deadline cut it to 8. Over 60 simulated weeks, both pace rules caught 37 of 38 delays. Updating the pace daily raised four false alarms against three with a fixed pace.

**What did zero missed warnings cost?** In 24 simulated delivery decisions, local Qwen missed two projected shortfalls and raised ten false alarms. Given calculated demand and capacity, it flagged every case. Both runs scored **12/24**. I kept the alert rule in code so reviewers can inspect the clips behind each warning. [Replay both misses](https://rita020903.github.io/Delivery-Flow/docs/study.html?lang=en&group=risk&result=missed) · [Compare runs](https://rita020903.github.io/Rita020903/#evaluations/delivery-flow)

Suppliers managed their own staff. I built both dashboards end to end, traced mistranslations across batches and synchronized scene totals for reconciliation.

**Local Qwen study.** The model passed 20 of 48 Chinese prompts across progress (2/12), risk (12/24) and attribution (6/12). Nine clips were due in three days. The full team could handle 12 and the assigned group could handle zero at its recent pace. Qwen cleared both scenarios. [Compare capacity](https://rita020903.github.io/Delivery-Flow/docs/study.html?lang=en#R16) · [Model report](https://github.com/Rita020903/Delivery-Flow/blob/main/docs/model-evaluation.md)

[![Six delivery stages, the annotation queue and the three storyboard frames for DF-0001.](https://rita020903.github.io/Delivery-Flow/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Delivery-Flow/?lang=en&tour=1)

In DF-0001, the star is on the left, while the caption says “right”. Editing the line takes the score from 2/3 to 2/2 while it awaits review. Only client acceptance adds a payable video. Next, compare the first batch’s deadline using the recent pace of the selected batch and of the whole team.

[Case study](https://rita020903.github.io/Rita020903/#delivery-flow) · [Experiment](https://rita020903.github.io/Rita020903/#evaluations/delivery-flow) · [Tests](https://github.com/Rita020903/Delivery-Flow/blob/main/tests/test_domain.py)

</details>

<details>
<summary><strong>Cost Intelligence</strong> · How can one project run $15,000 over when the month is only $8,300 over?</summary>

I built v0–v2 for 20 projects and later reconciled 35 totals against source records.

**[Product comparison](https://github.com/Rita020903/Cost-Intelligence/blob/main/docs/product-evaluation.md)**　The app passed 7/16 checks before the change and 16/16 after. Clarification retains the requested metric. An absent row now blocks a full-month conclusion. Removing P01 turns an $8,300 overrun into apparent savings of $6,700. The check depends on an independent roster of expected reports.

**“And last month?”** Qwen read October’s $23,500 correctly, then answered UNKNOWN. Naming the project and month in a fresh chat recovered $18,100. My local test on a synthetic ledger yielded **5/40** strict passes in Chinese, including **2/12** follow-ups. Standalone controls scored **3/12**. I keep calculations in code and display the active filters. [Replay the chat](https://rita020903.github.io/Cost-Intelligence/docs/study.html?lang=en#H16) · [Explore results](https://rita020903.github.io/Rita020903/#evaluations/cost-intelligence)

I marked late bills as pending so the missing spend would not look like savings. After allocation, costs and headcount matched the original totals in every month I checked.

**Local Qwen study.** Fourteen answers said UNKNOWN despite sufficient evidence, 11 gave the wrong number and 10 failed the format check. Qwen treated a recorded zero as missing, then reported a subtotal as complete when a machine charge was missing. [Check the missing charge](https://rita020903.github.io/Cost-Intelligence/docs/study.html?lang=en#C07) · [Model report](https://github.com/Rita020903/Cost-Intelligence/blob/main/docs/model-evaluation.md)

[![A variance chart connects a $15,000 overrun and a $6,700 offset to the October total. A question opens the underlying ledger.](https://rita020903.github.io/Cost-Intelligence/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Cost-Intelligence/?lang=en&tour=1)

Seabreeze Subtitles ran $15,000 over forecast and the other projects offset $6,700. Ask which project is most over budget, then ask “What’s its CPH?” Check the cited rows. Outsourced labor rose from $30,000 to $36,000 while staffing stayed at 15 FTE. I would check the rate agreement before attributing the change to rush work.

[Case study](https://rita020903.github.io/Rita020903/#cost-intelligence) · [Experiment](https://rita020903.github.io/Rita020903/#evaluations/cost-intelligence) · [Tests](https://github.com/Rita020903/Cost-Intelligence/blob/main/tests/test_scope.py)

</details>

<details>
<summary><strong>Paper Radar</strong> · What moves up my reading list, and which sentence supports the answer?</summary>

**[Product comparison](https://github.com/Rita020903/Paper-Radar/blob/main/docs/product-evaluation.md)**　Complete three-turn conversations went from 0/4 to 4/4. The reader withheld an answer on 8/8 unsupported questions, up from 6/8. Across rotations of eight fictional abstracts, relevant first picks rose from 4/16 without preferences to 8/16 with a topic and 16/16 after a scripted vote. The vote added no relevant papers to the top three. Relevance used preset labels. [Search arXiv](https://rita020903.github.io/Paper-Radar/?lang=en&mission=live)

**When should a research agent say “I don’t know”?** I ran Qwen2.5-1.5B-Instruct locally on eight fixed questions. It passed five, including both follow-ups where I changed the prior turn. It tried to answer two budget questions the notes couldn’t support. The app blocked both answers. I scored both as model failures. [Explore all four test categories](https://rita020903.github.io/Rita020903/#evaluations/paper-radar)

I built a daily digest for data collectors, processors and buyers. Later I added topic subscriptions and per-paper conversations for AI quality reviewers. In the public demo, you can [search arXiv without an account](https://rita020903.github.io/Paper-Radar/?lang=en&mission=live) or [compare two simulated digests](https://rita020903.github.io/Paper-Radar/?lang=en&tour=1&mission=digest).

[![Paper Radar with a research question, reader selection, a ranked brief and controls to compare evidence and follow up.](https://rita020903.github.io/Paper-Radar/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Paper-Radar/?lang=en&mission=live)

1. **Personalized recommendations.** Search for `robotics`, choose **Show less** on the top paper and see how the shortlist changes. Undo the rating to compare.
2. **Follow-up questions.** Choose **Ask this paper**, then **Main findings**. Ask “What numbers support that?” Select a quote to see the sentence in context. The browser retrieves excerpts from the abstract. Feedback and conversations reset on reload.
3. **Local model evaluation.** I tested Qwen separately from the browser demo. It passed **5/8** fixed cases, including both context switches. The sample is too small to estimate real-world accuracy.

[Case study](https://rita020903.github.io/Rita020903/#paper-radar) · [Model report](https://github.com/Rita020903/Paper-Radar/blob/main/docs/model-evaluation.md) · [All eight results](https://github.com/Rita020903/Paper-Radar/blob/main/docs/qwen-local.json) · [Agent tests](https://github.com/Rita020903/Paper-Radar/blob/main/tests/test_agent.py)

</details>

<details>
<summary><strong>Listening Lab</strong> · Two textbooks, one lesson title. Which script gets recorded?</summary>

**[Product comparison](https://github.com/Rita020903/Listening-Lab/blob/main/docs/product-evaluation.md)**　Across 36 fictional pages, incorrect automatic approvals fell from 5 to 0. Correct automatic approvals rose from 21 to 24. Pages sent to an editor rose from 10 to 12. This checks lines, order and speakers. Listening quality needs a separate review.

**Where did Mia’s voice go?** Both recordings had the same four lines and differed by just **11 ms**. Qwen gave Mia’s line to Leo, who then answered himself. Across 24 fictional textbook pages, Qwen selected **61/73** intended lines and assigned the right speaker to **65/73** lines when tested separately. [Compare the tracks](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=en#H05) · [Trace the missed lines](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=en&result=missed#M04)

I used Coze to process multiple textbook editions. I designed the script editor, speaker routing and audio generation for the public rebuild with fictional lessons.

**From script to audio.** I used a local speech engine to render both the reference and Qwen scripts. All 22 model recordings passed file checks. Only **4/22** matched every intended line and speaker. On one page the model returned line numbers as speaker labels twice, leaving only “Listen again.” I’d pause for review whenever a voice label is invalid. [Check the monologue](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=en#O02)

[![Mia and Leo have separate tracks above the five-line script and per-speaker voice controls.](https://rita020903.github.io/Listening-Lab/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Listening-Lab/?lang=en&tour=1)

Play At the library in Harbor 7. Mia and Leo arrange to meet after class. Switch to Meadow 7 and the same title now opens Jo and Pat’s conversation about a bird guide. Preview a line, adjust a speaker’s voice and speed, then generate the full recording, separate tracks and subtitles.

[Case study](https://rita020903.github.io/Rita020903/#listening-lab) · [Model report](https://github.com/Rita020903/Listening-Lab/blob/main/docs/model-evaluation.md) · [App checks](https://rita020903.github.io/Rita020903/#evaluations/listening-lab/checks) · [Tests](https://github.com/Rita020903/Listening-Lab/blob/main/tests/test_pipeline.py)

</details>

<details>
<summary><strong>Talent Match</strong> · Does “helped a colleague maintain a weekly SQL report” show ownership?</summary>

**[Product comparison](https://github.com/Rita020903/Talent-Match/blob/main/docs/product-evaluation.md)**　Correct evidence decisions rose from 33/44 to 44/44 on the original examples. Fully supported manager briefs rose from 10/12 to 12/12. On 24 additional development examples, correct judgments rose from 15 to 21. Three documented duties were still missed. Recruiters review the original text.

**Whose weekly report was it?** Local Qwen marked every fictional résumé claim as supported, scoring **22/44**. Rewording the prompt yielded **40/44** on the same questions but missed two documented duties. One writer listed daily Excel and weekly SQL reports together. I keep uncertain claims visible for follow-up. [Read both misses](https://rita020903.github.io/Talent-Match/docs/study.html?lang=en&group=screen&result=reverse_missed) · [Compare runs](https://rita020903.github.io/Rita020903/#evaluations/talent-match)

I helped recruiters match applicants to open roles. In the rebuild I use fictional résumés to turn uncertain claims into interview questions. Recruiters make the final decision.

**Generated briefs.** One writer styled charts. Qwen credited them with a colleague’s weekly SQL report. In 12 drafts, two rationales were supported and eight included a useful question. None supplied a separate verbatim excerpt as requested. I checked excerpts with code and reviewed meaning with AI assistance. [Inspect the draft](https://rita020903.github.io/Talent-Match/docs/study.html?lang=en#G12) · [Scoring](https://github.com/Rita020903/Talent-Match/blob/main/docs/model-evaluation.md)

[![Three fictional résumés with the relevant verbs highlighted, evidence labels and different interview questions.](https://rita020903.github.io/Talent-Match/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Talent-Match/?lang=en&tour=1)

Select Operations Analyst Intern and the requirement to own weekly SQL reporting. C01 handled the report, C02 maintained it independently and C03 helped a colleague. Only C02 explicitly states independent ownership. Compare the follow-up questions, check a quote in context and regenerate the brief after human review.

[Case study](https://rita020903.github.io/Rita020903/#talent-match) · [Experiment](https://rita020903.github.io/Rita020903/#evaluations/talent-match) · [Tests](https://github.com/Rita020903/Talent-Match/blob/main/tests/test_agent.py)

</details>

## Team project

[U Use](https://github.com/Rita020903/U-Use/tree/refactor/marketplace-product) is a campus marketplace for sales, rentals and swaps. The link opens our refactored branch.
