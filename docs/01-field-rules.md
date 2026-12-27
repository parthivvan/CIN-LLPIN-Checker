# Output field rules

[Overview](README.md) · [Sources and code tables](03-reference.md) · [Validation messages](02-validation.md)

Positions start at 1 and include the LLPIN separator. Treat identifiers and individual segments as text throughout, including exports. Use ASCII letters A–Z and digits 0–9 after safe normalization. These are proposed canonical input rules, not a claim about every MCA form.

## Shared fields

| Field | Values and behaviour |
|---|---|
| Original input | Preserve exactly for display and comparison during the check |
| Normalized identifier | Show the accepted canonical form and any changes. Keep empty when multiple readings are possible |
| Identifier type | CIN, LLPIN, unsupported or undetermined. Do not classify solely by length |
| Format | Valid format, invalid format or not evaluated |
| Consistency | No issues detected, review required, unrecognised code, impossible value or not evaluated |
| Findings | Each includes rule ID, severity, affected field, reason and suggested action |
| Registry result | Not checked, exact match, no exact match or unavailable |
| Registry details | Show legal name, recorded status, source and lookup time only when returned. Label cached data with its date |
| Data origin | Identify decoded information, reference-table descriptions and registry results separately |

**Missing values have different meanings.** “Not encoded” means the identifier has no such segment. “Cannot determine” means the code is insufficient. “Unknown code” means the mapping is absent. “Not checked” means no lookup was attempted. “Not applicable” means the concept does not apply to this identifier.

## CIN

An unknown jurisdiction or classification invalidates the row while retaining valid format for a structurally correct CIN. Keep raw codes and any independently decoded fields. FLC has no inferred class or ownership.

Example from an MCA notice [S8] in the source table — `U72200TG2014PTC095263`.

| Positions | Output | Rule | Example | Evidence |
|---|---|---|---|---|
| 1 | Listing flag | L = listed, U = unlisted. Label as encoded, never as trading status | U | S1, S2 |
| 2–6 | Industry code | Five digits. Display the original value even when unmapped | 72200 | S1, S3 |
| 7–8 | Registration jurisdiction | Two letters from the approved table. Display code and supported state/UT name. Never assume original location or city | TG | S1, S4–S7 |
| 9–12 | Incorporation year | Four digits. Reject zero and future years as logical errors. No 1956 or 2013 cutoff | 2014 | S1, S9 |
| 13–15 | Classification | Three letters from the approved table. Look up class and ownership independently | PTC | S1, S2, S8 |
| 16–21 | RoC registration number | Six digits including leading zeros. Never use alone as a national key | 095263 | S1, S14 |

### Derived fields

| Field | Proposed behaviour |
|---|---|
| Industry description | Display only when the matching NIC edition and meaning are supported. If multiple plausible meanings exist, show the raw code and W04. Do not choose an edition solely from the year |
| Public/private class | Use only the specific classification mapping. Neither U nor L determines class. GOI, SGC and NPL leave class undetermined |
| Ownership category | Show only the category supported by the code. No percentages, current holdings or beneficial owners |
| Age | Prefer incorporation year. If requested, show an approximate age. For 2010 in 2026 the company could have completed 15 or 16 years. Do not claim continuous operation |
| Listing consistency | L plus a private classification triggers W07. U plus PLC is ordinary. A listing flag cannot establish equity trading, exchange or today’s status |

## LLPIN

Example from MCA registration records [S11] — `AAA-0001`. Eight displayed characters include seven alphanumeric characters and a hyphen.

| Positions | Output | Rule | Example |
|---|---|---|---|
| 1–3 | Letter series | Three letters. Do not infer geography, industry or date | AAA |
| 4 | Separator | One standard hyphen in canonical display | - |
| 5–8 | Numeric component | Four digits, retaining zeros. No claim about assignment order | 0001 |

Display **Limited Liability Partnership** as the entity type indicated by the format. State, year, exact date, age, industry and partners cannot be decoded. A CIN listing flag and company public/private class are inapplicable. If a registry supplies state or year, place them under registry details.

## Limits of the identifier

| Question | What is needed beyond a format check |
|---|---|
| Does it exist? What is its current name or status? | Exact registry lookup. Check historic changes if the identifier differs |
| Is it active, dormant, struck off, dissolved or in liquidation? | Dated registry status and relevant orders |
| What is the exact incorporation date, address, city or current RoC? | Registry details or certificates |
| Who owns, directs or represents it? | Relevant filings, signatory records and authority documents |
| What are its capital, revenue, profits, debts or registered charges? | Financial statements and charge records |
| Is it compliant, solvent, trustworthy or involved in litigation? | Separate review of filings, orders, financial and legal records |
| Is this invoice genuine? Do its PAN, TAN and GSTIN match? | Independent document, tax and counterparty checks |
| Is it currently trading or carrying out this activity? | Current exchange information or business evidence |

A copied genuine identifier can appear on a false invoice. A matching registry record does not authenticate a document or establish who presented it.
