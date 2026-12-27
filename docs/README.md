# CIN and LLPIN checker

**Build specification · Draft for review · 27 December 2026**

For CAs, lawyers and business owners checking Indian company and LLP identifiers. The [implementation plan](IMPLEMENTATION-PLAN.md) defines the current list workflow and overrides legacy single-input and registry scenarios in these documents.

## Reading order

| Document | Use it for |
|---|---|
| [Field rules](01-field-rules.md) | Decide what to display and which values cannot be inferred |
| [Validation and messages](02-validation.md) | Normalize input, assign errors and warnings, present results |
| [Reference data and sources](03-reference.md) | Check state codes, classifications, evidence and exceptions |
| [Acceptance tests](04-tests.md) | Test normal input, historical records, typos and lookup failures |
| [Product decisions](05-decisions.md) | Choose trade-offs before building |

## First release

1. Accept one identifier per nonblank line, keep the original and show any normalized value.
2. Validate structural rules. Identify impossible years separately from character errors.
3. Decode supported fields. Preserve raw codes and leading zeros. Reject unknown state or type codes. Flag disputed FLC without inferring class.
4. Display format, review findings and registry status independently. Default to **MCA not checked**.
5. Add live verification only when a reliable lookup is available. Never simulate a successful registry match.

## Example result

For the illustrative input `U40100DL2010GOI123456`, show **Valid CIN format · MCA not checked**. The listing flag is unlisted, jurisdiction is Delhi, incorporation year is 2010, ownership category is Union government and registration number is `123456`. Show the raw activity code `40100`. Public/private class cannot be determined.

A different input such as `AAA-0001` produces an LLPIN result. Its letters and digits do not identify a state or year.

## Release checks

- No format-only screen, export or accessible label says “verified company”.
- Every warning leaves the original identifier visible. No automatic correction changes a letter into a digit.
- Every state or activity description has a recorded source. Preserve unknown codes.
- Rechecking a changed identifier clears the previous result, including any registry match.
- Follow the proposed defaults in the decision table only after review. The tests illustrate those defaults.
