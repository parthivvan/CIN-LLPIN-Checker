# CIN and LLPIN list checker — implementation plan

**Approved with amendments.** This release follows the revised list brief. It supersedes conflicting single-input and integration assumptions in the [draft specification](README.md). The approved reference checks apply to all CIN rows.

## Release contract

Build a local page using plain HTML, CSS and JavaScript. It must work when opened directly, without a server, dependencies, build step or network requests. No MCA lookup, simulated matches, FCRN/FLLPIN recognition, industry dictionaries or activity descriptions.

Paste a mixed list, one identifier per line. Check every nonblank line independently and retain input order. Show this notice once above the results and once in a CSV preamble, including when the invalid-only filter is active.

> Format checks only. MCA was not checked.

### How to read a result

| Row verdict | Format | Consistency | Reason shown |
|---|---|---|---|
| Valid | Valid format | No issues detected | Matches the CIN or LLPIN pattern and passes applicable year checks |
| Valid | Valid format | Review required | Show the passing reason and each warning separately, e.g. W07 for L with PTC |
| Invalid | Valid format | Impossible value | Invalid incorporation year, with E08 for zero or E09 for a future year and the applicable Indian year |
| Invalid | Valid format | Unrecognised code | Name the unknown state or company type and ask the user to check the company record. |
| Invalid | Invalid format | Not evaluated | Specific structural failure, affected field, position where applicable, expected value and what was found |

The summary and filter use the **row verdict**. A duplicate flag changes neither format nor consistency. A warning alone never makes a row invalid. MCA verification is outside the verdict. Do not imply issuance, current trading, legal status or compliance anywhere, including accessible labels.

## Implementation sequence

Use parser.js as a classic script exposing CinLlpParser when index.html opens directly and as a CommonJS module under node --test. No browser imports, DOM dependency or packages. Rule and test IDs in this plan and test names are internal only. Use plain sentences in all output, including warnings, suggestions, accessible text and CSV.

1. **Read the list.** Split on CRLF, LF or CR before normalization. Retain the physical line number starting at 1 and exact original text without its line ending. Skip blank and spaces-only lines. An empty batch clears prior results, shows E01 once, resets counts and disables export. Editing the input clears stale rows, counts, duplicate flags and export data.
2. **Check each line independently.** Apply the [validation rules](02-validation.md) within the line. Record safe changes I01–I03. Never combine lines, split multiple identifiers on one line into results, or stop the batch for a bad row. For two identifiers on one line report “Enter one identifier per line.” For an undetermined family show both expected patterns. Infer family from structure, never length alone. Do not guess a foreign type.
3. **Explain errors and suggestions.** Detect hidden characters before length checks, then check length before fixed positions. Use one-based character positions, preserve the original and highlight the offending character or gap. Prefer field errors for misplaced letters or digits and E14 for a wrong separator. Stop decoding that row on structural failure. For AAA0001 show “Missing hyphen after position 3” and suggest AAA-0001. For O in a digit slot or 0 in a letter slot, show the field error and W11 with the position and possible alternative. Keep I/1 review guidance from the draft. Never substitute, pad, merge or silently accept a suggestion. The user edits the line and checks again.
4. **Decode supported fields.** Follow the [field rules](01-field-rules.md) and [reference tables](03-reference.md). Keep codes and zero-padded segments as text. Compare the four-digit year to the calendar year in Asia/Kolkata. Preserve the format verdict for E08/E09. Keep raw fields visible with warnings. Do not infer missing mappings.
5. **Run parser tests and stop.** Check both loading modes and the parser portions of the cases below. Report actual results separately from pending interface tests.
6. **Design for review before UI code.** Present desktop and phone layouts for empty, results and error states, with type scale, font choices, colours, contrast, control placement and card behavior. Include the filtered empty state and inline row errors. Wait for user review and approval before building the interface.
7. **Summarize and display.** Add a “Try sample” button with a valid CIN, a malformed LLPIN, a warning-only CIN and a duplicate of the valid CIN.  Show total nonblank rows, valid, invalid, rows with warnings and duplicate occurrences. Valid plus invalid equals total. Warning and duplicate counts can overlap other counts. Provide an invalid-only toggle with visible count and an empty state. Keep full totals and original line numbers. On phones use stacked cards with labeled values, wrapping identifiers, readable reasons and suggestions, and no horizontal scrolling. Use text as well as color.
8. **Export CSV locally.** Put the shared notice in one preamble record before the header. Use exactly these 11 columns in order — line, input, entity, verdict, reason and warnings, suggestion, listed, state, year, company type, duplicate of. Combine reason and warnings in one cell using plain sentences. Preserve leading zeros in the original input. Quote and escape fields, protect against spreadsheet formula execution and verify the actual UTF-8 download.
9. **Document and deploy.** Write a short README covering direct opening, list use, format-only limits, CSV preamble and node --test. After UI and export verification, deploy the static files to GitHub Pages using relative paths and smoke-test the published sample, filter and download.

