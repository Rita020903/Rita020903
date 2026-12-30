# Rita Guo · AI & Data Products

English · [中文](https://github.com/Rita020903/Rita020903/blob/main/README.zh-CN.md) · [Portfolio](https://rita020903.github.io/Rita020903/) · [Project summary](https://rita020903.github.io/Rita020903/#resume) · [Evaluations](https://rita020903.github.io/Rita020903/#evaluations)

I study data science at Xi’an Jiaotong-Liverpool University. I build research agents and data products, from defining the problem to writing the code.

[**AI products ↗**](https://rita020903.github.io/Rita020903/#ai-products)　Paper Radar → AI QA Lab<br>
[**Data products ↗**](https://rita020903.github.io/Rita020903/#data-products)　Cost Intelligence → Delivery Flow

## Flagship projects

[**AI QA Lab**](https://rita020903.github.io/Rita020903/#ai-qa-lab)　I checked delivery totals for **about 117,000 cases** across **11 languages**. The team’s manual processing share fell by about **20 percentage points**. [Review 144 Qwen decisions ↗](https://rita020903.github.io/AI-QA-Lab/docs/study.html?lang=en#ES-03-2-B) · [Retry Spanish ↗](https://rita020903.github.io/AI-QA-Lab/?lang=en&tour=1) · [Code](https://github.com/Rita020903/AI-QA-Lab)

[**Delivery Flow**](https://rita020903.github.io/Rita020903/#delivery-flow)　I built two dashboards for a program with **2 suppliers** and about **300 annotators**. [Qwen risk study](https://rita020903.github.io/Rita020903/#evaluations/delivery-flow) · [Trace DF-0001 ↗](https://rita020903.github.io/Delivery-Flow/?lang=en&tour=1) · [Code](https://github.com/Rita020903/Delivery-Flow)

[**Cost Intelligence**](https://rita020903.github.io/Rita020903/#cost-intelligence)　I built v0–v2 for **20 projects** and later reconciled **35 control totals**. [Qwen study](https://rita020903.github.io/Rita020903/#evaluations/cost-intelligence) · [Trace costs ↗](https://rita020903.github.io/Cost-Intelligence/?lang=en&tour=1) · [Code](https://github.com/Rita020903/Cost-Intelligence)

[**Paper Radar**](https://rita020903.github.io/Rita020903/#paper-radar)　I built a research agent that uses feedback to **personalize arXiv recommendations** and answers **follow-up questions** with quotes from the abstract. [Search arXiv ↗](https://rita020903.github.io/Paper-Radar/?lang=en&mission=live) · [Local Qwen evaluation · 5/8](https://github.com/Rita020903/Paper-Radar/blob/main/docs/model-evaluation.md) · [Code](https://github.com/Rita020903/Paper-Radar)

## More projects

[**Listening Lab**](https://rita020903.github.io/Rita020903/#listening-lab)　Review a missing line, switch textbook editions and export audio by speaker. [Qwen study](https://rita020903.github.io/Rita020903/#evaluations/listening-lab) · [Play a dialogue ↗](https://rita020903.github.io/Listening-Lab/?lang=en&tour=1) · [Code](https://github.com/Rita020903/Listening-Lab)

[**Talent Match**](https://rita020903.github.io/Rita020903/#talent-match)　Check who did the work before drafting a recommendation. [Qwen study](https://rita020903.github.io/Rita020903/#evaluations/talent-match) · [Compare résumés ↗](https://rita020903.github.io/Talent-Match/?lang=en&tour=1) · [Code](https://github.com/Rita020903/Talent-Match)

I rebuilt each demo using fictional data or public research. Internship figures are anonymized. Each project runs independently in English and Chinese. Reloading resets the online samples.

## Evaluations & experiments

**What can 90.2% agreement hide?** I ran Qwen2.5-1.5B-Instruct locally on synthetic translations in six languages. It matched 37 of 41 regular simulated reviews. Approving everything would match 35. On 72 pairs of faithful and altered translations, it missed **56 of 72 errors**, including every omission and changed condition. I’d keep human sign-off. [Inspect the evidence](https://rita020903.github.io/Rita020903/#evaluations/ai-qa-lab) · [Try blind review](https://rita020903.github.io/AI-QA-Lab/docs/study.html?lang=en&mode=blind)

**What did zero missed warnings cost?** In 24 simulated delivery decisions, local Qwen missed two projected shortfalls and raised ten false alarms. Given calculated demand and capacity, it flagged every case. Both runs scored **12/24**. I kept the alert rule in code so reviewers can inspect the clips behind each warning. [Replay both misses](https://rita020903.github.io/Delivery-Flow/docs/study.html?lang=en&group=risk&result=missed) · [Compare runs](https://rita020903.github.io/Rita020903/#evaluations/delivery-flow)

**“And last month?”** Qwen read October’s $23,500 correctly, then answered UNKNOWN. Naming the project and month in a fresh chat recovered $18,100. My local test on a synthetic ledger yielded **5/40** strict passes in Chinese, including **2/12** follow-ups. Standalone controls scored **3/12**. I keep calculations in code and display the active filters. [Replay the chat](https://rita020903.github.io/Cost-Intelligence/docs/study.html?lang=en#H16) · [Explore results](https://rita020903.github.io/Rita020903/#evaluations/cost-intelligence)

**Where did Mia’s voice go?** Both recordings had the same four lines and differed by just **11 ms**. Qwen gave Mia’s line to Leo, who then answered himself. Across 24 fictional textbook pages, Qwen selected **61/73** intended lines and assigned the right speaker to **65/73** lines when tested separately. [Compare the tracks](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=en#H05) · [Trace the missed lines](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=en&result=missed#M04)

**Whose weekly report was it?** Local Qwen marked every fictional résumé claim as supported, scoring **22/44**. Rewording the prompt yielded **40/44** on the same questions but missed two documented duties. One writer listed daily Excel and weekly SQL reports together. I keep uncertain claims visible for follow-up. [Read both misses](https://rita020903.github.io/Talent-Match/docs/study.html?lang=en&group=screen&result=reverse_missed) · [Compare runs](https://rita020903.github.io/Rita020903/#evaluations/talent-match)

**When should a research agent say “I don’t know”?** I ran Qwen2.5-1.5B-Instruct locally on eight fixed questions. It passed five, including both follow-ups where I changed the prior turn. It tried to answer two budget questions the notes couldn’t support. The app blocked both answers. I scored both as model failures. [Explore all four test categories](https://rita020903.github.io/Rita020903/#evaluations/paper-radar)

I also checked how the apps handle papers outside a date range and ambiguous references to a project’s cost. [See the before and after](https://rita020903.github.io/Rita020903/#evaluations/paper-radar/checks) · [Reproduce the checks](https://github.com/Rita020903/Rita020903/blob/main/EVALUATIONS.md)

### Six product decisions

<details>
<summary><strong>AI QA Lab</strong> · Would you ship a model with 89.7% reviewer agreement?</summary>

**Local Qwen study.** A Spanish translation kept the ticket but dropped the passport. Qwen passed both versions. In a separate four-item English review, one reader and Qwen disagreed three times. The preset label sided with the model in two of those cases. I kept all three judgments visible. [Compare the four decisions](https://rita020903.github.io/AI-QA-Lab/docs/study.html?lang=en&mode=review) · [Model report](https://github.com/Rita020903/AI-QA-Lab/blob/main/docs/model-evaluation.md)

**Simulated A/B release.** I would pause a full release, complete the missing reviews and investigate both English regressions. A successful appeal can change delivery without rewriting the original model evaluation.

[![A six-language coverage grid with eight Spanish timeouts next to the Chinese and Spanish versions of a sign.](https://rita020903.github.io/AI-QA-Lab/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/AI-QA-Lab/?lang=en&tour=1)

Before retrying Spanish, B agrees with simulated reviewers on 26 of 29 shared signs. The retry adds six comparable signs. B now matches 32 of 35, or 91.4%. The sample changed. On the same five English signs, A matches four and B matches three. Inspect EN-01 and EN-02 and record what you need to verify before releasing.

[Case study](https://rita020903.github.io/Rita020903/#ai-qa-lab) · [Experiment](https://rita020903.github.io/Rita020903/#evaluations/ai-qa-lab) · [Tests](https://github.com/Rita020903/AI-QA-Lab/blob/main/tests/test_release.py)

</details>

<details>
<summary><strong>Delivery Flow</strong> · A corrected video scores 100%. Is it ready for payment?</summary>

Suppliers managed their own staff. I built both dashboards end to end, traced mistranslations across batches and synchronized scene totals for reconciliation.

**Local Qwen study.** The model passed 20 of 48 Chinese prompts across progress (2/12), risk (12/24) and attribution (6/12). Nine clips were due in three days. The full team could handle 12 and the assigned group could handle zero at its recent pace. Qwen cleared both scenarios. [Compare capacity](https://rita020903.github.io/Delivery-Flow/docs/study.html?lang=en#R16) · [Model report](https://github.com/Rita020903/Delivery-Flow/blob/main/docs/model-evaluation.md)

[![Six delivery stages, the annotation queue and the three storyboard frames for DF-0001.](https://rita020903.github.io/Delivery-Flow/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Delivery-Flow/?lang=en&tour=1)

In DF-0001, the star is on the left, while the caption says “right”. Editing the line takes the score from 2/3 to 2/2 while it awaits review. Only client acceptance adds a payable video. Next, compare the first batch’s deadline using the recent pace of the selected batch and of the whole team.

[Case study](https://rita020903.github.io/Rita020903/#delivery-flow) · [Experiment](https://rita020903.github.io/Rita020903/#evaluations/delivery-flow) · [Tests](https://github.com/Rita020903/Delivery-Flow/blob/main/tests/test_domain.py)

</details>

<details>
<summary><strong>Cost Intelligence</strong> · How can one project run $15,000 over when the month is only $8,300 over?</summary>

I marked late bills as pending so the missing spend would not look like savings. After allocation, costs and headcount matched the original totals in every month I checked.

**Local Qwen study.** Fourteen answers said UNKNOWN despite sufficient evidence, 11 gave the wrong number and 10 failed the format check. Qwen treated a recorded zero as missing, then reported a subtotal as complete when a machine charge was missing. [Check the missing charge](https://rita020903.github.io/Cost-Intelligence/docs/study.html?lang=en#C07) · [Model report](https://github.com/Rita020903/Cost-Intelligence/blob/main/docs/model-evaluation.md)

[![A variance chart connects a $15,000 overrun and a $6,700 offset to the October total. A question opens the underlying ledger.](https://rita020903.github.io/Cost-Intelligence/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Cost-Intelligence/?lang=en&tour=1)

Seabreeze Subtitles ran $15,000 over forecast and the other projects offset $6,700. Ask which project is most over budget, then ask “What’s its CPH?” Check the cited rows. Outsourced labor rose from $30,000 to $36,000 while staffing stayed at 15 FTE. I would check the rate agreement before attributing the change to rush work.

[Case study](https://rita020903.github.io/Rita020903/#cost-intelligence) · [Experiment](https://rita020903.github.io/Rita020903/#evaluations/cost-intelligence) · [Tests](https://github.com/Rita020903/Cost-Intelligence/blob/main/tests/test_scope.py)

</details>

<details>
<summary><strong>Paper Radar</strong> · What moves up my reading list, and which sentence supports the answer?</summary>

I built a daily digest for data collectors, processors and buyers. Later I added topic subscriptions and per-paper conversations for AI quality reviewers. In the public demo, you can [search arXiv without an account](https://rita020903.github.io/Paper-Radar/?lang=en&mission=live) or [compare two simulated digests](https://rita020903.github.io/Paper-Radar/?lang=en&tour=1&mission=digest).

[![Paper Radar with a research question, reader selection, a ranked brief and controls to compare evidence and follow up.](https://rita020903.github.io/Paper-Radar/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Paper-Radar/?lang=en&mission=live)

1. **Personalized recommendations.** Search for `robotics`, choose **Show less** on the top paper and see how the shortlist changes. Undo the rating to compare.
2. **Follow-up questions.** Choose **Ask this paper**, then **Main findings**. Ask “What numbers support that?” Select a quote to see the sentence in context. The browser retrieves excerpts from the abstract. Feedback and conversations reset on reload.
3. **Local model evaluation.** I tested Qwen separately from the browser demo. It passed **5/8** fixed cases, including both context switches. The sample is too small to estimate real-world accuracy.

[Case study](https://rita020903.github.io/Rita020903/#paper-radar) · [Model report](https://github.com/Rita020903/Paper-Radar/blob/main/docs/model-evaluation.md) · [All eight results](https://github.com/Rita020903/Paper-Radar/blob/main/docs/qwen-local.json) · [Agent tests](https://github.com/Rita020903/Paper-Radar/blob/main/tests/test_agent.py)

</details>

<details>
<summary><strong>Listening Lab</strong> · Two textbooks, one lesson title. Which script gets recorded?</summary>

I used Coze to process multiple textbook editions. I designed the script editor, speaker routing and audio generation for the public rebuild with fictional lessons.

**From script to audio.** I used a local speech engine to render both the reference and Qwen scripts. All 22 model recordings passed file checks. Only **4/22** matched every intended line and speaker. On one page the model returned line numbers as speaker labels twice, leaving only “Listen again.” I’d pause for review whenever a voice label is invalid. [Check the monologue](https://rita020903.github.io/Listening-Lab/docs/study.html?lang=en#O02)

[![Mia and Leo have separate tracks above the five-line script and per-speaker voice controls.](https://rita020903.github.io/Listening-Lab/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Listening-Lab/?lang=en&tour=1)

Play At the library in Harbor 7. Mia and Leo arrange to meet after class. Switch to Meadow 7 and the same title now opens Jo and Pat’s conversation about a bird guide. Preview a line, adjust a speaker’s voice and speed, then generate the full recording, separate tracks and subtitles.

[Case study](https://rita020903.github.io/Rita020903/#listening-lab) · [Model report](https://github.com/Rita020903/Listening-Lab/blob/main/docs/model-evaluation.md) · [App checks](https://rita020903.github.io/Rita020903/#evaluations/listening-lab/checks) · [Tests](https://github.com/Rita020903/Listening-Lab/blob/main/tests/test_pipeline.py)

</details>

<details>
<summary><strong>Talent Match</strong> · Does “helped a colleague maintain a weekly SQL report” show ownership?</summary>

I helped recruiters match applicants to open roles. In the rebuild I use fictional résumés to turn uncertain claims into interview questions. Recruiters make the final decision.

**Generated briefs.** One writer styled charts. Qwen credited them with a colleague’s weekly SQL report. In 12 drafts, two rationales were supported and eight included a useful question. None supplied a separate verbatim excerpt as requested. I checked excerpts with code and reviewed meaning with AI assistance. [Inspect the draft](https://rita020903.github.io/Talent-Match/docs/study.html?lang=en#G12) · [Scoring](https://github.com/Rita020903/Talent-Match/blob/main/docs/model-evaluation.md)

[![Three fictional résumés with the relevant verbs highlighted, evidence labels and different interview questions.](https://rita020903.github.io/Talent-Match/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Talent-Match/?lang=en&tour=1)

Select Operations Analyst Intern and the requirement to own weekly SQL reporting. C01 handled the report, C02 maintained it independently and C03 helped a colleague. Only C02 explicitly states independent ownership. Compare the follow-up questions, check a quote in context and regenerate the brief after human review.

[Case study](https://rita020903.github.io/Rita020903/#talent-match) · [Experiment](https://rita020903.github.io/Rita020903/#evaluations/talent-match) · [Tests](https://github.com/Rita020903/Talent-Match/blob/main/tests/test_agent.py)

</details>

## Team project

[U Use](https://github.com/Rita020903/U-Use/tree/refactor/marketplace-product) is a campus marketplace for sales, rentals and swaps. The link opens our refactored branch.
