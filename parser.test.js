'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { parseList } = require('./parser.js');

const base = 'U72200TG2014PTC095263';
const short = base.slice(0, -1);
const listed = 'L' + base.slice(1);
const llp = 'AAA-0001';
const now = new Date('2026-06-01T00:00:00Z');
const batch = (text, options) => parseList(text, { now, ...options });
const one = (text, options) => {
  const { rows } = batch(text, options);
  assert.equal(rows.length, 1);
  return rows[0];
};
const replace = (start, value) => base.slice(0, start - 1) + value + base.slice(start - 1 + value.length);
const type = code => replace(13, code);
const state = code => replace(7, code);
const year = digits => replace(9, digits);

function valid(text, options) {
  const row = one(text, options);
  assert.equal(row.verdict, 'Valid');
  assert.equal(row.format, 'Valid format');
  return row;
}

function warning(text, pattern, options) {
  const row = valid(text, options);
  assert.equal(row.consistency, 'Review required');
  assert.match(row.warnings.join(' '), pattern);
  assert.equal(row.input, text);
  return row.decoded;
}

test('C01 company fields and shared notice', () => {
  const row = valid(base);
  assert.equal(row.entity, 'Company');
  assert.equal(row.consistency, 'No issues detected');
  assert.deepEqual(row.decoded, {
    listed: 'Unlisted', activity: '72200', stateCode: 'TG', state: 'Telangana',
    year: '2014', typeCode: 'PTC', companyType: 'Private limited',
    companyClass: 'Private', ownership: 'Cannot determine', registration: '095263'
  });
  assert.equal(batch(base).notice, 'Format checks only. MCA was not checked.');
});

test('C02 empty input', () => {
  for (const text of ['', '   ', '\t\r\n ']) {
    assert.equal(batch(text).message, 'Enter a CIN or LLPIN.');
    assert.deepEqual(batch(text).rows, []);
  }
});

for (const [id, text, reason, position, hint] of [
  ['C03', short, /21 characters/, null],
  ['C04', base.slice(0, 6) + '\u200b' + base.slice(6), /U\+200B/, 7],
  ['C05', replace(1, 'X'), /L or U/, 1],
  ['C06', replace(2, '722O0'), /industry/, 5, /O.*5.*0/],
  ['C07', state('T1'), /state/, 8],
  ['C08', year('20A4'), /year/, 11],
  ['C11', type('PT1'), /classification/, 15],
  ['C12', replace(21, 'A'), /registration/, 21],
  ['L03', 'AAA0001', /hyphen after position 3/, 4, /AAA-0001/],
  ['L05', 'A1A-0001', /three letters/, 2],
  ['L06', 'AAA-0O01', /four digits/, 6, /O.*6.*0/],
  ['L07', 'AAA/0001', /hyphen/, 4],
  ['L08', 'AAA-000', /8 characters/, null],
  ['L11', 'AAA - 0001', /spaces/, null, /AAA-0001/],
  ['B15', 'A0A-0001', /three letters/, 2, /0.*2.*O/]
]) {
  test(id + ' structural error', () => {
    const row = one(text);
    assert.equal(row.input, text);
    assert.equal(row.normalized, text);
    assert.equal(row.format, 'Invalid format');
    assert.equal(row.verdict, 'Invalid');
    assert.equal(row.consistency, 'Not evaluated');
    assert.equal(row.decoded, null);
    assert.match(row.reason, reason);
    assert.equal(row.position, position);
    if (hint) assert.match(row.suggestion, hint);
  });
}

test('C09 zero year is a logical error', () => {
  const row = one(year('0000'));
  assert.equal(row.format, 'Valid format');
  assert.equal(row.consistency, 'Impossible value');
  assert.equal(row.verdict, 'Invalid');
  assert.match(row.reason, /zero/);
});
test('C10 Indian year rollover', () => {
  const text = year('2027');
  const row = one(text, { now: new Date('2026-12-31T18:29:59Z') });
  assert.equal(row.format, 'Valid format');
  assert.equal(row.consistency, 'Impossible value');
  assert.equal(row.verdict, 'Invalid');
  assert.match(row.reason, /2027.*2026/);
  valid(text, { now: new Date('2026-12-31T18:30:00Z') });
});

