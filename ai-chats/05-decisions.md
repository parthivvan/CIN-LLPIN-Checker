# Product decisions for review

[Overview](README.md) · [Tests using proposed defaults](04-tests.md)

**Status — open.** These defaults make the draft testable. They have not been approved by the product owner. Record any changed choice here and update the affected rules and tests together.

| ID | Decision | Proposed default | Alternatives and trade-offs |
|---|---|---|---|
| D01 | Listed flag with private code | Warn and retain both fields | Rejection risks false negatives. Ignoring it hides a useful review signal |
| D02 | Unknown state | Preserve and warn | A strict allowlist requires comprehensive, current evidence |
| D03 | Historical state | Recognize documented codes with context | Rejecting them loses valid history. Automatic rewriting changes the identifier |
| D04 | Government code | Separate ownership and public/private class | A single government label is shorter. It still cannot establish class |
| D05 | Unmapped activity | Warn when a dictionary was consulted | Rejection penalizes historical codes. A silent blank hides uncertainty |
| D06 | Industry descriptions | Raw code for MVP, add versioned dictionaries when sourced | A single latest dictionary is cheaper but can mislabel older records |
| D07 | Unknown type | Warn, leave interpretation undetermined | Rejecting unfamiliar codes risks blocking genuine newer classifications |
| D08 | Age | Show year only | Approximate age is friendlier. A completed-year range gives more precision |
| D09 | LLPIN layout | Compact explanation of unavailable fields | Hiding all missing fields saves space. Repeating “Not encoded” improves comparison |
| D10 | Missing hyphen | Preview canonical form and ask for confirmation | Strict rejection adds friction. Silent changes reduce traceability |
| D11 | All-zero numeric suffix | Warn | Hard rejection requires issuance evidence |
| D12 | Future year | Logical error based on current Indian year | A warning allows hypothetical records but weakens present-day checks |
| D13 | OCR ambiguity | Highlight and suggest, never silently substitute | Automatic changes could point to another entity |
| D14 | Registry verification | Format-only first release with explicit status. Separate lookup when available | Live lookup adds value and requires reliable access, timeouts and freshness handling |
| D15 | Result display | Separate format, review findings and registry outcome | A single badge is smaller but obscures the difference between formatting and existence |
| D16 | Very early year | Provisional review threshold before 1800 | Disable this heuristic to avoid an arbitrary boundary. No official minimum was established |

## Questions before expanding coverage

- Which registry access method will supply exact matches, timestamps and service errors?
- Which evidence is sufficient to promote candidate codes to recognized mappings?
- Which NIC editions will be maintained, and who reviews conflicts?
- Should the first release show an approximate age or only the year?

No decision about layout should allow a format check to imply legal existence, active status or compliance.
