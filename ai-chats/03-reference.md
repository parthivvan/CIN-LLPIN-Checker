# Reference data and evidence

[Field rules](01-field-rules.md) · [Validation](02-validation.md)

**Evidence policy.** A government guide documents a convention. A published identifier proves observed use. Neither establishes every permissible value today. Statistical abbreviations are candidate mappings only. The following tables are intentionally incomplete and must not be used as exhaustive rejection lists.

## Classification codes

| Code | Display | Public/private inference | Evidence or limitation |
|---|---|---|---|
| PTC | Private limited | Private | S1, S2 |
| PLC | Public limited | Public | S1, S2 |
| OPC | One Person Company | Private | S8 shows actual OPC use. Older S1 table omits it |
| GOI | Union government company | Cannot determine | S1. Ownership category only |
| SGC | State government company | Cannot determine | S1. Ownership category only |
| NPL | Non-profit company | Cannot determine | S1 uses historical Section 25. S15 shows Section 8 use. Do not infer current licence |
| FTC | Foreign-linked private company incorporated in India | Private | S1, S2. Check current parent separately |
| FLC | Ambiguous classification | Review | S1 describes a foreign public company incorporated in India. S2 describes financial leasing. Preserve raw code |
| GAP | Public guarantee/association | Public | S1, S2 use different wording |
| GAT | Private guarantee/association | Private | S1, S2 use different wording |
| ULL | Unlimited liability, public | Public | S1 |
| ULT | Unlimited liability, private | Private | S1 |

For an unfamiliar code display its letters and W05. Do not default to private. Do not treat a foreign-linked Indian company as an overseas entity solely from this code.

## State and union territory reference

| Evidence | Codes and names | Product treatment |
|---|---|---|
| CIN examples or specific guidance | MH Maharashtra, TG Telangana, AP Andhra Pradesh, UR Uttarakhand, WB West Bengal, DL Delhi, KA Karnataka, GJ Gujarat | Recognize with cited context S1, S4, S6, S8–S10, S12, S15 |
| Statistical candidates only in this table | AR Arunachal Pradesh, AS Assam, BR Bihar, GA Goa, HR Haryana, HP Himachal Pradesh, JH Jharkhand, KL Kerala, MP Madhya Pradesh, MN Manipur, ML Meghalaya, MZ Mizoram, NL Nagaland, PB Punjab, RJ Rajasthan, SK Sikkim, TN Tamil Nadu, TR Tripura, UP Uttar Pradesh | S5 supplies abbreviations. Confirm CIN usage before promoting them to a verified mapping |
| UT statistical candidates | AN Andaman and Nicobar Islands, CH Chandigarh, JK Jammu and Kashmir, LA Ladakh, LD Lakshadweep, PY Puducherry | S5. Confirm allocation and jurisdiction history |
| Conflicting contexts | TS vs TG for Telangana, UK vs UR for Uttarakhand | S4–S6. Recognize TG and UR. Treat TS and UK as unconfirmed in a CIN |
| Unresolved pairs | CT/CG Chhattisgarh, OR/OD Odisha, DN/DH Dadra and Nagar Haveli, DD Daman and Diu | S5 supports CG, OD, DH and DD as reporting abbreviations. Other candidates and merged-territory handling require independent evidence |

A 2005 incorporation with TG is possible. MCA changed affected AP codes in 2014. AP also remains a meaningful code. Never rewrite AP to TG automatically. A move can alter the CIN and registration number [S7]. The incorporation year alone cannot identify the code edition.

## Industry and allocation limits

- S1 describes NIC 2004. S3 describes NIC 2008 activity selection in SPICe+. Neither provides a universal conversion rule for existing CINs. Do not assume a later edition applies retrospectively.
- S9 shows `01403` with an initial zero. S10 shows `99999`. Their appearance establishes usage, not a universal description.
- S11 shows the displayed LLPIN pattern. S2 counts seven alphanumeric characters. The hyphen is an eighth display character.
- **Secondary only or unconfirmed:** strict LLPIN series order, excluded letters, all-zero allocations, exact minimum year, every allowed state/type code, universal acceptance of unhyphenated input and any checksum. No hard rejection should rely on these assumptions.
- S13 discusses specified listed debt and statutory exclusions. It does not prove MCA issues L + PTC. W07 is a consistency warning.
- Record each new mapping with raw code, label, source link, source type, known effective dates if documented, and review date. Keep contradictory evidence visible.

## Source register

| ID | Source | What to check |
|---|---|---|
| S1 | [Government ASI instruction manual](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) | Section 3.3.3, six CIN segments and ownership table |
| S2 | [FIU-India FINGate reporting manual](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) | Pages 70 and 88, validation conventions and FLC conflict |
| S3 | [MCA SPICe+ V3 FAQs](https://www.mca.gov.in/Ministry/pdf/SPICe%2Band_linked_filings_FAQs_V3_13%20Jan_2022_updated.pdf#page=1) | NIC 2008 activity selection |
| S4 | [MCA June 2014 newsletter](https://www.mca.gov.in/Ministry/pdf/Monthly_Newsletter_June_2014.pdf#page=2) | AP to TG change for affected companies |
| S5 | [MCA January 2023 statistics](https://www.mca.gov.in/bin/dms/getdocument?mds=txTYdsRdDC%252BtNEfohyF1SQ%253D%253D&type=open#page=23) | Table 17, reporting abbreviations only |
| S6 | [MCA Uttarakhand notice](https://www.mca.gov.in/Ministry/pdf/RocUttarakhandFinal_30082018.pdf#page=6) | UR in real CINs |
| S7 | [MCA INC-22 instructions](https://www.mca.gov.in/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_INC-22.pdf#page=15) | Changes in state or RoC jurisdiction |
| S8 | [MCA Hyderabad notice](https://www.mca.gov.in/Ministry/pdf/PublicNoticeStk7HydSearchable_15032019.pdf#page=54) | PTC and OPC examples, no inference of current status |
| S9 | [MCA historical registrations](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf#page=3) | 1889 example and zero padding |
| S10 | [MCA 1985 registrations](https://www.mca.gov.in/Ministry/pdf/llpreg_1985.pdf#page=111) | 99999 activity code |
| S11 | [MCA LLP registrations, 2009](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) | AAA-0001 and separate registration dates |
| S12 | [Indegene filing hosted by NSE](https://nsearchives.nseindia.com/corporate/INDEGENE_20052025172337_Intimation_Reg30.pdf) | Actual U to L change after IPO |
| S13 | [MCA Rule 2A notification](https://www.mca.gov.in/Ministry/pdf/CompaniesSpecification2ndAmndtRules_22022021.pdf#page=2) | Listed debt and legal definitions |
| S14 | [MCA company and LLP search](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) | Identifier lookup entry point, not a documented API |
| S15 | [IBBI-hosted order](https://ibbi.gov.in/uploads/order/bc21797844bbfedcfa9b3bd330d6158e.pdf#page=3) | Section 8 entity with GJ and NPL |

The cited documents are research references. This pack does not include a live registry snapshot or a complete NIC dictionary.
