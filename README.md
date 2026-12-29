# Rita Guo · AI & Data Products

English · [中文](https://github.com/Rita020903/Rita020903/blob/main/README.zh-CN.md) · [Portfolio](https://rita020903.github.io/Rita020903/) · [Résumé](https://rita020903.github.io/Rita020903/#resume)

I study data science at Xi’an Jiaotong-Liverpool University. I build tools for the person who has to make the next decision. Can we release this model? Can we accept this delivery? What evidence would explain this bill?

## Selected internship results

| Project | My contribution | Result or scope |
| --- | --- | --- |
| [AI QA Lab](https://rita020903.github.io/Rita020903/#ai-qa-lab) | Reconciled case counts across **11 languages** and checked where model and human judgments diverged. | Across comparable periods, the share of cases the team routed to manual processing fell by **about 20 percentage points**. |
| [Delivery Flow](https://rita020903.github.io/Rita020903/#delivery-flow) | Independently built collection and annotation dashboards, from the UI to the backend. | The team could trace a delay to a single item in a program involving **2 suppliers and about 300 annotators**. |
| [Cost Intelligence](https://rita020903.github.io/Rita020903/#cost-intelligence) | Independently developed v0 through v2 of a cost dashboard covering **20 projects**. | In one later review, I checked **35 independent totals**. Monthly costs and headcount reconciled after allocation. |

These figures describe my internship work and are anonymized. I rebuilt all six demos independently with fictional data or public material. The demo questions and examples below refer to those separate workspaces.

## Pick a starting point

**For AI product work**, try [AI QA Lab](https://rita020903.github.io/AI-QA-Lab/?lang=en&tour=1) and [Paper Radar](https://rita020903.github.io/Paper-Radar/?lang=en&tour=1). Look for the examples that disappear from a score, then follow a numerical claim back to the passage it came from.

**For data product work**, try [Delivery Flow](https://rita020903.github.io/Delivery-Flow/?lang=en&tour=1) and [Cost Intelligence](https://rita020903.github.io/Cost-Intelligence/?lang=en&tour=1). Trace a video through rework and acceptance, then reconcile a project overrun with the monthly total.

| Project & source | What to try | Guided demo |
| --- | --- | --- |
| [AI QA Lab](https://github.com/Rita020903/AI-QA-Lab) | Would you ship a model with 89.7% reviewer agreement? | [60s tour](https://rita020903.github.io/AI-QA-Lab/?lang=en&tour=1) |
| [Delivery Flow](https://github.com/Rita020903/Delivery-Flow) | A corrected video scores 100%. Is it ready for payment? | [60s tour](https://rita020903.github.io/Delivery-Flow/?lang=en&tour=1) |
| [Cost Intelligence](https://github.com/Rita020903/Cost-Intelligence) | How can one project run $15,000 over when the month is only $8,300 over? | [60s tour](https://rita020903.github.io/Cost-Intelligence/?lang=en&tour=1) |
| [Paper Radar](https://github.com/Rita020903/Paper-Radar) | How should the same paper read differently for three teams? | [60s tour](https://rita020903.github.io/Paper-Radar/?lang=en&tour=1) |
| [Listening Lab](https://github.com/Rita020903/Listening-Lab) | Two textbooks, one lesson title. Which script gets recorded? | [60s tour](https://rita020903.github.io/Listening-Lab/?lang=en&tour=1) |
| [Talent Match](https://github.com/Rita020903/Talent-Match) | Does “helped a colleague maintain a weekly SQL report” show ownership? | [60s tour](https://rita020903.github.io/Talent-Match/?lang=en&tour=1) |

The browser demos run in English and Chinese. Reload to reset the sample workspace. For a persistent workspace, download a project and run `python3 run.py` with Python 3.10 or later. Each repository includes its own setup instructions and tests.

## Six product decisions

### 01 · AI QA Lab — Multilingual evaluation

I checked delivery volumes for **about 117,000 cases**. When a reviewer selected one failure reason, the detail view used to show every rejected image. After the fix, I verified that the list and export agreed on the selected subset. We checked the quality of sampled releases separately from the routing rate.

**Demo question**　Would you ship a model with 89.7% reviewer agreement?

<details>
<summary>How it evolved and what to check</summary>

1. **Expose the gap**　My first public prototype showed what disappeared when a request timed out. The next question was which language had gone missing.
2. **Compare like with like**　The prototype already let me filter by language and compare both models on shared signs. I added retries by language and a history of the judgments before and after each edit.
3. **Keep the original verdict**　I separated a sign’s review history from the outcome of the whole submission. Accepting EN-01 leaves the original disagreement visible.

In Alignment, A agrees on 33 of 41 comparable signs and B on 26 of 29. On the same 29 signs, A agrees on 23 and B on 26. All eight Spanish requests to B timed out. After a Spanish retry, all eight return, but only six have human judgments. The shared set grows from 29 to 35. The other two still need review.

</details>

[Case study](https://rita020903.github.io/Rita020903/#ai-qa-lab) · [Live demo](https://rita020903.github.io/AI-QA-Lab/?lang=en) · [Source](https://github.com/Rita020903/AI-QA-Lab) · [Tests](https://github.com/Rita020903/AI-QA-Lab/blob/main/tests/test_scenario.py)

### 02 · Delivery Flow — Data operations

Suppliers managed the annotation teams. I compared stage throughput with time remaining, identified stalled handoffs and followed translation errors through recheck. Scene-level updates gave the team and suppliers a shared basis for reconciling completed work.

**Demo question**　A corrected video scores 100%. Is it ready for payment?

<details>
<summary>How it evolved and what to check</summary>

1. **Find the bottleneck**　I separated capture from annotation so a scene falling behind could be traced to a specific handoff and record.
2. **Follow the error**　I followed recurring translation issues across batches. One corrected delivery tells me what was fixed. Model gains need a repeat evaluation on the same cases.
3. **Reconcile accepted work**　Scene-level spreadsheet sync helped suppliers check completion. In my rebuild, the client’s acceptance unlocks reconciliation exactly once.

Open DF-0001, fix the reversed direction and submit the revision. The score moves from 2/3 to 2/2 because the edited line is awaiting review. Recheck it to reach 3/3. Send the video and accept it as the client to see one new item eligible for reconciliation.

</details>

[Case study](https://rita020903.github.io/Rita020903/#delivery-flow) · [Live demo](https://rita020903.github.io/Delivery-Flow/?lang=en) · [Source](https://github.com/Rita020903/Delivery-Flow) · [Tests](https://github.com/Rita020903/Delivery-Flow/blob/main/tests/test_domain.py)

### 03 · Cost Intelligence — Cost analytics

I connected the dashboard and its follow-up queries to the underlying records. When an invoice was missing, I kept the forecast visible and marked the actual cost as pending. Analysts could check for a late bill before calling a variance a saving.

**Demo question**　How can one project run $15,000 over when the month is only $8,300 over?

<details>
<summary>How it evolved and what to check</summary>

1. **Start with the ledger**　I built bilingual filters and drill-downs for labor and machine costs so the total could be reconciled with individual rows.
2. **Investigate the variance**　I separated changes in staffing from changes in unit cost. A missing business event leaves a possible explanation open for review.
3. **Keep the question in context**　I carried the project and metric into short follow-ups. In the public version, a reader can open the source rows behind each answer and return to the dashboard with that scope.

Ask which project is most over budget, then ask “Why?”, “What about CPH?” and “Last month?”. In October, Seabreeze Subtitles ran $15,000 over forecast. Other projects offset $6,700. Its external labor cost rose from $2,000 to $2,400 per FTE-month with staffing steady at 15 FTEs. I would check the rate agreement before naming a cause.

</details>

[Case study](https://rita020903.github.io/Rita020903/#cost-intelligence) · [Live demo](https://rita020903.github.io/Cost-Intelligence/?lang=en) · [Source](https://github.com/Rita020903/Cost-Intelligence) · [Tests](https://github.com/Rita020903/Cost-Intelligence/blob/main/tests/test_chat.py)

### 04 · Paper Radar — Research agent

**How should the same paper read differently for three teams?**

I built a daily paper digest on human data collection. I wrote the analysis from three perspectives, covering what to capture, how to process it and what a buyer could verify. In a later QA project I worked on personal recommendations and follow-up questions.

A shared reading list gives teammates a common reference. Personal feedback should change my queue without quietly changing theirs. A numerical answer should take me back to the passage that defines the number.

<details>
<summary>How it evolved and what to check</summary>

1. **Design for three readers**　The first digest translated a research result into a collection choice, a processing check and an acceptance question.
2. **Learn individual preferences**　In a second setting I added topic subscriptions and reader feedback. The public demo makes the effect of each rating immediate.
3. **Verify a follow-up**　I tied questions to the selected paper and worked through cross-language retrieval. The demo links each answer to a passage in the reading notes.

Rate a paper and inspect your ranking. Open CheckList, ask “What are the main findings?” and follow up with “What numbers support this?” Follow the citation to see what 13.5 and 5.8 count. Both are averages of tests written, so treating them as defects found would change the claim.

</details>

[Case study](https://rita020903.github.io/Rita020903/#paper-radar) · [Live demo](https://rita020903.github.io/Paper-Radar/?lang=en) · [Source](https://github.com/Rita020903/Paper-Radar) · [Tests](https://github.com/Rita020903/Paper-Radar/blob/main/tests/test_qa.py)

### 05 · Listening Lab — Audio workflow

**Two textbooks, one lesson title. Which script gets recorded?**

I used Coze to build a workflow that took in different editions of school textbooks. For this portfolio I designed a new editing and audio workflow using fictional lessons. The speaker routing and speech generation are my public redesign.

A title is a poor identifier. I keep the edition, unit and source text attached to a lesson. Editors can check the dialogue and speaker turns before spending time generating audio.

<details>
<summary>How it evolved and what to check</summary>

1. **Keep both editions**　I kept same-title lessons with different content and removed a repeated fragment from the same source.
2. **Flag an incomplete script**　I separated teacher instructions from dialogue and gave incomplete material a review queue.
3. **Route by speaker**　I added per-speaker previews and a recording export with subtitles, so the editor can check the final pacing.

Compare At the library in Harbor 7 and Meadow 7. One conversation is about meeting after class and the other about borrowing a bird guide. Nine fragments yield seven ready lessons, one incomplete script and one duplicate. Complete The missing notebook in Quality checks, confirm and save it, then preview Eli and Rae.

</details>

[Case study](https://rita020903.github.io/Rita020903/#listening-lab) · [Live demo](https://rita020903.github.io/Listening-Lab/?lang=en) · [Source](https://github.com/Rita020903/Listening-Lab) · [Tests](https://github.com/Rita020903/Listening-Lab/blob/main/tests/test_extract.py)

### 06 · Talent Match — Recruiting tools

**Does “helped a colleague maintain a weekly SQL report” show ownership?**

I helped a recruiting team match résumés to open roles. In my public rebuild I wrote fictional job descriptions and résumés to test how much a recruiter can safely infer from a single line.

I show the words behind each recommendation. A missing detail becomes an interview question, and the recruiter can correct an evidence label and regenerate the brief. The hiring decision stays with the team.

<details>
<summary>How it evolved and what to check</summary>

1. **Break down the role**　I turned each requirement into a separate question that a reviewer can check against the résumé.
2. **Distinguish the verbs**　I gave “mentioned”, “assisted” and “maintained independently” different interpretations even when the same keywords appeared.
3. **Make a correction visible**　I kept the supporting quote, the reviewer’s note and the revision history alongside the regenerated brief.

Choose Operations Analyst Intern (J01) and compare C01, C02 and C03. Only C02 explicitly describes independent maintenance of a weekly SQL report. For C03, I would ask which parts they wrote and who handled failures. Open a brief and follow a citation to verify it.

</details>

[Case study](https://rita020903.github.io/Rita020903/#talent-match) · [Live demo](https://rita020903.github.io/Talent-Match/?lang=en) · [Source](https://github.com/Rita020903/Talent-Match) · [Tests](https://github.com/Rita020903/Talent-Match/blob/main/tests/test_engine.py)

## Team project

[U Use](https://github.com/Rita020903/U-Use) is a campus marketplace for students to arrange sales, rentals and swaps. The [refactored branch](https://github.com/Rita020903/U-Use/tree/refactor/marketplace-product) follows a listing through reservation, handoff and return.
