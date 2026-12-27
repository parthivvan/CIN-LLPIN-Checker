# Acceptance tests

[Rule IDs and messages](02-validation.md) · [Proposed decisions](05-decisions.md)

Run with the Indian calendar year fixed at **2026**, no activity dictionary and no registry lookup unless specified. Inputs are illustrative unless a source ID is given. Even published identifiers are not evidence of present status. Each row checks the named outcome. Informational notices can coexist.

## CIN cases

Start with `U72200TG2014PTC095263` (S8). Replace only the named segment when a row specifies a change. Keep all other positions unchanged.

| Test | Input or change | Expected |
|---|---|---|
| C01 | Original | Valid format, unlisted flag, TG Telangana, 2014, private, 095263, MCA not checked |
| C02 | Empty or spaces | E01, no result from previous input |
| C03 | Remove final digit | E02, no partial decode |
| C04 | Insert a zero-width space at the start of the state | E03, flag hidden character before interpreting positions |
| C05 | First letter X | E04 |
| C06 | Activity 722O0 with letter O | E05, W11 may suggest review. No automatic replacement |
| C07 | State T1 | E06 |
| C08 | Year 20A4 | E07 |
| C09 | Year 0000 | E08, impossible year |
| C10 | Year 2027 | E09 in 2026. Repeat in 2027 and expect no future-year error |
| C11 | Type PT1 | E10 |
| C12 | Suffix 09526A | E11 |
| C13 | State ZZ | Invalid row, valid format. Preserve ZZ and explain that the checker does not recognise the state code. Ask the user to check the company record. |
| C14 | State TS | Valid, Telangana. Retain TS without a warning. |
| C15 | State UR | Recognize Uttarakhand, no state warning |
| C16 | Year 2005 and state TG | No error based on Telangana formation date |
| C17 | `U01403WB1889PLC000586` (S9) | Accept historical year and preserve both zero-padded fields |
| C18 | `U99999DL1985PLC021452` (S10) | No structural error. Do not invent activity description |
| C19 | Activity 00000 | W03 |
| C20 | Type XYZ | Invalid row, valid format. Preserve XYZ, leave class undetermined, explain that the checker does not recognise the company type code and ask the user to check the company record. |
| C21 | Type FLC | Valid with W06. Neither class nor ownership can be determined. |
| C22 | First letter L, type PTC | W07. Preserve both fields |
| C23 | First letter U, type PLC | Unlisted public company. No W07 |
| C24 | Type GOI | Union government, class undetermined, I05 |
| C25 | First letter L, type SGC | State government, class undetermined, I05. No W07 |
| C26 | Type NPL | Non-profit classification, class undetermined |
| C27 | Type OPC | One Person Company, private. No unknown-type warning |
| C28 | Year 1700 | W08 under proposed review threshold |
| C29 | Suffix 000000 | W09. No assertion about issuance |
| C30 | `  u72200tg2014ptc095263  ` | I01 and I02. Preserve original input |
| C31 | Activity with two conflicting descriptions in test dictionaries | W04. Show both possibilities or raw code |
| C32 | Two full CINs pasted together | Request a single identifier. No merge or silent selection |
| C33 | `U73100KA1998PLC102040` and `L73100KA1998PLC102040` checked separately (S12) | Both pass format. W12 only with evidence of the historical link |

## LLPIN cases

| Test | Input | Expected |
|---|---|---|
| L01 | `AAA-0001` (S11) | Series AAA, number 0001. I06. No state, industry or year inferred |
| L02 | `aaa-0001` | Normalize case, I01 |
| L03 | `AAA0001` | Offer AAA-0001. Validate after confirmation |
| L04 | `AAA–0001` with en dash | Normalize separator, I03 |
| L05 | `A1A-0001` | E12 |
| L06 | `AAA-0O01` | E13 and possible W11 |
| L07 | `AAA/0001` | E14 |
| L08 | `AAA-000` | E02, no padding |
| L09 | `AAA-0000` | W10, allocation unknown |
| L10 | `ZZZ-9999` | Format passes. No claim of issuance |
| L11 | `AAA - 0001` | Offer canonical preview. Preserve original |

## Registry and presentation cases

Use controlled lookup responses for these tests.

| Test | Scenario | Expected |
|---|---|---|
| R01 | No integration | MCA not checked. No active or verified badge |
| R02 | Exact identifier with active status | Show status, source and time. No compliance guarantee |
| R03 | Exact identifier with struck-off status | Show match and struck-off status together |
| R04 | Completed lookup, no exact record | W13. Do not claim nonexistence |
| R05 | Timeout, CAPTCHA, incomplete response or rate limit | Verification unavailable. No W13 |
| R06 | Exact match but class differs | W14, show both sources |
| R07 | User changes identifier while lookup is pending | Ignore stale response and clear old data |
| R08 | Registry returns LLP state and date | Show under registry details only |
| R09 | Copy or export result | Include format, warnings, verification state and leading zeros |
| R10 | Recognized foreign identifier | Unsupported type. Avoid declaring the entity invalid |

## Approved table regression checks

Test every entry in the [reference tables](03-reference.md). Verify U74999TN2012PTC088020 maps to Tamil Nadu and retains 088020. Test unknown codes together, with impossible years and with independent warnings. Repeat the Tamil Nadu example, L72200ZZ2014PTC095263, U72200TG2014XYZ095263, U72200TG2014FLC095263 and AAA-0001 in order 200 times. Expect 600 valid, 400 invalid, 400 warning rows and 995 duplicates. Filter to 400 invalid rows and export all 1,000.