test('C13 unrecognised state rejects the row but preserves the code', () => {
  const row = one(state('ZZ'));
  assert.equal(row.verdict, 'Invalid');
  assert.equal(row.format, 'Valid format');
  assert.equal(row.consistency, 'Unrecognised code');
  assert.equal(row.reason, 'This checker does not recognise state code ZZ. Check the company record.');
  assert.equal(row.decoded.stateCode, 'ZZ');
  assert.deepEqual(row.warnings, []);
});
test('C14 TS is recognised without rewriting', () => {
  const row = valid(state('TS'));
  assert.equal(row.normalized, state('TS'));
  assert.equal(row.decoded.state, 'Telangana');
  assert.deepEqual(row.warnings, []);
});
test('C15 supported state', () => {
  const row = valid(state('UR'));
  assert.equal(row.decoded.state, 'Uttarakhand');
  assert.deepEqual(row.warnings, []);
});
test('C16 historic Telangana', () => assert.deepEqual(valid(year('2005')).warnings, []));
test('C17 preserve historic zeros', () => {
  const data = valid('U01403WB1889PLC000586').decoded;
  assert.deepEqual([data.year, data.activity, data.registration], ['1889', '01403', '000586']);
});
test('C18 raw industry only', () => {
  const row = valid('U99999DL1985PLC021452');
  assert.equal(row.decoded.activity, '99999');
  assert.equal(row.decoded.industryDescription, undefined);
  assert.deepEqual(row.warnings, []);
});
test('C19 zero industry', () => warning(replace(2, '00000'), /Industry description unavailable/));
test('C20 unknown classification', () => {
  const row = one(type('XYZ'));
  assert.equal(row.verdict, 'Invalid');
  assert.equal(row.format, 'Valid format');
  assert.equal(row.reason, 'This checker does not recognise company type code XYZ. Check the company record.');
  assert.deepEqual(row.warnings, []);
  const data = row.decoded;
  assert.equal(data.companyClass, 'Cannot determine');
  assert.equal(data.typeCode, 'XYZ');
});
test('C21 FLC is recognised without class or ownership inference', () => {
  for (const flag of ['U', 'L']) {
    const data = warning(flag + type('FLC').slice(1), /disagree/);
    assert.equal(data.companyClass, 'Cannot determine');
    assert.equal(data.ownership, 'Cannot determine');
    assert.doesNotMatch(data.companyType, /public|private/i);
  }
});
test('C22 listed private warning', () => {
  const data = warning(listed, /listed.*private/);
  assert.equal(data.listed, 'Listed');
  assert.equal(data.companyClass, 'Private');
});
test('C23 unlisted public', () => {
  const row = valid(type('PLC'));
  assert.equal(row.decoded.listed, 'Unlisted');
  assert.equal(row.decoded.companyClass, 'Public');
  assert.deepEqual(row.warnings, []);
});
for (const [id, text, owner] of [
  ['C24', type('GOI'), 'Union government'],
  ['C25', 'L' + type('SGC').slice(1), 'State government']
]) {
  test(id + ' separate government ownership', () => {
    const row = valid(text);
    assert.equal(row.decoded.ownership, owner);
    assert.equal(row.decoded.companyClass, 'Cannot determine');
    assert.match(row.notes.join(' '), /Government ownership/);
    assert.deepEqual(row.warnings, []);
  });
}
test('C26 non-profit', () => {
  const data = valid(type('NPL')).decoded;
  assert.equal(data.companyType, 'Non-profit company');
  assert.equal(data.companyClass, 'Cannot determine');
});
test('C27 one person company', () => {
  const row = valid(type('OPC'));
  assert.equal(row.decoded.companyType, 'One Person Company');
  assert.equal(row.decoded.companyClass, 'Private');
  assert.deepEqual(row.warnings, []);
});
test('C28 provisional early year threshold', () => {
  warning(year('1700'), /early/);
  assert.deepEqual(valid(year('1800')).warnings, []);
  assert.deepEqual(valid(year('1700'), { earlyYear: 1600 }).warnings, []);
});
test('C29 zero registration', () => warning(replace(16, '000000'), /all zeros.*unconfirmed/));
test('C30 safe normalization', () => {
  const text = '  ' + base.toLowerCase() + '  ';
  const row = valid(text);
  assert.equal(row.input, text);
  assert.equal(row.normalized, base);
  assert.match(row.notes.join(' '), /Trimmed.*uppercase/);
});
test('C32 two values on one line', () => {
  for (const sep of ['', ' ', ',']) {
    const row = one(base + sep + base);
    assert.equal(row.normalized, '');
    assert.match(row.reason, /one identifier per line/);
  }
});
test('C33 historical link requires evidence', () => {
  const earlier = 'U73100KA1998PLC102040';
  const later = 'L73100KA1998PLC102040';
  for (const input of [earlier, later]) assert.deepEqual(valid(input).warnings, []);
  const options = { previousIdentifiers: new Set([earlier]) };
  warning(earlier, /earlier identifier/, options);
  assert.deepEqual(valid(later, options).warnings, []);
});
test('L01 LLP limits', () => {
  const row = valid(llp);
  assert.equal(row.entity, 'LLP');
  assert.deepEqual(row.decoded, {
    entityType: 'Limited Liability Partnership', series: 'AAA', number: '0001',
    listed: 'Not applicable', companyType: 'Not applicable', state: 'Not encoded', year: 'Not encoded'
  });
  assert.match(row.notes.join(' '), /not encoded/);
});
test('L02 case', () => assert.match(valid('aaa-0001').notes.join(' '), /uppercase/));
test('L04 separator', () => {
  const row = valid('AAA–0001');
  assert.equal(row.normalized, llp);
  assert.match(row.notes.join(' '), /separator/);
});
test('L09 zero LLP number', () => warning('AAA-0000', /all zeros.*unconfirmed/));
test('L10 series has no issuance inference', () => assert.deepEqual(valid('ZZZ-9999').warnings, []));

