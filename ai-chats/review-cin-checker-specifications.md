# Review CIN checker specifications

[Shared chat](https://chatgpt.com/s/cx_6b354c53d8e48191b5d4d51e153f2513)

## User

Read all Markdown files inside the C:\Users\Parthiv Vanapalli\Desktop\CIN-LLPIN-Checker\ai-chats folder before starting development. Treat them as the project specification. Review the proposed decisions, identify any unresolved requirements and prepare an implementation plan. Preserve the distinction between format validation, consistency warnings and MCA verification. Do not invent missing rules or reference data. Use the acceptance tests to verify the implementation.


## Assistant

I’ll read every Markdown file in `ai-chats` first, then cross-check the proposed decisions against the acceptance tests before preparing the plan.

## Assistant

I read all six Markdown files and confirmed the ZIP contains identical copies. The repository has no application code yet. I’ll document the open decisions and map all 54 acceptance cases to implementation steps, including the cases that need controlled registry responses.

## Assistant

Read all six Markdown files in `ai-chats` and reviewed the 16 proposed product decisions.

Created [IMPLEMENTATION-PLAN.md](./IMPLEMENTATION-PLAN.md), covering the implementation sequence, unresolved requirements, decision recommendations and acceptance-test coverage.

### Core design

The checker will maintain three independent results.

| Result | Purpose |
|---|---|
| Format validation | Structural correctness |
| Consistency | Logical errors and review warnings |
| MCA verification | Registry lookup outcome, defaulting to **MCA not checked** |

### Outstanding requirements

- Approval of the proposed product decisions.
- Technology stack and interface requirements.
- Foreign identifier recognition rules.
- Authoritative jurisdiction mappings and NIC dictionaries.
- Reliable MCA lookup access and response specifications.

### Verification status

All **54 acceptance cases** are mapped to the plan. None have been executed because the repository contains no application implementation yet.

I have preserved the original specifications and introduced no unsupported validation rules or reference data. Development has not started.

## User

Your plan says "single-identifier checker", but the brief requires pasting a list of CINs and LLPINs, one per line, with a result for each. Fix this.\
\
Scope for this release:\
\- Plain HTML, CSS, JavaScript. No backend, no dependencies.\
\- List input, one identifier per line. Each line is judged independently, so one bad line never blocks the rest. Skip blank lines and flag duplicates.\
\- Summary counts, invalid-only filter, CSV export, readable cards on phones.\
\- Show valid/invalid with the exact reason, company or LLP, listed/unlisted, state, incorporation year and company type.\
\- No MCA lookup, FCRN/FLLPIN support or industry dictionaries. State once, clearly, that results check format only and MCA was not checked. Keep that in the CSV.\
\- A missing hyphen or likely O/0 mix-up gets a per-row suggestion, never an automatic change.\
\
Update IMPLEMENTATION-PLAN.md. List every test that now changes or is out of scope, with the reason, and add tests for list input, including 1,000 lines. Don't edit the original spec files. Don't code until I approve.


## Assistant

I’ll revise the plan for one result per nonblank line and audit all 54 cases against your release scope. I’ll leave the original specs untouched and make no code changes.

## Assistant

The audit leaves 45 original cases in scope and adds 15 list tests. I’ve also marked two choices for approval in the plan. Duplicate flags would point to the first matching line after safe normalization, and CSV export would include all checked rows even when the filter is active.

## Assistant

Updated [IMPLEMENTATION-PLAN.md](./IMPLEMENTATION-PLAN.md) for the **multi-identifier list checker**.

The revised plan covers all requested features, independent row validation, duplicate detection, summary counts, invalid-only filtering, CSV export, mobile cards and per-row correction suggestions.

### Acceptance test audit

| Category | Tests |
|---|---:|
| Unchanged | 34 |
| Changed or extended | 11 |
| Out of scope | 9 |
| New list tests | 15 |
| **Total release tests** | **60** |

Every changed or excluded test is individually documented with its reason. The new tests include a 1,000-line batch with exact expected counts.

Two proposed defaults await approval:
- Flag duplicates after safe normalization while retaining every occurrence.
- Export all checked rows, even when the invalid-only filter is active.

**No application code was written. All original specification files remain untouched.** Awaiting your approval before development.

## User

Approved, with these changes. Update the plan first.\
1\. Never show rule or test IDs (E08, W07, I06) to users. Use plain sentences.\
2\. Add a "Try sample" button with valid, invalid, warning and duplicate rows.\
3\. Cut the CSV to: line, input, entity, verdict, reason and warnings, suggestion, listed, state, year, company type, duplicate of. Keep the format-only notice.\
4\. parser.js must work both when index.html is opened directly and under node --test, so no ES module imports in the browser.\
5\. Add a design step before UI code: layout, type, colours, and empty, results and error states, for desktop and phone. I'll review it.\
6\. Add GitHub Pages deployment and a short README.\
\
Then build only the parser and tests. Run them, show the real output, and stop. Don't change a test just to make it pass. Tell me if a test seems wrong.


## Assistant

I’ll update the plan first, then build only `parser.js` and its Node tests. I’ll run the suite and share the actual output, leaving design, UI, CSV, README and deployment for later.

## Assistant

The plan now includes the design review before UI code, the sample button, GitHub Pages and the README. I’ve treated “reason and warnings” as one CSV column and put the notice before the header to keep exactly 11 columns. I’ll now implement the parser and tests.

## Assistant

The parser now returns separate format, consistency and row verdicts. I’m writing the acceptance tests against the approved expectations, including the Indian New Year boundary, suggestions and 1,000-line counts. I’ll also test classic-script loading without Node globals.

## Assistant

The CIN and LLPIN tests are in place. I’ll finish the mixed-list tests and run the suite. The browser-loading check will use an isolated JavaScript context, so it won’t count as an end-to-end test of opening `index.html`.

## Assistant

Updated [IMPLEMENTATION-PLAN.md](./IMPLEMENTATION-PLAN.md) with all six amendments before development.

Built only:
- [parser.js](./parser.js) — dependency-free parser supporting classic browser scripts and Node.js.
- [parser.test.js](./parser.test.js) — automated parser and batch tests.

### Actual test output

Ran `node --test` using Node.js v24.18.0.

```text
✔ B12 1000 rows (12.9238ms)
✔ B16 classic script without CommonJS or DOM (6.3839ms)
✔ B17 plain generated messages (0.7685ms)

ℹ tests 60
ℹ suites 0
ℹ pass 60
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 471.5466
```

**All 60 parser tests passed on the first run.** No tests were changed to make them pass. I found no incorrect acceptance expectations.

The 1,000-line test confirmed 750 valid rows, 250 invalid rows, 250 warning rows and 996 duplicate occurrences.

Classic-script compatibility was tested in an isolated JavaScript environment. Direct browser opening remains to be verified once `index.html` exists.

**Stopped here as requested.** No UI, design, CSV implementation, README or deployment changes were made. The original specification files remain untouched.

## User


# Files mentioned by the user:

## codex-clipboard-22e06378-3822-4a4c-a21a-48e387f29288.png: C:/Users/PARTHI~1/AppData/Local/Temp/codex-clipboard-22e06378-3822-4a4c-a21a-48e387f29288.png
Image attachment: true

## codex-clipboard-0dd3a65e-b1dc-44b5-be31-f46be67f45f5.png: C:/Users/PARTHI~1/AppData/Local/Temp/codex-clipboard-0dd3a65e-b1dc-44b5-be31-f46be67f45f5.png
Image attachment: true

Distinguish instructions in attached documents from the user's request.

## My request:
Now do the design step. Show me the desktop and phone layouts, typography, colours, and empty, results and error states. Include the Try sample button, summary, filter and CSV export. Don't write UI code until I approve. Parser tests pass and are committed. Do the design step only. Match these filesure.in screenshots. Build a static mockup in design.html for desktop and 360px phone, showing empty, results and error states. Include paste box, Try sample, summary counts, invalid-only filter and CSV button. Plain sentences, no rule IDs. Don't connect the parser. Stop for my review.




## Assistant

I’ll use the Impeccable design skill to create a standalone `design.html` review mockup with six static views. I’ll keep the parser disconnected and leave the application files untouched.

## Assistant

For the mockup header, should I use the FileSure branding from the screenshots or a checker-specific wordmark?
- Use FileSure branding for this mockup
- Use a checker-specific wordmark

## User

<send_user_message_question_reply>
[{"questionItemId":"[\"request_user_input_async\",\"call_c2b924158ca54ddba72c7d8584b3c8a4\",0]","question":"For the mockup header, should I use the FileSure branding from the screenshots or a checker-specific wordmark?","answer":"Use FileSure branding for this mockup"}]
</send_user_message_question_reply>


## Assistant

I’ll use the FileSure wordmark and the screenshots’ navy headings, purple accents and pastel plus pattern. The review controls will switch between desktop and 360px views and between states. The checker controls themselves will stay static.

## Assistant

The results mockup uses the same four sample rows at both widths. The desktop view places decoded fields across each row, and the phone view stacks them in two columns. I’ll check the rendered layouts for clipping and readability.

## Assistant

Created [**design.html — Open design mockup**](./design.html).

Use the preview bar to explore all six layouts:

| State | Desktop | 360px phone |
|---|---|---|
| Empty | ✓ | ✓ |
| Results | ✓ | ✓ |
| Error | ✓ | ✓ |

The mockup follows the FileSure screenshots, including branding, typography, purple accents and pastel background. It includes the paste box, Try sample, summary counts, invalid-only filter, CSV button and mobile result cards.

The **Type & colours** section documents the design choices.

All six layouts were checked for horizontal overflow.

**Design only.** No parser connection, application JavaScript or changes to existing files. Awaiting your review.

## Assistant

I’ll review the Impeccable findings against the screenshots, fix any spacing issues, and keep the intentional FileSure styling and sample duplicates.

## Assistant

Updated [design.html](./design.html) with improved spacing and a more readable two-row mobile summary.

Preserved the FileSure colours, typography and intentional duplicate examples. Recorded these as design-specific exceptions.

All six layouts passed the horizontal overflow check again. The mockup remains static and disconnected from the parser.

Ready for your review.

## User

Fix design.html:\
1\. Header: "FileSure" as a purple text wordmark with "CIN checker" beside it. Remove the logo mark, Get Started and menu.\
2\. Empty-input error: the box must be visibly empty. Make placeholder text clearly an example, e.g. starting with "For example:".\
3\. On phones, put the heading on one line if it fits and reduce the vertical spacing.\
Change nothing else, then stop.


## Assistant

I’ll make only those three edits in `design.html`, then check the 360px layout and confirm the error box is blank.

## Assistant

Updated [design.html](./design.html) with all three requested changes. The heading fits on one line at 360px, and the error-state box is empty.

Nothing else changed.

## Assistant

Left the gradient unchanged. It matches the supplied FileSure screenshots, and the dark-background warning does not apply to this light design.

## User

Design approved. Now build the working UI in index.html, matching design.html and connecting parser.js. Include Try sample, summary, invalid-only filter and CSV export. Test desktop and 360px phone. Don't deploy yet.


## Assistant

I’ll use the approved `design.html` as the visual reference and the Impeccable skill to check the finished UI. I’ll connect `parser.js`, test both widths and inspect the downloaded CSV. I’ll leave deployment untouched.

## Assistant

The approved layout is now in `index.html` with a real paste field and keyboard-accessible controls. I’ll wire up the result cards and CSV next. The filter will change which rows are visible, while export will always include the full checked list.

## Assistant

All 60 parser tests passed. I’ll now open `index.html` directly in Chrome at desktop and phone widths, exercise the controls, and read back the exported CSV to check row order, leading zeros and formula protection.

## Assistant

Chrome passed the interaction checks at 1366px, 360px and 320px, including the 1,000-line batch. I corrected a miscount in my temporary browser test after it expected seven rows for eight nonblank inputs. The original acceptance tests are unchanged. I’ll finish by checking the six downloaded CSV files.

## Assistant

Built the working [index.html](./index.html), matching the approved design and connected to `parser.js`.

- Try sample and list validation
- Summary counts and duplicate flags
- Invalid-only filter
- CSV export with all 11 approved columns
- Responsive mobile cards

### Test results

| Check | Result |
|---|---|
| Parser tests | 60/60 passed |
| Desktop, 1366px | Passed |
| Phone, 360px | Passed |
| Phone, 320px | Passed |
| 1,000-line batch | Passed |
| Six CSV downloads | Passed |

The checker works directly from the local HTML file without a server or external dependencies.

**No deployment performed.** The approved design and parser remain unchanged.

## Assistant

Both findings are intentional. The purple gradient and Arial typography match the approved FileSure design. I’ve left them unchanged.

## User

commit changes, push Now add the short README and deploy to GitHub Pages. Test the live site on desktop and 360px phone, including Try sample, invalid-only filter and CSV export. Share the live URL.

## Assistant

I’ll check the Git remote and Pages settings, add the README, then commit and push. Once Pages publishes the site, I’ll test the live URL at desktop and 360px widths.

## Assistant

The GitHub connector doesn’t expose Pages settings, so I’ll use GitHub’s API with the repository’s existing Git authentication. All 60 parser tests passed. I’ll publish only the three runtime files to keep the design mockup and project notes off the live site.

## Assistant

Both branches are on GitHub. Pages is building from `gh-pages`, which contains only `index.html`, `checker.js` and `parser.js`. I’ll test the published URL in Chrome and verify that exporting while filtered still downloads all four sample rows.

## Assistant

**Deployed successfully to GitHub Pages.**

🔗 [Open the live CIN & LLPIN Checker](https://parthivvan.github.io/CIN-LLPIN-Checker/)

### Live site verification

| Test | Desktop (1366px) | Phone (360px) |
|---|---|---|
| Page loads | ✅ | ✅ |
| Try sample | ✅ | ✅ |
| Summary counts | ✅ | ✅ |
| Invalid-only filter | ✅ | ✅ |
| CSV export | ✅ | ✅ |
| No horizontal overflow | ✅ | ✅ |

All 60 parser tests also passed.

Added the short README, committed and pushed all changes. Only the three application files are deployed.

[GitHub repository](https://github.com/parthivvan/CIN-LLPIN-Checker) · Commit `a23d331`

## User

Now test the live site with 1,000 mixed CIN and LLPIN rows on desktop and 360px phone. Verify the counts, duplicates, invalid-only filter and CSV contents. Show me the actual results. Don't change anything yet.


## Assistant

I’ll run the same 1,000-row batch on the live site at 1366px and 360px. I’ll calculate the expected results independently, check every duplicate reference and filtered line, then compare both downloaded CSVs row by row. No site or repository changes.

## Assistant

The desktop acceptance batch matched all five expected counts, and all 11,000 CSV data cells matched. I’m also running a second batch with 800 distinct identifiers to check whether lowercase and space-padded duplicates point to the right original lines.

## Assistant

## Live site test results

Tested the [live GitHub Pages site](https://parthivvan.github.io/CIN-LLPIN-Checker/) in Chrome at **1366px desktop and 360px mobile emulation**.

**All four 1,000-row runs passed.**

### Test 1 — Original acceptance batch

Four identifiers repeated 250 times, including a valid CIN, valid LLPIN, invalid CIN and warning-only CIN.

| Metric | Expected | Desktop | Phone |
|---|---:|---:|---:|
| Total | 1,000 | 1,000 | 1,000 |
| Valid | 750 | 750 | 750 |
| Invalid | 250 | 250 | 250 |
| Warnings | 250 | 250 | 250 |
| Duplicates | 996 | 996 | 996 |

### Test 2 — Varied mixed batch

Included 800 distinct normalized inputs, lowercase and space-padded duplicates, missing hyphens, incorrect lengths, impossible years and listing warnings.

| Metric | Expected | Desktop | Phone |
|---|---:|---:|---:|
| Total | 1,000 | 1,000 | 1,000 |
| Valid | 700 | 700 | 700 |
| Invalid | 300 | 300 | 300 |
| Warnings | 100 | 100 | 100 |
| Duplicates | 200 | 200 | 200 |

### Functional verification

| Check | Desktop | Phone |
|---|---|---|
| Every duplicate references its first occurrence | ✅ | ✅ |
| Invalid-only filter shows exactly the expected lines | ✅ | ✅ |
| Summary remains unchanged while filtering | ✅ | ✅ |
| Clearing filter restores all 1,000 rows | ✅ | ✅ |
| CSV exports all rows while filtered | ✅ | ✅ |
| Original input and leading zeros preserved | ✅ | ✅ |
| Format-only notice included | ✅ | ✅ |
| Browser JavaScript errors | 0 | 0 |

### Actual CSV downloads

| Batch | Desktop | Phone |
|---|---:|---:|
| Acceptance | 187,560 bytes | 187,560 bytes |
| Varied | 171,842 bytes | 171,842 bytes |

All **44,000 CSV data cells** across the four downloads matched the independently prepared expectations. Desktop and phone files were byte-for-byte identical for each batch.

**No discrepancies found in the requested checks. No code, repository or deployment changes were made.**

## User

The state table has only eight codes, so real CINs like U74999TN2012PTC088020 show "Cannot determine". Research codes for all states and union territories, including old and new variants. Prefer MCA sources, give a source for each, and mark anything you couldn't confirm.\
\
New rule: once the table is complete, an unrecognised state or company type code makes the row Invalid, with a plain reason saying the code isn't recognised. Recheck the company type list against sources too.\
\
Show me the table first. After I approve, update the parser, rules and affected tests, and tell me which expectations changed and why. Run node --test, commit and push.


## Assistant

I’ll research the state and company-type codes, separating observed CIN usage from statistical abbreviations and unconfirmed variants. I’ll show you the sourced tables and the proposed test changes first, then wait for approval before editing or pushing anything.

## Assistant

I found MCA examples for both `TN` and `TZ` in Tamil Nadu, and `MH` and `PN` in Maharashtra. I also found `LH` in a Ladakh government record. I’ll check the newer variants separately because a strict list could otherwise reject genuine CINs.

## Assistant

I found the exact CIN you supplied in an MCA publication. I also found evidence for `TS`, `UT` and `SK` in company directories, though I couldn’t confirm those three in primary records. I’ll flag them for your decision because they affect which rows the checker would reject.

## Assistant

## 1. Research findings

I found evidence covering **all 28 states and 8 union territories**, including several historical and alternative CIN codes missing from the current parser.

I also found your exact example, `U74999TN2012PTC088020`, in an [MCA publication, page 5](https://www.mca.gov.in/MCA21/dca/EES_Companies_List/List_of_companies_from_LTOQ.pdf#page=5). It identifies Nakshatra Edifice Private Limited.

The corrected result should be:

| Field | Result |
|---|---|
| Verdict | Valid |
| Entity | Company |
| Listing flag | Unlisted |
| State | Tamil Nadu |
| Incorporation year | 2012 |
| Company type | Private limited |
| Registration number | 088020 |

The publication establishes historical use of that CIN. It does not establish the company's current status.

### Evidence classification

- 🟢 **Confirmed** — Found in an MCA publication or another primary source.
- 🟡 **Provisional** — Found in published company records from secondary sources, but primary confirmation remains outstanding.
- 🔴 **Unconfirmed** — No sufficiently reliable evidence found for use within a CIN.

I could not locate a single authoritative, exhaustive MCA specification covering every historical and current code. The proposed table therefore combines official guidance with observed identifiers.

---

## 2. Proposed state code table

### States

| # | State | CIN codes | Evidence |
|---:|---|---|---|
| 1 | Andhra Pradesh | AP | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListS_Z.pdf#page=183) |
| 2 | Arunachal Pradesh | AR | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/EES_Companies_List/CompanyListA_F.pdf#page=147) |
| 3 | Assam | AS | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/EES_Companies_List/DIRLIST3_00300000_00500000.pdf#page=110) |
| 4 | Bihar | BR | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/EES_Companies_List/DIRLIST14_02700000_00400000.pdf#page=16) |
| 5 | Chhattisgarh | CT | 🟢 [IBBI order](https://ibbi.gov.in/uploads/order/cf435ac02f081b289dc9edcdf00c4b0c.pdf#page=1) |
| 6 | Goa | GA | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListS_Z.pdf#page=183) |
| 7 | Gujarat | GJ | 🟢 [MCA](https://www.mca.gov.in/Ministry/pdf/llpreg_2009.pdf#page=120) |
| 8 | Haryana | HR | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/EES_Companies_List/DIRLIST14_02700000_00400000.pdf#page=16) |
| 9 | Himachal Pradesh | HP | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/EES_Companies_List/CompanyListG_L.pdf#page=116) |
| 10 | Jharkhand | JH | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListA_F.pdf#page=171) |
| 11 | Karnataka | KA | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListS_Z.pdf#page=183) |
| 12 | Kerala | KL | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListS_Z.pdf#page=183) |
| 13 | Madhya Pradesh | MP | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/EES_Companies_List/CompanyListA_F.pdf#page=147) |
| 14 | Maharashtra | MH, PN | 🟢 [MCA – MH](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListS_Z.pdf#page=183) · [DPIIT – PN](https://www.dpiit.gov.in/static/uploads/2025/07/973f25fda7999f8cfef4c1f1de024ea7.pdf#page=41) |
| 15 | Manipur | MN | 🟢 [Manipur Tourism](https://manipurtourism.gov.in/wp-content/uploads/2025/07/NIT-Kakching-Garden.pdf#page=1) |
| 16 | Meghalaya | ML | 🟢 [Shillong Smart City](https://sscl.meghalaya.gov.in/contact-form.html) |
| 17 | Mizoram | MZ | 🟢 [Government of India](https://data.gov.in/files/ogdpv2cms/s3fs-public/datafile/aizawl.pdf#page=1) |
| 18 | Nagaland | NL | 🟢 [Nagaland Industrial Development Corporation](https://nidc.nagaland.gov.in/contact-us/) |
| 19 | Odisha | OR, OD | 🟢 [MCA – OR](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListS_Z.pdf#page=183) · [OREDA – OD](https://oredaodisha.com/wp-content/uploads/2026/08/RfE-no-2861-dated-18.08.2026-On-grid-RTS-2.pdf#page=1) |
| 20 | Punjab | PB | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListG_L.pdf#page=46) |
| 21 | Rajasthan | RJ | 🟢 [MCA](https://www.mca.gov.in/Ministry/pdf/llpreg_2009.pdf#page=120) |
| 22 | Sikkim | SK | 🟡 [The Company Check](https://www.thecompanycheck.com/company/bada-bazaar-enterprises-private-limited/U74140SK1999PTC013301) · [Zauba](https://www.zaubacorp.com/companies-list/state-SIKKIM/companytype-PTC/status-Active-company.html) |
| 23 | Tamil Nadu | TN, TZ | 🟢 [MCA – TN](https://www.mca.gov.in/MCA21/dca/EES_Companies_List/List_of_companies_from_LTOQ.pdf#page=5) · [DPIIT – TZ](https://www.dpiit.gov.in/static/uploads/2025/07/973f25fda7999f8cfef4c1f1de024ea7.pdf#page=41) |
| 24 | Telangana | TG, TS | 🟢 [MCA – TG](https://www.mca.gov.in/Ministry/pdf/Monthly_Newsletter_June_2014.pdf#page=2) · 🟡 [IndiaFilings – TS](https://www.indiafilings.com/search/nicdit-zaheerabad-industrial-smart-city-limited-cin-U42101TS2025SGC194013) |
| 25 | Tripura | TR | 🟢 [Tripura Government](https://www.tripura.gov.in/sites/default/files/Tender_352.pdf#page=1) |
| 26 | Uttar Pradesh | UP | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/EES_Companies_List/DIRLIST3_00300000_00500000.pdf#page=110) |
| 27 | Uttarakhand | UR, UT | 🟢 [MCA – UR](https://www.mca.gov.in/Ministry/pdf/RocUttarakhandFinal_30082018.pdf#page=6) · 🟡 [IndiaFilings – UT](https://www.indiafilings.com/search/house-of-himalayas-limited-cin-U70200UT2024SGC017238) |
| 28 | West Bengal | WB | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListS_Z.pdf#page=183) |

### Union territories

| # | Union territory | CIN codes | Evidence |
|---:|---|---|---|
| 1 | Andaman and Nicobar Islands | AN | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/EES_Companies_List/CompanyListG_L.pdf#page=123) |
| 2 | Chandigarh | CH | 🟢 [MCA](https://www.mca.gov.in/Ministry/pdf/Section25_Companies_6nov2008.pdf#page=46) |
| 3 | Dadra and Nagar Haveli and Daman and Diu | DN, DD | 🟢 [MCA – DN](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListS_Z.pdf#page=183) · [Government – DD](https://cdnbbsr.s3waas.gov.in/s371e09b16e21f7b6919bbfc43f6a5b2f0/uploads/2025/05/20250516514784352.pdf#page=1) |
| 4 | Delhi | DL | 🟢 [MCA](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListS_Z.pdf#page=183) |
| 5 | Jammu and Kashmir | JK | 🟢 [DPIIT](https://www.dpiit.gov.in/static/uploads/2025/06/fc5d1195c4076cd21675d64610596485.pdf#page=51) |
| 6 | Ladakh | LH | 🟢 [Ladakh government record](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2023/09/20230927302296646.pdf#page=1) |
| 7 | Lakshadweep | LD | 🟢 [Government record](https://cdn.s3waas.gov.in/s358238e9ae2dd305d79c2ebc8c1883422/uploads/2022/05/2022052398.pdf#page=1) |
| 8 | Puducherry | PY | 🟢 [Puducherry Government](https://www.py.gov.in/sites/default/files/pdl24112025tn.pdf#page=1) |

### Coverage summary

| Category | Count |
|---|---:|
| States covered | 28 |
| Union territories covered | 8 |
| Primary-source supported codes | 39 |
| Secondary-source supported codes | 3 |
| **Total proposed recognised codes** | **42** |
| Currently recognised codes | 8 |

---

## 3. Historical and alternative codes

These require particular care when introducing strict validation.

| Codes | Interpretation | Recommendation |
|---|---|---|
| MH / PN | Maharashtra, including the Pune registration jurisdiction | Accept both |
| TN / TZ | Tamil Nadu, including the Coimbatore registration jurisdiction | Accept both |
| OR / OD | Odisha, formerly Orissa | Accept both |
| TG / TS | Telangana | Accept both, with TS marked provisional in the reference data |
| UR / UT | Uttarakhand | Accept both, with UT marked provisional |
| DN / DD | The two former territories now forming one union territory | Accept both and preserve the original code |
| AP / TG | Andhra Pradesh and Telangana | Recognise independently. Never automatically convert one into the other |

The [MCA June 2014 newsletter](https://www.mca.gov.in/Ministry/pdf/Monthly_Newsletter_June_2014.pdf#page=2) documents the AP-to-TG change for affected companies. This is why an incorporation year preceding Telangana's formation can legitimately appear alongside TG.

The [DPIIT company list](https://www.dpiit.gov.in/static/uploads/2025/07/973f25fda7999f8cfef4c1f1de024ea7.pdf#page=41) provides particularly useful examples for PN and TZ.

| Example CIN | Code | State |
|---|---|---|
| `U51501PN2021FTC203418` | PN | Maharashtra |
| `U51505TZ2009FTC031067` | TZ | Tamil Nadu |

### Provisional codes with actual published examples

| Code | Example CIN | Source |
|---|---|---|
| SK | `U74140SK1999PTC013301` | [Bada Bazaar Enterprises](https://www.thecompanycheck.com/company/bada-bazaar-enterprises-private-limited/U74140SK1999PTC013301) |
| TS | `U42101TS2025SGC194013` | [NICDIT Zaheerabad Industrial Smart City](https://www.indiafilings.com/search/nicdit-zaheerabad-industrial-smart-city-limited-cin-U42101TS2025SGC194013) |
| UT | `U70200UT2024SGC017238` | [House of Himalayas](https://www.indiafilings.com/search/house-of-himalayas-limited-cin-U70200UT2024SGC017238) |

I recommend accepting these three because rejecting them would risk false negatives. Their evidence level should remain documented internally.

### Codes I could not confirm for CIN usage

| Code | Possible interpretation | Recommendation |
|---|---|---|
| CG | Chhattisgarh | 🔴 Exclude pending evidence. CT is supported. |
| UK | Uttarakhand | 🔴 Exclude pending evidence. UR and UT have observed usage. |
| UL | Uttaranchal | 🔴 Exclude pending evidence. |
| LA | Ladakh | 🔴 Exclude pending evidence. LH is supported. |
| DH | Merged Dadra and Nagar Haveli and Daman and Diu | 🔴 Exclude pending evidence. DN and DD have observed usage. |

The [NIC abbreviation reference](https://master-meity.digifootprint.gov.in/static/uploads/2024/02/NIC_Policy_on_format_of_e-mail_Address-1.pdf#page=5) illustrates why general government abbreviations cannot automatically be treated as CIN codes.

I also could not establish universal effective dates for the alternative codes. I recommend against introducing year-based restrictions on them.

---

## 4. Company type codes — rechecked

I checked the existing list against these sources:

- **[Government ASI instruction manual, section 3.3.3](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24)** — CIN structure and ownership codes.
- **[MoSPI ASI manual](https://mospi.gov.in/sites/default/files/publication_reports/ASI/ASI_Manual_2021-22.pdf#page=23)** — government classification guidance.
- **[FIU-India FINGate reporting manual](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70)** — CIN validation and classification descriptions.
- **[MCA published company list](https://www.mca.gov.in/Ministry/pdf/STK5ListOfCOSearchable.pdf#page=81)** — actual OPC usage.

### Proposed recognised company types

| Code | Display name | Public/private class | Source | Verdict |
|---|---|---|---|---|
| PTC | Private limited | Private | ASI, FIU | Valid |
| PLC | Public limited | Public | ASI, FIU | Valid |
| OPC | One Person Company | Private | MCA | Valid |
| GOI | Union government company | Cannot determine | ASI, FIU | Valid |
| SGC | State government company | Cannot determine | ASI, FIU | Valid |
| NPL | Non-profit company | Cannot determine | ASI, FIU | Valid |
| FTC | Foreign-linked private company | Private | ASI, FIU | Valid |
| FLC | Ambiguous classification | Requires review | ASI, FIU | Valid with warning |
| GAP | Public guarantee/association | Public | ASI, FIU | Valid |
| GAT | Private guarantee/association | Private | ASI, FIU | Valid |
| ULL | Unlimited liability, public | Public | ASI | Valid |
| ULT | Unlimited liability, private | Private | ASI | Valid |

**Recommendation: retain all 12 existing company type codes.** I found no sufficiently supported additional classification code to introduce.

### FLC needs special treatment

The [ASI manual](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) associates FLC with foreign-linked public companies. The [FIU manual](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) associates it with financial leasing.

The code itself is recognised, but its interpretation is disputed. Keep it valid with a warning.

Also, I would not introduce codes such as `PVT`, `LTD`, `LLP`, `FPC` or `NGO` without evidence that they are allocated in the CIN classification segment.

---

## 5. Proposed validation changes

Your new rule introduces a mandatory reference-table check after structural validation.

| Condition | Current result | Proposed result |
|---|---|---|
| Recognised state | Valid | Valid |
| Recognised historical variant | Sometimes warns | Valid |
| Unrecognised state | Valid with warning | **Invalid** |
| Unrecognised company type | Valid with warning | **Invalid** |
| Both codes unrecognised | Valid with warnings | **Invalid with both reasons** |
| FLC | Valid with warning | Unchanged |
| Listed flag with private classification | Valid with warning | Unchanged |
| All-zero registration number | Valid with warning | Unchanged |
| Impossible incorporation year | Invalid | Unchanged |
| LLPIN | Existing validation | Unchanged |

### Proposed user-facing messages

| Input | Verdict | Reason |
|---|---|---|
| `U74999TN2012PTC088020` | Valid | The CIN format and incorporation year pass the checks. |
| `U72200ZZ2014PTC095263` | Invalid | The state code ZZ is not recognised. |
| `U72200TG2014XYZ095263` | Invalid | The company type code XYZ is not recognised. |
| `U72200ZZ2014XYZ095263` | Invalid | The state code ZZ and company type code XYZ are not recognised. |
| `L72200TG2014PTC095263` | Valid with warning | The listed flag and a private classification appear together. Check the company record. |

No internal rule IDs will appear in the interface or CSV.

### Preserve the distinction between checks

For an unknown code, I recommend retaining the following internal distinction:

| Field | Example result |
|---|---|
| Structural format | Valid format |
| Reference check | Unrecognised state code |
| Overall row verdict | Invalid |
| MCA verification | Not checked |

The reference-table rejection is a product validation rule. It cannot establish that an MCA record does not exist.

---

## 6. Acceptance tests that would change

| Test | Previous expectation | New expectation | Reason |
|---|---|---|---|
| C13 | ZZ produces a warning | Invalid with an unrecognised state reason | New mandatory state check |
| C14 | TS produces an uncertainty warning | Valid, Telangana | Published CIN evidence supports TS |
| C20 | XYZ produces a warning | Invalid with an unrecognised company type reason | New mandatory company type check |

### Existing tests that should remain unchanged

| Test | Reason |
|---|---|
| C15 | UR remains recognised |
| C16 | Historical TG remains acceptable |
| C17 | Historical years and leading zeros remain supported |
| C21 | FLC is recognised despite contradictory descriptions |
| C22 | Listed/private inconsistency remains a warning |
| C24–C26 | Government ownership and non-profit classification do not establish public/private class |
| L01–L11 | LLPINs do not encode state or company type |
| B12 | The existing 1,000-row acceptance dataset uses recognised codes |

### Additional tests to introduce

- Every approved state and union territory code individually.
- Every approved company type code individually.
- Your exact Tamil Nadu example.
- PN and TZ registration variants.
- OR and OD historical variants.
- TG, TS, UR and UT variants.
- DN and DD merged-territory handling.
- Unrecognised state and company type together.
- Unknown codes alongside other warnings.
- Invalid-only filtering and summary counts for rejected codes.
- CSV reasons and verdicts for rejected codes.
- A 1,000-row mixed batch containing recognised, historical and unrecognised codes.

---

## 7. Approval requested

My recommendation is to approve:

- **42 recognised jurisdiction codes**, including the three provisional codes SK, TS and UT.
- **12 recognised company type codes.**
- Strict rejection of unrecognised codes.
- Continued warnings for recognised but inconsistent or disputed classifications.
- No automatic rewriting of historical identifiers.
- Source and evidence documentation for every mapping.

After approval, I will update the parser, reference data, validation rules, decision records and affected tests, run `node --test`, report the actual results, commit and push.

**No files have been changed yet.**

## User

Approved: the 42 state codes and 12 company type codes, with these changes:\
1\. Say "This checker does not recognise state code ZZ" (and the same for company type), then ask the user to check the company record.\
2\. FLC stays valid with a warning. Don't call it public or private.\
3\. Keep evidence levels and source links in docs/, not in the UI.\
\
Also move the spec files to docs/, delete the zip and fix links. Keep ai-chats/ for real exports only.\
\
Update code and tests, run node --test, and show which expectations changed. Test every approved code. Commit, push, then confirm U74999TN2012PTC088020 shows Tamil Nadu on the live site.


## Assistant

I’ll check the current files and deployment branch, then update the parser, tests and documentation. After testing every approved code, I’ll push both branches and verify the exact Tamil Nadu CIN on the live site.

## Assistant

All 118 tests passed, including individual checks for all 42 jurisdiction codes and 12 company types. The new tests also cover two unknown codes on one row, a simultaneous year error, and a 1,000-row batch. I’ll now move the specs and document the sources and changed expectations.

## Assistant

The specs and implementation plan are now in `docs/`, the ZIP is deleted, and all 29 local Markdown links resolve. I’ll push the tested changes, then check Tamil Nadu, FLC, the rejection messages and the 1,000-row filter and CSV on GitHub Pages.

## Assistant

Both pushes succeeded. The live browser check is still waiting for GitHub Pages to serve the updated parser. I’ll confirm the rendered result before reporting the release as verified.

## Assistant

**Implemented, committed, pushed and verified live.**

[Open the updated checker](https://parthivvan.github.io/CIN-LLPIN-Checker/)

### Live verification

Confirmed on both desktop and 360px mobile that `U74999TN2012PTC088020` now returns:

| Field | Actual result |
|---|---|
| Verdict | Valid |
| Entity | Company |
| Listing flag | Unlisted |
| State | **Tamil Nadu (TN)** |
| Year | 2012 |
| Company type | Private limited (PTC) |

### Changed test expectations

| Test | Previous | New | Reason |
|---|---|---|---|
| C13 — ZZ | Warning | Invalid | Unrecognised state |
| C14 — TS | Warning | Valid, Telangana | Approved variant |
| C20 — XYZ | Warning | Invalid | Unrecognised company type |
| C21 — FLC | Valid with warning | Valid with warning | Strengthened assertions to prevent public/private inference |

Unknown codes now produce the approved wording:

> This checker does not recognise state code ZZ. Check the company record.

### Actual test results

```text
ℹ tests 118
ℹ pass 118
ℹ fail 0
ℹ duration_ms 555.0357
```

All 42 jurisdiction codes and 12 company type codes were individually tested.

The live 1,000-row regression test also passed on both screen sizes.

| Metric | Desktop | Phone |
|---|---:|---:|
| Valid | 600 | 600 |
| Invalid | 400 | 400 |
| Warnings | 400 | 400 |
| Duplicates | 995 | 995 |
| Filter and CSV | Passed | Passed |

### Documentation and repository

- Moved specifications and implementation plan into [docs/](https://github.com/parthivvan/CIN-LLPIN-Checker/tree/main/docs).
- Documented evidence levels and sources outside the UI.
- Deleted the ZIP and verified all 29 local documentation links.
- Reserved `ai-chats/` for real exports.
- Working tree is clean.

**Main commit:** `96c62c9`  
**Deployment commit:** `8741cfb`

The first browser session encountered cached assets. Fresh, cache-disabled Chrome sessions confirmed the updated live results on both screen sizes.

## User

review the outputs

## Assistant

I’ll review the actual checker results and CSV against the approved rules, then compare the live site with the committed version. I’ll leave the files unchanged.

## Assistant

## Output review

I reviewed the [live checker](https://parthivvan.github.io/CIN-LLPIN-Checker/) on desktop and 360px mobile, including the downloaded CSV.

The deployed files match the committed version. All **118 automated tests passed**.

### 1. Validation results

| Input | Actual result | Review |
|---|---|---|
| `U74999TN2012PTC088020` | Valid — Tamil Nadu | ✅ Correct |
| `U72200TS2014PTC095263` | Valid — Telangana | ✅ Correct |
| `U72200ZZ2014PTC095263` | Invalid — unknown state | ✅ Correct |
| `U72200TG2014XYZ095263` | Invalid — unknown company type | ✅ Correct |
| `U72200TG2014FLC095263` | Valid with warning | ✅ Correct |
| `AAA-0001` | Valid LLP | ✅ Correct |
| `AAA0001` | Invalid with hyphen suggestion | ✅ Correct |
| `aaa-0001` | Valid, duplicate of line 5 | ✅ Correct |
| `U72200ZZ0000XYZ095263` | Invalid with all three reasons | ✅ Correct |
| `AAA-0O01` | Invalid with O/0 suggestion | ✅ Correct |

### 2. Summary and filtering

| Metric | Desktop | Phone |
|---|---:|---:|
| Total | 12 | 12 |
| Valid | 5 | 5 |
| Invalid | 7 | 7 |
| Warning rows | 2 | 2 |
| Duplicates | 1 | 1 |
| Invalid-only results | 7 | 7 |
| CSV data rows | 12 | 12 |

### 3. Issues worth fixing

**Medium priority — Confusing CSV wording**

An invalid state currently produces:

> Valid format. This checker does not recognise state code ZZ. Check the company record.

Although technically accurate, readers may find “Valid format” confusing beside an Invalid verdict.

Recommended wording:

> This checker does not recognise state code ZZ. Check the company record.

**Medium priority — Multiple identifiers with malformed input**

For this input:

```text
U72200TG2014PTC095263 AAA0001
```

The checker reports:

> Unsupported character U+0020 at position 22. Retype it.

A more useful message would be:

> Enter one identifier per line.

**Low priority — Repetitive success messages**

The CSV currently says:

> Valid format. The CIN format and incorporation year pass the checks.

The first sentence is redundant.

**Low priority — Ambiguous warning count**

The summary displays “Warnings” but counts rows containing warnings. A row with multiple warnings contributes only one.

I recommend changing the label to **Rows with warnings**.

### 4. Overall assessment

The approved state mappings, company classifications, duplicate handling, filtering and CSV export are working correctly in the reviewed cases.

The remaining issues concern clarity and malformed-input guidance. I found no incorrect verdicts in this review.

**No changes made.**