### Field display

- **Company (CIN)** — Show encoded listed/unlisted, registration jurisdiction, incorporation year and company type. Keep class and ownership distinct. Show raw activity code and registration number. Unknown codes invalidate the row. Preserve both codes. FLC remains valid with W06 and undetermined class. Never infer private from U or public from L.
- **LLP (LLPIN)** — Show Limited Liability Partnership, series and four-digit number. State and year are not encoded. Listing and company classification are not applicable. Include I06.
- **Structural failure** — Show the original, line number, likely family only when supported, verdict and precise reason. Leave decoded fields unevaluated. A suggestion is separate from the normalized value.

## Approved decisions

The [decision register](05-decisions.md) includes the approved code checks. D14–D15 follow the revised scope with one shared notice. D10 and D13 use per-row suggestions. D05–D06 retain raw codes and W03 for 00000 only. D01, D03–D04, D08–D09, D11–D12 and D16 retain their proposed defaults, including year only, zero-suffix warnings and the configurable, unofficial pre-1800 review threshold.

The following are product choices where the brief leaves behavior open. They are not additional identifier rules.

| Choice | Proposed behavior |
|---|---|
| Duplicate key and count | Compare after safe normalization only, including invalid rows. Keep the first occurrence unmarked. Flag every later occurrence with the first physical line number. Count each occurrence in totals. Never use a suggested correction as a key. |
| Whitespace and previews | Skip space/tab-only lines. Trim outer spaces and tabs, uppercase ASCII and normalize the documented en dash at the LLPIN separator. Keep hidden characters detectable. Show suggested edits for unambiguous spacing, labels or trailing punctuation. Leave these rows invalid until the user edits and rechecks. |
| Export scope | Export the full checked list even when filtered. Label the action “Export all rows (CSV)”. Keep the notice outside the 11 data columns. |
| Evidence limits | Use only approved jurisdiction variants. Do not invent effective dates, historical links or NIC meanings. Apply W12 only with supplied evidence, never from similar rows alone. Use S12 for the evidence-backed C33 test. |

## Audit of the original acceptance tests

Use [04-tests.md](04-tests.md) with the supplied base CIN, changing only the named segments. Fix the Indian year at 2026 and repeat C10 in 2027. Run retained examples as individual lines and in mixed batches. Shared presentation changes apply throughout. The table lists every case whose named expectation changes or leaves scope.

| ID | Disposition | Revised check and reason |
|---|---|---|
| C01 | Changed | Keep all decoded values. Verify the MCA notice once for the batch because the status is shared. |
| C02 | Changed | Skip blank lines among results. E01 and reset apply only to an entirely empty batch. |
| C06 | Changed | Require the per-row O/0 suggestion alongside E05. W11 was optional. |
| C09 | Extended | E08 retains valid format and impossible consistency. Count the row as invalid for the new summary and filter. |
| C10 | Extended | Count 2027 as invalid under E09 in 2026 and valid in 2027, preserving valid format both times. |
| C13 | Changed | ZZ now invalidates the row because the state code is outside the approved list. |
| C14 | Changed | TS maps to Telangana without a warning because the variant is approved. |
| C20 | Changed | XYZ now invalidates the row because the company type is outside the approved list. |
| C31 | Out of scope | Conflicting NIC dictionaries require a dictionary feature excluded from this release. |
| C32 | Changed | Two CINs on separate lines produce two results. Two on one line produce one invalid row with guidance. Neither blocks other lines. |
| L03 | Changed | Missing hyphen gives an invalid row with a suggestion. Remove the blocking confirmation step. Recheck after manual correction. |
| L06 | Changed | Require the position-specific O/0 suggestion alongside E13 because the hint is no longer optional. |
| L11 | Changed | Preserve the original and show the spacing preview on that invalid row. Other lines proceed without confirmation. |
| R01 | Changed | Assert one shared format-only notice and no verification badges or network requests. |
| R02 | Out of scope | Active exact matches require MCA lookup. |
| R03 | Out of scope | Struck-off matches require registry status. |
| R04 | Out of scope | W13 requires a completed search. |
| R05 | Out of scope | No registry service can time out, rate-limit or issue a CAPTCHA. |
| R06 | Out of scope | W14 requires registry data to compare. |
| R07 | Out of scope | No asynchronous lookup exists. B09 covers stale local results after edits. |
| R08 | Out of scope | No registry-supplied LLP state or date. Keep the L01 decoding limits. |
| R09 | Changed | Test CSV specifically, including row reasons, warnings, leading zeros and the shared notice once. No copy feature required. |
| R10 | Out of scope | Foreign identifier recognition and routing are excluded. |

