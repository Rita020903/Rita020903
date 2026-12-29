# Rita Guo · AI & Data Products

English · [中文](https://github.com/Rita020903/Rita020903/blob/main/README.zh-CN.md) · [Portfolio](https://rita020903.github.io/Rita020903/) · [Résumé](https://rita020903.github.io/Rita020903/#resume)

I study data science at Xi’an Jiaotong-Liverpool University. I build research agents and tools that help teams decide when to release a model, accept a data delivery or investigate a bill.

## Flagship projects

| Case study | My internship work | Try the public demo |
| --- | --- | --- |
| [**AI QA Lab**](https://rita020903.github.io/Rita020903/#ai-qa-lab) | I checked volumes and disagreements across **11 languages**. The team’s manual processing share fell by **about 20 percentage points**. | Find which language is missing from an 89.7% agreement score. [Retry Spanish ↗](https://rita020903.github.io/AI-QA-Lab/?lang=en&tour=1) |
| [**Delivery Flow**](https://rita020903.github.io/Rita020903/#delivery-flow) | I independently built the collection and annotation dashboards for a program with **2 suppliers and about 300 annotators**. | Catch a left–right error in a storyboard. Follow the clip from rework to supplier reconciliation. [Trace DF-0001 ↗](https://rita020903.github.io/Delivery-Flow/?lang=en&tour=1) |
| [**Cost Intelligence**](https://rita020903.github.io/Rita020903/#cost-intelligence) | I independently developed v0 through v2 of a cost dashboard for **20 projects** and later reconciled **35 control totals**. | Trace a $15,000 overrun to an $8,300 monthly gap. Ask “Why?” and open the source rows. [Trace costs ↗](https://rita020903.github.io/Cost-Intelligence/?lang=en&tour=1) |
| [**Paper Radar**](https://rita020903.github.io/Rita020903/#paper-radar) | I built an agent that found research papers and sent a **daily digest** to collectors, processors and buyers. Later I added personal recommendations and follow-up questions. | Switch readers, compare evidence across papers and export a personalized brief. [Run the agent ↗](https://rita020903.github.io/Paper-Radar/?lang=en&tour=1) |

## More projects

[**Listening Lab**](https://rita020903.github.io/Rita020903/#listening-lab)　Switch between two textbooks with the same lesson title. Play each speaker’s lines and export separate audio tracks with subtitles. [Play a dialogue ↗](https://rita020903.github.io/Listening-Lab/?lang=en&tour=1)

[**Talent Match**](https://rita020903.github.io/Rita020903/#talent-match)　Compare “handled”, “independently” and “helped” against one job requirement. Turn each evidence gap into an interview question. [Compare résumés ↗](https://rita020903.github.io/Talent-Match/?lang=en&tour=1)

I rebuilt all six demos with fictional data or public research. Internship figures are anonymized. Each project has its own repository, runs in English and Chinese, and resets on reload. Run it locally with Python 3.10+ to keep your work.

## Six product decisions

### 01 · [AI QA Lab](https://github.com/Rita020903/AI-QA-Lab) — Multilingual QA

**Would you ship a model with 89.7% reviewer agreement?**

I reconciled volumes for **about 117,000 cases**. Across comparable periods, the share of cases the team routed to human processing fell by **about 20 percentage points**. We assessed the quality of released work separately. When a reason filter showed every rejected image, I verified that the corrected list and export both returned only the requested subset.

<details>
<summary>See the product, design choices and walkthrough</summary>

[![A six-language coverage grid with eight Spanish timeouts next to the Chinese and Spanish versions of a sign.](https://rita020903.github.io/AI-QA-Lab/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/AI-QA-Lab/?lang=en)

1. **Expose the gap**　My first public prototype showed what disappeared when a request timed out. The next question was which language had gone missing.
2. **Compare like with like**　The prototype already let me filter by language and compare both models on shared signs. I added retries by language and a history of the judgments before and after each edit.
3. **Keep the original verdict**　I separated a sign’s review history from the outcome of the whole submission. Accepting EN-01 leaves the original disagreement visible.

Model B agreed with reviewers on 26 of 29 comparable signs. Model A agreed on 23 of those same 29. The missing language changes the release decision. In the coverage grid, select Spanish and retry B. Six of eight returned signs have matching reviews, bringing the shared sample to 35. Inspect the other two before deciding whether to release.

</details>

[Case study](https://rita020903.github.io/Rita020903/#ai-qa-lab) · [Live demo](https://rita020903.github.io/AI-QA-Lab/?lang=en) · [Source](https://github.com/Rita020903/AI-QA-Lab) · [Tests](https://github.com/Rita020903/AI-QA-Lab/blob/main/tests/test_scenario.py)

### 02 · [Delivery Flow](https://github.com/Rita020903/Delivery-Flow) — Video delivery

**A corrected video scores 100%. Is it ready for payment?**

The suppliers managed their annotation teams. I tracked how quickly work moved between collection and annotation, identified stalled handoffs and followed recurring translation errors through recheck. Scene-level updates gave both sides a common record for reconciliation.

<details>
<summary>See the product, design choices and walkthrough</summary>

[![Six delivery stages, the annotation queue and the three storyboard frames for DF-0001.](https://rita020903.github.io/Delivery-Flow/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Delivery-Flow/?lang=en)

1. **Find the bottleneck**　I separated capture from annotation so a scene falling behind could be traced to a specific handoff and record.
2. **Follow the error**　I followed recurring translation issues across batches. One corrected delivery tells me what was fixed. Model gains need a repeat evaluation on the same cases.
3. **Reconcile accepted work**　Scene-level spreadsheet sync helped suppliers check completion. In my rebuild, the client’s acceptance unlocks reconciliation exactly once.

In the annotation queue, open DF-0001. The second frame shows the star on the left, while the caption says “right”. Submit the corrected line. The score moves from 2/3 to 2/2 because that line is awaiting review. Recheck it to reach 3/3, send the clip and accept it as the client. Only then does the payable count rise by one.

</details>

[Case study](https://rita020903.github.io/Rita020903/#delivery-flow) · [Live demo](https://rita020903.github.io/Delivery-Flow/?lang=en) · [Source](https://github.com/Rita020903/Delivery-Flow) · [Tests](https://github.com/Rita020903/Delivery-Flow/blob/main/tests/test_domain.py)

### 03 · [Cost Intelligence](https://github.com/Rita020903/Cost-Intelligence) — Cost analysis

**How can one project run $15,000 over when the month is only $8,300 over?**

When an invoice was missing, I kept the forecast visible and flagged the actual cost as pending. That gave analysts a way to check for late bills before reporting savings. In the allocation review, both monthly spend and headcount matched the original totals in every month I checked.

<details>
<summary>See the product, design choices and walkthrough</summary>

[![A variance chart connects a $15,000 overrun and a $6,700 offset to the October total. A question opens the underlying ledger.](https://rita020903.github.io/Cost-Intelligence/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Cost-Intelligence/?lang=en)

1. **Start with the ledger**　I built bilingual filters and drill-downs for labor and machine costs so the total could be reconciled with individual rows.
2. **Investigate the variance**　I separated changes in staffing from changes in unit cost. A missing business event leaves a possible explanation open for review.
3. **Keep the question in context**　I carried the project and metric into short follow-ups. In the public version, a reader can open the source rows behind each answer and return to the dashboard with that scope.

In October, the other projects came in $6,700 under forecast in total. The variance chart shows how that offset part of the $15,000 overrun at Seabreeze Subtitles. Ask which project is most over budget, then ask “Why?” and open the source rows. Staffing stayed at 15 full-time equivalents while external labor cost per person-month rose from $2,000 to $2,400. I would check the rate agreement before confirming a cause.

</details>

[Case study](https://rita020903.github.io/Rita020903/#cost-intelligence) · [Live demo](https://rita020903.github.io/Cost-Intelligence/?lang=en) · [Source](https://github.com/Rita020903/Cost-Intelligence) · [Tests](https://github.com/Rita020903/Cost-Intelligence/blob/main/tests/test_chat.py)

### 04 · [Paper Radar](https://github.com/Rita020903/Paper-Radar) — Research agent

**What can one paper tell a collector, a processor and a data buyer?**

I built an agent that searched conference and journal publications on human data collection and sent a daily digest to the team. I wrote the analysis around three decisions. Which scenes should we capture? Which labels need another check? What could a customer use as an acceptance criterion?

A team can share a source while each reader needs a different next step. I kept the evidence fixed when the reader changes. Personal feedback affects only that reader’s recommendations. A follow-up should take the reader back to the passage that supports the answer.

<details>
<summary>See the product, design choices and walkthrough</summary>

[![Paper Radar with a research question, reader selection, a ranked brief and controls to compare evidence and follow up.](https://rita020903.github.io/Paper-Radar/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Paper-Radar/?lang=en)

1. **Build the daily digest**　I connected paper discovery to daily delivery and wrote separate guidance for collection, processing and acceptance.
2. **Personalize the shortlist**　In a later AI quality project, I added topic subscriptions, feedback and follow-ups on individual papers. In the demo, a reader can undo a rating and return to each paper’s own discussion.
3. **Compare the evidence**　I added a comparison that asks up to three papers the same question. Each paper gets its own excerpt or a notice that evidence is missing. The comparison can travel with the exported Markdown brief.

Select Embodied AI. The agent shortlists Ego4D and RT-2. Switch from Data collector to Data buyer, then open Compare evidence and choose Limitations. Check each passage before exporting the brief. The demo searches bilingual notes and your imports with local rules. Role suggestions are prewritten. The local app also supports live arXiv updates and an optional model for single-paper questions.

For a single-paper follow-up, open CheckList and ask “What are the main findings?” followed by “What numbers support this?” The cited note shows that 13.5 and 5.8 count the average tests written by each group.

</details>

[Case study](https://rita020903.github.io/Rita020903/#paper-radar) · [Live demo](https://rita020903.github.io/Paper-Radar/?lang=en) · [Source](https://github.com/Rita020903/Paper-Radar) · [Tests](https://github.com/Rita020903/Paper-Radar/blob/main/tests/test_brief.py)

### 05 · [Listening Lab](https://github.com/Rita020903/Listening-Lab) — Voice studio

**Two textbooks, one lesson title. Which script gets recorded?**

I used Coze to build a workflow that took in different editions of school textbooks. For this portfolio I designed a new editing and audio workflow using fictional lessons. The speaker routing and speech generation are my public redesign.

A title is a poor identifier. I keep the edition, unit and source text attached to a lesson. Editors can check the dialogue and speaker turns before spending time generating audio.

<details>
<summary>See the product, design choices and walkthrough</summary>

[![Mia and Leo have separate tracks above the five-line script and per-speaker voice controls.](https://rita020903.github.io/Listening-Lab/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Listening-Lab/?lang=en)

1. **Keep both editions**　I kept same-title lessons with different content and removed a repeated fragment from the same source.
2. **Flag an incomplete script**　I separated teacher instructions from dialogue and gave incomplete material a review queue.
3. **Route by speaker**　I added per-speaker previews and a recording export with subtitles, so the editor can check the final pacing.

Play At the library in Harbor 7. Mia and Leo arrange to meet after class. Switch to Meadow 7 and the same title now opens Jo and Pat’s conversation about a bird guide. Preview a line, adjust a speaker’s voice and speed, then generate the full recording, separate tracks and subtitles.

</details>

[Case study](https://rita020903.github.io/Rita020903/#listening-lab) · [Live demo](https://rita020903.github.io/Listening-Lab/?lang=en) · [Source](https://github.com/Rita020903/Listening-Lab) · [Tests](https://github.com/Rita020903/Listening-Lab/blob/main/tests/test_pipeline.py)

### 06 · [Talent Match](https://github.com/Rita020903/Talent-Match) — Recruiting agent

**Does “helped a colleague maintain a weekly SQL report” show ownership?**

I helped a recruiting team match résumés to open roles. In my public rebuild I wrote fictional job descriptions and résumés to test how much a recruiter can safely infer from a single line.

I show the words behind each recommendation. A missing detail becomes an interview question, and the recruiter can correct an evidence label and regenerate the brief. The hiring decision stays with the team.

<details>
<summary>See the product, design choices and walkthrough</summary>

[![Three fictional résumés with the relevant verbs highlighted, evidence labels and different interview questions.](https://rita020903.github.io/Talent-Match/docs/screenshots/demo-en.jpg)](https://rita020903.github.io/Talent-Match/?lang=en)

1. **Break down the role**　I turned each requirement into a separate question that a reviewer can check against the résumé.
2. **Distinguish the verbs**　I checked what “handled”, “maintained independently” and “helped” said about ownership, even when all three résumés mentioned the report.
3. **Make a correction visible**　I kept the supporting quote, the reviewer’s note and the revision history alongside the regenerated brief.

Select Operations Analyst Intern and the requirement to own weekly SQL reporting. C01 handled the report, C02 maintained it independently and C03 helped a colleague. Only C02 explicitly states independent ownership. Compare the follow-up questions, check a quote in context and regenerate the brief after human review.

</details>

[Case study](https://rita020903.github.io/Rita020903/#talent-match) · [Live demo](https://rita020903.github.io/Talent-Match/?lang=en) · [Source](https://github.com/Rita020903/Talent-Match) · [Tests](https://github.com/Rita020903/Talent-Match/blob/main/tests/test_agent.py)

## Team project

[U Use](https://github.com/Rita020903/U-Use) is a campus marketplace for students to arrange sales, rentals and swaps. The [refactored branch](https://github.com/Rita020903/U-Use/tree/refactor/marketplace-product) follows a listing through reservation, handoff and return.