const mix = [base, short, llp].join('\n');
const invalidLines = result => result.rows.filter(r => r.verdict === 'Invalid').map(r => r.line);

test('R01 shared notice only', () => {
  const result = batch(mix);
  assert.equal(result.notice, 'Format checks only. MCA was not checked.');
  assert.doesNotMatch(JSON.stringify(result.rows), /MCA|verified|active/i);
});
test('B01 mixed rows', () => {
  const result = batch(mix);
  assert.deepEqual(result.rows.map(row => row.input), [base, short, llp]);
  assert.deepEqual(invalidLines(result), [2]);
  assert.equal(result.rows[1].decoded, null);
  assert.equal(result.rows[2].decoded.number, '0001');
  assert.deepEqual(result.summary, { total: 3, valid: 2, invalid: 1, warnings: 0, duplicates: 0 });
});
test('B02 physical lines', () => {
  for (const sep of ['\n', '\r', '\r\n']) {
    const result = batch(['', base, '  ', '\t', llp, ''].join(sep));
    assert.deepEqual(result.rows.map(r => [r.line, r.input]), [[2, base], [5, llp]]);
    assert.equal(result.message, '');
  }
});
test('B03 first occurrence', () => {
  const text = ' ' + base.toLowerCase() + ' ';
  const result = batch([base, '', text, base].join('\n'));
  assert.deepEqual(result.rows.map(r => r.duplicateOf), [null, 1, 1]);
  assert.equal(result.rows[1].input, text);
  assert.equal(result.summary.duplicates, 2);
  assert.equal(result.summary.valid, 3);
});
test('B04 suggestions never change duplicate keys', () => {
  const result = batch('AAA0001\nAAA-0001\nAAA–0001\nAAA0001');
  assert.deepEqual(result.rows.map(r => r.duplicateOf), [null, null, 2, 1]);
  assert.deepEqual(invalidLines(result), [1, 4]);
});
test('B05 separate suggestions', () => {
  const result = batch([replace(2, '722O0'), 'AAA-0O01', 'AAA0001', llp].join('\n'));
  assert.deepEqual(invalidLines(result), [1, 2, 3]);
  assert.deepEqual(result.rows.map(r => r.position), [5, 6, 4, null]);
  assert.equal(result.rows.filter(r => r.suggestion).length, 3);
});
test('B06 summary and invalid subset', () => {
  const result = batch([listed, year('0000'), short, llp].join('\n'));
  assert.deepEqual(result.summary, { total: 4, valid: 2, invalid: 2, warnings: 1, duplicates: 0 });
  assert.deepEqual(invalidLines(result), [2, 3]);
});
test('B07 multiple identifiers isolated', () => {
  const result = batch(base + ' ' + base + '\n' + llp);
  assert.deepEqual(invalidLines(result), [1]);
  assert.equal(result.rows[1].decoded.series, 'AAA');
});
test('B08 all valid and all invalid', () => {
  assert.deepEqual(invalidLines(batch(base + '\n' + llp)), []);
  assert.deepEqual(invalidLines(batch(short + '\nAAA0001')), [1, 2]);
});
test('B09 independent runs', () => {
  batch(base + '\n' + base);
  assert.equal(valid(base).duplicateOf, null);
  assert.deepEqual(batch('').summary, { total: 0, valid: 0, invalid: 0, warnings: 0, duplicates: 0 });
});
test('B12 1000 rows', () => {
  const result = batch(Array(250).fill([base, llp, short, listed].join('\n')).join('\n'));
  assert.deepEqual(result.summary, { total: 1000, valid: 750, invalid: 250, warnings: 250, duplicates: 996 });
  assert.deepEqual(invalidLines(result), Array.from({ length: 250 }, (_, i) => 4 * i + 3));
  assert.equal(result.rows[999].duplicateOf, 4);
});
test('Explain a missing CIN listing flag without guessing its value', () => {
  const row = one('17110MH1973PLC019786');
  assert.equal(row.verdict, 'Invalid');
  assert.equal(row.entity, 'Company');
  assert.match(row.reason, /Missing listing flag/);
});