**Unchanged named expectations** — C03–C05, C07–C08, C11–C12, C15–C19, C21–C30, C33, L01–L02, L04–L05 and L07–L10. C33 retains separate checks with and without documented historical evidence. C19 retains W03 for 00000 without a dictionary. All warning-only rows remain valid.

**Original coverage** — 31 unchanged, 14 changed or extended, 9 out of scope. That leaves 45 original cases for this release.

## Additional list acceptance tests

Use the C01 base CIN and L01 LLPIN wherever “base” and “LLP” appear below. Check rendered results and actual exported content after implementation.

| ID | Input or action | Expected |
|---|---|---|
| B01 | Base, C03, LLP on successive lines | Three ordered results, two valid and one invalid. E02 on line 2, no partial decode, line 3 fully decoded. |
| B02 | Blank, base, spaces, tab, LLP, trailing newline. Repeat with LF, CRLF and CR | Only lines 2 and 5 appear. Total 2, no E01 or stray carriage returns. |
| B03 | Base, blank, lowercase base with outer spaces, base | Three valid rows. Lines 3 and 4 point to line 1. Two duplicates. Preserve original text and normalization notes. |
| B04 | AAA0001, AAA-0001, AAA–0001, AAA0001 | Two invalid, two valid. Only lines 3 and 4 are duplicates of 2 and 1 respectively. Suggestions never merge keys. |
| B05 | C06, L06, AAA0001, LLP | First three invalid with row-specific suggestions at positions 5, 6 and the gap after 3 respectively. No edits or prompts. Final row valid. |
| B06 | C22, C09, C03, LLP. Toggle invalid-only on and off | Total 4, valid 2, invalid 2, one warning row. Filter shows lines 2 and 3 only. Restore all four in order. |
| B07 | Two full CINs on one line followed by LLP | Line 1 invalid with one-per-line guidance. Line 2 valid. No splitting, merging or discarded results. |
| B08 | Check valid rows only, then invalid rows only | Invalid-only shows an explicit empty state for the first list and every row for the second. Counts remain accurate. |
| B09 | Replace a checked list with a different list, then clear it | No stale results, counts, duplicate references or downloads. Empty check produces one E01 and no export. |
| B10 | Export C17, C22, LLP, a repeated LLP and an invalid line containing a comma and quote while filtered | One notice, 11-column header and five data records in original order. Check duplicate reference, precise error and plain wording of the listing warning. Preserve 01403, 000586 and 0001 inside the input cells. |
| B11 | Check mixed results at 320 and 390 CSS pixels with a long malformed line | Cards wrap without clipping or horizontal page scrolling. Labels, reasons, suggestions, filter, notice and export remain readable and usable. |
| B12 | Repeat the four-line block base, LLP, C03, C22 exactly 250 times, no blanks | 1,000 results in order, 750 valid, 250 invalid, 250 warning rows and 996 duplicates. Invalid-only shows lines 3, 7, …, 999. Export all 1,000 records plus header and notice. Last row points to line 4. |
| B13 | Open the local page offline, check and export the list | All controls work without network access. One visible notice and one CSV notice. No claim of registry verification in visible or accessible text. |
| B14 | Enter a line beginning with a spreadsheet formula marker and a valid LLP on the next line | First row invalid, original visible as inert text, exported cell protected against formula execution. Second row unaffected. |
| B15 | Replace the O in the LLP series of AOA-0001 with 0 | A0A-0001 gets E12 and an O/0 suggestion at position 2. No automatic change. |

| B16 | Load parser.js via CommonJS and as a classic script without module globals | Both return equivalent results. Also verify direct file opening once the page exists. |
| B17 | Inspect generated messages, rendered text, accessible labels and CSV | No internal rule or test identifiers in generated text. Preserve the user’s own input. |
| B18 | Select Try sample | Four rows, three valid, one invalid, one warning row and one duplicate. |
| B19 | Open deployed GitHub Pages site | Relative assets load. Sample, filter and CSV work at the project URL. |

## Verification milestones

There are 64 release cases including 45 retained original cases and B01–B19. Run parser assertions now. Defer presentation, browser interaction, CSV and hosting assertions until those features exist. Passing a parser assertion does not verify the full user flow. Keep the 1,000-line check as a capacity test without imposing a maximum or timing threshold.
