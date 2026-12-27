# Validation and user-facing messages

[Field rules](01-field-rules.md) · [Tests](04-tests.md) · [Decisions](05-decisions.md)

These are proposed product rules. E08 and E09 are logical checks. The warning list is not an official MCA rejection list.

## Order of operations

1. Keep the original input. If empty, request input. If several identifiers appear, ask the user to select one. Never combine them.
2. Trim outer spaces, uppercase ASCII letters, and normalize a single common dash variant at the LLPIN separator. Show changes. Offer a preview for internal spacing, pasted labels, a missing hyphen or trailing punctuation. Validate the preview after acceptance.
3. Do not silently remove hidden characters, guess missing digits, pad with zeros or convert O/0, I/1. Explain the exact position.
4. Recognize a likely family from structure and any selected input type. Route recognized FCRN/FLLPIN inputs to “Unsupported identifier type”. Do not call a foreign entity invalid. When uncertain, show the two expected patterns.
5. Validate length before fixed positions. Show the most useful specific error. Skip dependent checks to avoid cascading messages. A structural error stops decoding and lookup.
6. Validate the year, decode supported fields and check consistency. Impossible years block a positive overall result even when the character pattern matches. Warnings keep the decoded fields visible.
7. Show registry status independently. Do not replace an old record or use a near match automatically.

## Hard errors

| ID | Condition | Suggested message |
|---|---|---|
| E01 | Empty after trimming | Enter a CIN or LLPIN. |
| E02 | Wrong overall length | A CIN has 21 characters. An LLPIN looks like AAA-0001. |
| E03 | Unsupported symbol, invisible character or non-ASCII lookalike | Check the highlighted character and retype it. |
| E04 | CIN position 1 outside L/U | A CIN starts with L or U. |
| E05 | CIN 2–6 contain a non-digit | Enter five digits for the industry code. |
| E06 | CIN 7–8 contain a non-letter | Enter two letters for the state code. |
| E07 | CIN 9–12 contain a non-digit | Enter four digits for the incorporation year. |
| E08 | Year 0000 | The incorporation year cannot be zero. |
| E09 | Year later than the current Indian calendar year | The incorporation year is in the future. |
| E10 | CIN 13–15 contain a non-letter | Enter three letters for the classification code. |
| E11 | CIN 16–21 contain a non-digit | The registration number must contain six digits. |
| E12 | LLPIN 1–3 contain a non-letter | An LLPIN starts with three letters. |
| E13 | LLPIN 5–8 contain a non-digit | An LLPIN ends with four digits. |
| E14 | Wrong LLPIN separator after normalization | Use a hyphen between the letters and digits. |

Prefer the field-specific error over E03 for an ordinary letter or digit in the wrong position. E08/E09 leave the format result intact but set consistency to **Impossible value**. Show “Invalid incorporation year” as the headline. E01 leaves format unevaluated.

## Mandatory code checks

After structural validation, check both codes against the [approved tables](03-reference.md). Keep valid format and mark the row invalid for any missing code. Use “Unrecognised code” for consistency unless an impossible year takes priority. Keep all reasons, raw codes and independent warnings. The former W01, W02 and W05 warnings are retired. Neither a duplicate nor a warning alone changes the verdict.

- This checker does not recognise state code ZZ. Check the company record.
- This checker does not recognise company type code XYZ. Check the company record.
- This checker does not recognise state code ZZ or company type code XYZ. Check the company record.

Use the actual codes in each message. The invalid-only filter includes these rows. The CSV keeps the reasons and separate warning text. Never infer public or private status for FLC.

## Warnings

| ID | Trigger | Display or action |
|---|---|---|
| W03 | Activity code unresolved in a loaded dictionary, or 00000 | Industry description unavailable. Do not guess. |
| W04 | More than one plausible classification meaning | Industry description depends on the NIC edition. |
| W06 | Disputed code such as FLC | Official sources differ. Check the company record. |
| W07 | L with PTC, OPC, FTC, GAT or ULT | Listed flag and private classification appear together. Check MCA records. |
| W08 | Exceptionally early year | Check the historical record. Proposed review threshold before 1800, configurable and unofficial. |
| W09 | CIN suffix 000000 | Registration number is all zeros. Allocation unconfirmed. |
| W10 | LLPIN suffix 0000 | Numeric component is all zeros. Allocation unconfirmed. |
| W11 | Likely OCR confusion | Check O versus 0 or I versus 1. Never change automatically. A character error still blocks acceptance. |
| W12 | Evidence of a previous identifier, such as a linked change notice | This may be an earlier identifier. Check the current record. |
| W13 | Successful search returns no exact match | No exact MCA match found. Recheck the identifier and any historical changes. |
| W14 | Registry and decoded data disagree | Show both values with their sources and date. Flag for review. |

W13 and W14 concern registry results only. A lookup failure never changes the format verdict. When no activity dictionary is installed, simply display the raw code with “Description unavailable”. Avoid a warning on every input.

## Information and result wording

| ID | Use when | Text |
|---|---|---|
| I01 | Lowercase | Converted letters to uppercase. |
| I02 | Outer whitespace | Trimmed surrounding spaces. |
| I03 | Separator normalized | Standardized the LLPIN separator. |
| I04 | Confirmed legacy mapping | Historical code recognized. |
| I05 | GOI or SGC | Government ownership does not determine public/private class. |
| I06 | LLPIN | State, incorporation year and industry are not encoded in an LLPIN. |
| I07 | Age enabled | Exact age depends on the incorporation date. |
| I08 | No lookup | Format alone cannot confirm existence, legal status or compliance. |
| I09 | CIN listing output | The listing flag may differ from the current exchange status. |

| Situation | Headline | Registry line |
|---|---|---|
| Structure, approved codes and logical checks pass | Valid CIN format or Valid LLPIN format | MCA not checked |
| W07 or another decoding warning | Format valid — review required | MCA not checked, unless a lookup ran |
| Exact identifier matched | Retain format and consistency verdicts | MCA record found. Show status and lookup time |
| Completed search without exact match | Retain format and consistency verdicts | No exact MCA match found |
| Timeout, rate limit, unavailable service or incomplete response | Retain format and consistency verdicts | MCA verification unavailable. Try again later. |

Use text alongside colors. Keep “MCA not checked” visible next to the format result, including in copied or exported results. A matched struck-off record remains a match. Display its recorded status without a success claim about the business.