test('Explain misplaced LLPIN hyphens', () => {
  for (const letters of ['A', 'AB', 'ABCD', 'ABCDE']) {
    const row = one(letters + '-1234');
    assert.equal(row.verdict, 'Invalid');
    assert.equal(row.entity, 'LLP');
    assert.match(row.reason, /three letters before the hyphen/);
  }
});

test('Long inner whitespace stays invalid and does not swallow the next line', () => {
  const result = batch('AAA' + ' '.repeat(100000) + '-1234\nL17110MH1973PLC019786');
  assert.deepEqual(invalidLines(result), [1]);
  assert.match(result.rows[0].suggestion, /AAA-1234/);
  assert.equal(result.rows[1].decoded.state, 'Maharashtra');
});

test('B14 formula-like input stays inert in parser', () => {
  const result = batch('=1+1\n' + llp);
  assert.deepEqual(invalidLines(result), [1]);
  assert.equal(result.rows[0].input, '=1+1');
});
test('B16 classic script without CommonJS or DOM', () => {
  const context = {};
  vm.runInNewContext(fs.readFileSync(require.resolve('./parser.js'), 'utf8'), context);
  const result = context.CinLlpParser.parseList(mix, { now });
  assert.deepEqual(JSON.parse(JSON.stringify(result)), batch(mix));
});
test('B17 plain generated messages', () => {
  const result = batch([listed, llp, year('0000'), type('GOI'), 'AAA-0O01', short].join('\n'));
  for (const row of result.rows) {
    assert.doesNotMatch([row.reason, row.suggestion, ...row.warnings, ...row.notes].join(' '), /\b[EWICLRB]\d{2}\b/);
  }
});
test('label and trailing punctuation previews require edits', () => {
  for (const text of ['CIN: ' + base, llp + '.', 'LLPIN: ' + llp]) {
    const row = one(text);
    assert.equal(row.verdict, 'Invalid');
    assert.match(row.suggestion, /AAA-0001|U72200TG2014PTC095263/);
  }
});
test('hidden and non-ASCII characters are retained', () => {
  for (const text of ['\ufeff' + base, 'ＡAA-0001', 'AAA-\u200b0001', 'AAA-０００１']) {
    const row = one(text);
    assert.equal(row.input, text);
    assert.equal(row.verdict, 'Invalid');
    assert.match(row.reason, /Unsupported character/);
  }
});

// The approved table is independent of the parser's internal maps.
const jurisdictions = {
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
};
for (const [code, name] of Object.entries(jurisdictions)) {
  test('Jurisdiction ' + code + ' maps to ' + name, () => {
    const row = valid(state(code));
    assert.deepEqual(row.warnings, []);
    assert.equal(row.decoded.state, name);
    assert.equal(row.decoded.stateCode, code);
  });
}

for (const [group, codes] of Object.entries({
  Private: ['PTC', 'OPC', 'FTC', 'GAT', 'ULT'],
  Public: ['PLC', 'GAP', 'ULL'],
  'Cannot determine': ['GOI', 'SGC', 'NPL', 'FLC']
})) {
  for (const code of codes) {
    test('Company type ' + code, () => {
      const row = valid(type(code));
      assert.equal(row.decoded.typeCode, code);
      assert.equal(row.decoded.companyClass, group);
      assert.equal(row.warnings.length, code === 'FLC' ? 1 : 0);
    });
  }
}

test('Tamil Nadu regression', () => {
  const row = valid('U74999TN2012PTC088020');
  assert.equal(row.decoded.state, 'Tamil Nadu');
  assert.equal(row.decoded.registration, '088020');
  assert.deepEqual(row.warnings, []);
});

test('Unapproved alternatives are invalid', () => {
  for (const code of ['CG', 'UK', 'UL', 'LA', 'DH']) {
    assert.equal(one(state(code)).verdict, 'Invalid');
  }
});

test('Report both unknown codes and retain independent year errors', () => {
  const reason = 'This checker does not recognise state code ZZ or company type code XYZ. Check the company record.';
  const row = one('U72200ZZ2014XYZ095263');
  assert.equal(row.reason, reason);
  assert.equal(row.verdict, 'Invalid');
  const impossible = one('U72200ZZ0000XYZ095263');
  assert.equal(impossible.consistency, 'Impossible value');
  assert.equal(impossible.reason, 'The incorporation year cannot be zero. ' + reason);
});

test('Strict references in a 1000-row batch retain warnings and duplicates', () => {
  const lines = ['U74999TN2012PTC088020', 'L72200ZZ2014PTC095263', type('XYZ'), type('FLC'), llp];
  const result = batch(Array(200).fill(lines.join('\n')).join('\n'));
  assert.deepEqual(result.summary, { total: 1000, valid: 600, invalid: 400, warnings: 400, duplicates: 995 });
  assert.match(result.rows[1].warnings.join(' '), /listed.*private/);
  assert.equal(result.rows[996].duplicateOf, 2);
});
