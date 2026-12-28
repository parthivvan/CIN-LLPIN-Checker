(function () {
  'use strict';

  // Approved jurisdictions. Preserve the code even when several share a name.
  const states = new Map(Object.entries({
    AP: 'Andhra Pradesh',
    AR: 'Arunachal Pradesh',
    AS: 'Assam',
    BR: 'Bihar',
    CT: 'Chhattisgarh',
    GA: 'Goa',
    GJ: 'Gujarat',
    HR: 'Haryana',
    HP: 'Himachal Pradesh',
    JH: 'Jharkhand',
    KA: 'Karnataka',
    KL: 'Kerala',
    MP: 'Madhya Pradesh',
    MH: 'Maharashtra',
    PN: 'Maharashtra',
    MN: 'Manipur',
    ML: 'Meghalaya',
    MZ: 'Mizoram',
    NL: 'Nagaland',
    OR: 'Odisha',
    OD: 'Odisha',
    PB: 'Punjab',
    RJ: 'Rajasthan',
    SK: 'Sikkim',
    TN: 'Tamil Nadu',
    TZ: 'Tamil Nadu',
    TG: 'Telangana',
    TS: 'Telangana',
    TR: 'Tripura',
    UP: 'Uttar Pradesh',
    UR: 'Uttarakhand',
    UT: 'Uttarakhand',
    WB: 'West Bengal',
    AN: 'Andaman and Nicobar Islands',
    CH: 'Chandigarh',
    DN: 'Dadra and Nagar Haveli and Daman and Diu',
    DD: 'Dadra and Nagar Haveli and Daman and Diu',
    DL: 'Delhi',
    JK: 'Jammu and Kashmir',
    LH: 'Ladakh',
    LD: 'Lakshadweep',
    PY: 'Puducherry'
  }));
  const unknown = 'Cannot determine';
  const types = new Map(Object.entries({
    PTC: ['Private limited', 'Private'],
    PLC: ['Public limited', 'Public'],
    OPC: ['One Person Company', 'Private'],
    GOI: ['Union government company', unknown, 'Union government'],
    SGC: ['State government company', unknown, 'State government'],
    NPL: ['Non-profit company'],
    FTC: ['Foreign-linked private company incorporated in India', 'Private'],
    FLC: ['Ambiguous classification'],
    GAP: ['Public guarantee/association', 'Public'],
    GAT: ['Private guarantee/association', 'Private'],
    ULL: ['Unlimited liability, public', 'Public'],
    ULT: ['Unlimited liability, private', 'Private']
  }));

  const cin = /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/;
  const llp = /^[A-Z]{3}-[0-9]{4}$/;
  const fields = {
    CIN: [
      [0, 1, /[LU]/, 'A CIN starts with L or U.'],
      [1, 6, /[0-9]/, 'The industry code must contain five digits.'],
      [6, 8, /[A-Z]/, 'The state code must contain two letters.'],
      [8, 12, /[0-9]/, 'The incorporation year must contain four digits.'],
      [12, 15, /[A-Z]/, 'The classification code must contain three letters.'],
      [15, 21, /[0-9]/, 'The registration number must contain six digits.']
    ],
    LLPIN: [
      [0, 3, /[A-Z]/, 'An LLPIN starts with three letters.'],
      [3, 4, /-/, 'Use a hyphen between the letters and digits.'],
      [4, 8, /[0-9]/, 'An LLPIN ends with four digits.']
    ]
  };

  function indianYear(date) {
    return Number(new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata', year: 'numeric'
    }).format(date));
  }

  function normalize(input, notes) {
    // Scan backwards once, even on a long run of spaces inside a pasted line.
    let end = input.length;
    while (end && (input[end - 1] === ' ' || input[end - 1] === '\t')) end--;
    let value = input.slice(0, end).replace(/^[ \t]+/, '');
    if (input !== value) notes.push('Trimmed surrounding spaces.');
    if (/[a-z]/.test(value)) {
      value = value.replace(/[a-z]/g, c => c.toUpperCase());
      notes.push('Converted letters to uppercase.');
    }
    if (/^[A-Z]{3}–[0-9]{4}$/.test(value)) {
      value = value.replace('–', '-');
      notes.push('Standardized the LLPIN separator.');
    }
    return value;
  }

  function family(value) {
    // Identify a likely family from intact segments even if one field is bad.
    if (/^.[0-9]{5}[A-Z]{2}/.test(value) || /^[LU][0-9]{5}/.test(value) ||
        /^.{6}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/.test(value)) return 'CIN';
    if (/^[A-Z]{1,5}-[0-9]{4}$/.test(value) || /^.{3}-/.test(value) || /^[A-Z]{3}[^A-Z]/.test(value) ||
        /^[A-Z]{3}.[0-9]{4}$/.test(value)) return 'LLPIN';
    return 'Undetermined';
  }

  function identify(row, kind) {
    row.kind = kind;
    row.entity = kind === 'CIN' ? 'Company' : kind === 'LLPIN' ? 'LLP' : 'Undetermined';
  }

  function fail(row, reason, position = null, suggestion = '') {
    row.reason = reason;
    row.position = position;
    row.suggestion = suggestion;
    return row;
  }

  function checkStructure(row, value) {
    const matches = value.match(/[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}|[A-Z]{3}-[0-9]{4}/g);
    if (matches && matches.length > 1) {
      row.normalized = '';
      return fail(row, 'Enter one identifier per line.');
    }

    const preview = value.replace(/^(?:CIN|LLPIN)[ \t]*:[ \t]*/, '')
      .replace(/[ \t]+/g, '').replace(/[.,;]$/, '');
    if (preview !== value && (cin.test(preview) || llp.test(preview))) {
      identify(row, cin.test(preview) ? 'CIN' : 'LLPIN');
      return fail(row, 'Extra text, spaces or punctuation surround or interrupt the identifier.',
        null, 'Check whether you meant ' + preview + '.');
    }
    identify(row, family(value));
    if (/^[0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/.test(value)) {
      identify(row, 'CIN');
      return fail(row, 'Missing listing flag. A CIN starts with L or U before the five industry digits.');
    }
    if (/^[A-Z]{1,5}-[0-9]{4}$/.test(value) && value.indexOf('-') !== 3) {
      return fail(row, 'An LLPIN needs three letters before the hyphen. Found ' + value.indexOf('-') + '.');
    }
    if (/^[A-Z]{3}[0-9]{4}$/.test(value)) {
      return fail(row, 'Missing hyphen after position 3.', 4,
        'Check whether you meant ' + value.slice(0, 3) + '-' + value.slice(3) + '.');
    }

    const bad = value.search(/[^A-Z0-9-]/);
    if (bad >= 0 && !(row.kind === 'LLPIN' && bad === 3 && /^[!-~]$/.test(value[bad]))) {
      const code = value.codePointAt(bad).toString(16).toUpperCase().padStart(4, '0');
      return fail(row, 'Unsupported character U+' + code + ' at position ' + (bad + 1) + '. Retype it.', bad + 1);
    }
    if (row.kind === 'Undetermined') {
      return fail(row, 'Expected a 21-character CIN like U72200TG2014PTC095263 or an 8-character LLPIN like AAA-0001.');
    }
    const length = row.kind === 'CIN' ? 21 : 8;
    if (value.length !== length) {
      return fail(row, row.kind + ' requires ' + length + ' characters. Found ' + value.length + '.');
    }
    for (const [start, end, expected, message] of fields[row.kind]) {
      for (let i = start; i < end; i++) {
        const ch = value[i];
        if (expected.test(ch)) continue;
        const other = { O: '0', '0': 'O', I: '1', '1': 'I' }[ch];
        let suggestion = '';
        if (other && expected.test(other)) {
          suggestion = 'Check whether ' + ch + ' at position ' + (i + 1) + ' should be ' + other + '.';
          row.warnings.push('The character at position ' + (i + 1) + ' may have been misread.');
        }
        return fail(row, message + ' Found “' + ch + '” at position ' + (i + 1) + '.', i + 1, suggestion);
      }
    }
    return null;
  }

  function decodeCompany(row, value, options) {
    const stateCode = value.slice(6, 8);
    const typeCode = value.slice(12, 15);
    const [companyType, companyClass = unknown, ownership = unknown] = types.get(typeCode) || ['Unknown code'];
    const data = row.decoded = {
      listed: value[0] === 'L' ? 'Listed' : 'Unlisted',
      activity: value.slice(1, 6), stateCode, state: states.get(stateCode) || 'Unknown code',
      year: value.slice(8, 12), typeCode, companyType, companyClass, ownership,
      registration: value.slice(15)
    };
    row.notes.push('The listing flag may differ from the current exchange status.');
    const missing = [];
    if (!states.has(stateCode)) missing.push('state code ' + stateCode);
    if (!types.has(typeCode)) missing.push('company type code ' + typeCode);
    if (data.activity === '00000') row.warnings.push('Industry description unavailable for 00000.');
    if (typeCode === 'FLC') row.warnings.push('Official sources disagree about FLC. Check the company record.');
    if (ownership !== unknown) row.notes.push('Government ownership does not determine public or private class.');
    if (value[0] === 'L' && companyClass === 'Private') {
      row.warnings.push('The listed flag and a private classification appear together. Check the company record.');
    }
    const year = Number(data.year);
    if (!year || year > options.year) {
      row.consistency = 'Impossible value';
      row.reason = !year ? 'The incorporation year cannot be zero.'
        : 'The incorporation year ' + data.year + ' is later than the current Indian year ' + options.year + '.';
    } else if (year < options.earlyYear) {
      row.warnings.push('The incorporation year is unusually early. Check the historical record.');
    }
    if (missing.length) {
      const message = 'This checker does not recognise ' + missing.join(' or ') + '. Check the company record.';
      row.reason = row.reason ? row.reason + ' ' + message : message;
      if (row.consistency !== 'Impossible value') row.consistency = 'Unrecognised code';
    }
    if (data.registration === '000000') row.warnings.push('The registration number is all zeros. Allocation is unconfirmed.');
    if (options.previousIdentifiers?.has(value)) {
      row.warnings.push('This may be an earlier identifier. Check the current record.');
    }
  }

  function decodeLLP(row, value) {
    row.decoded = {
      entityType: 'Limited Liability Partnership', series: value.slice(0, 3), number: value.slice(4),
      listed: 'Not applicable', companyType: 'Not applicable', state: 'Not encoded', year: 'Not encoded'
    };
    row.notes.push('State, incorporation year and industry are not encoded in an LLPIN.');
    if (row.decoded.number === '0000') row.warnings.push('The numeric component is all zeros. Allocation is unconfirmed.');
  }

  function parseList(text, { now = new Date(), earlyYear = 1800, previousIdentifiers } = {}) {
    const options = { year: indianYear(now), earlyYear, previousIdentifiers };
    const rows = [];
    const seen = new Map();
    const summary = { total: 0, valid: 0, invalid: 0, warnings: 0, duplicates: 0 };
    text.split(/\r\n?|\n/).forEach((input, index) => {
      const notes = [];
      const value = normalize(input, notes);
      if (!value) return;
      const row = {
        line: index + 1, input, normalized: value, kind: 'Undetermined', entity: 'Undetermined',
        verdict: 'Invalid', format: 'Invalid format', consistency: 'Not evaluated',
        reason: '', suggestion: '', position: null, warnings: [], notes, decoded: null,
        duplicateOf: seen.get(value) ?? null
      };
      if (row.duplicateOf === null) seen.set(value, row.line);
      else summary.duplicates++;
      if (!checkStructure(row, value)) {
        row.format = 'Valid format';
        if (row.kind === 'CIN') decodeCompany(row, value, options);
        else decodeLLP(row, value);
        if (row.consistency === 'Not evaluated') {
          row.verdict = 'Valid';
          row.reason = row.kind === 'CIN'
            ? 'The CIN format and incorporation year pass the checks.'
            : 'The identifier matches the LLPIN format.';
          row.consistency = row.warnings.length ? 'Review required' : 'No issues detected';
        }
      }
      rows.push(row);
      summary.total++;
      if (row.verdict === 'Valid') summary.valid++;
      else summary.invalid++;
      if (row.warnings.length) summary.warnings++;
    });
    return {
      notice: 'Format checks only. MCA was not checked.',
      message: rows.length ? '' : 'Enter a CIN or LLPIN.',
      rows, summary
    };
  }

  const api = { parseList };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else globalThis.CinLlpParser = api;
})();
