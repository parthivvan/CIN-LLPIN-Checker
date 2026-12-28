(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const input = get('list');
  const filter = get('filter');
  const sample = [
    'L17110MH1973PLC019786',
    'AAA-1234',
    'AAA1234',
    'U74999TN2012PTC088020',
    'U40100DL2010GOI123456',
    'U62011KA2024OPC000123',
    'U12345ZZ2020XYZ123456',
    'AAA-1234'
  ].join('\n');
  const pageSize = 25;
  let visibleRows = [];
  let start = 0;
  let batch = null;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function fields(row) {
    const d = row.decoded;
    if (!d) return { entity: row.entity };
    return {
      entity: row.entity,
      listed: d.listed,
      state: d.stateCode ? d.state + ' (' + d.stateCode + ')' : d.state,
      year: d.year,
      type: d.typeCode ? d.companyType + ' (' + d.typeCode + ')' : d.companyType
    };
  }

  function facts(values) {
    const list = element('dl');
    for (const [name, value] of Object.entries(values)) {
      const pair = element('div');
      pair.append(element('dt', name), element('dd', value));
      list.append(pair);
    }
    return list;
  }

  function identifier(row) {
    const code = element('code');
    code.dir = 'ltr';
    // Parser positions refer to the trimmed string. Keep the original on screen.
    const offset = row.input.match(/^[ \t]*/)[0].length;
    if (!row.position || row.reason.startsWith('Missing hyphen')) {
      code.textContent = row.input;
    } else {
      const i = offset + row.position - 1;
      const char = String.fromCodePoint(row.input.codePointAt(i));
      code.append(row.input.slice(0, i), element('mark', char), row.input.slice(i + char.length));
    }
    return code;
  }

  function card(row) {
    const invalid = row.verdict === 'Invalid';
    const article = element('article', null, invalid ? 'invalid' : '');
    const header = element('div', null, 'rowhead');
    const verdict = element('strong', row.verdict, invalid ? 'bad' : 'good');
    const icon = element('span', invalid ? '⊗' : '✓');
    icon.setAttribute('aria-hidden', 'true');
    verdict.prepend(icon);
    const long = row.input.length > 120;
    const label = long ? element('code', row.input.slice(0, 60) + '… (' + row.input.length + ' characters)') : identifier(row);
    header.append(element('span', 'Line ' + row.line, 'line'), label, verdict);
    article.append(header);
    const details = element('details');
    details.append(element('summary', 'Check details'));
    if (long) details.append(element('p', 'Original input'), identifier(row));
    if (row.normalized && row.normalized !== row.input) {
      const change = element('p', 'Normalized to ');
      change.append(element('code', row.normalized));
      (long ? details : article).append(change);
    }
    const reason = row.consistency === 'Impossible value'
      ? 'The CIN format matches. ' + row.reason : row.reason;
    article.append(element('p', reason, invalid ? 'bad' : 'reason'));
    if (row.suggestion) article.append(element('p', row.suggestion));
    for (const warning of row.warnings) article.append(element('p', 'Warning. ' + warning, 'warn'));
    if (row.duplicateOf) article.append(element('p', 'This is a duplicate of line ' + row.duplicateOf + '.', 'link'));

    const d = row.decoded;
    if (d) {
      const f = fields(row);
      article.append(facts({
        Entity: f.entity, 'Listing flag': f.listed, State: f.state, Year: f.year, 'Company type': f.type
      }));
    } else if (row.entity !== 'Undetermined') {
      article.append(element('p', 'Likely entity type — ' + row.entity, 'reason'));
    }
    details.append(facts({ Format: row.format, Consistency: row.consistency }));
    if (d && row.kind === 'CIN') {
      details.append(facts({
        'Industry code': d.activity, 'Registration number': d.registration,
        Class: d.companyClass, Ownership: d.ownership
      }));
    } else if (d) {
      details.append(facts({ 'Entity type': d.entityType, Series: d.series, Number: d.number }));
    }
    for (const note of row.notes) details.append(element('p', note));
    article.append(details);
    return article;
  }

  function renderPage(offset) {
    start = offset;
    const count = visibleRows.length;
    const end = Math.min(start + pageSize, count);
    const range = count > pageSize ? (start + 1) + '–' + end : String(count);
    get('shown').textContent = 'Showing ' + range + ' of ' + count + (filter.checked ? ' invalid' : '');
    get('noInvalid').hidden = count !== 0;
    get('cards').replaceChildren(...visibleRows.slice(start, end).map(card));
    for (const pager of document.querySelectorAll('.pager')) {
      pager.hidden = count <= pageSize;
      pager.querySelector('.prev').disabled = start === 0;
      pager.querySelector('.next').disabled = end === count;
      pager.querySelector('span').textContent = 'Page ' + (1 + start / pageSize) + ' of ' + Math.ceil(count / pageSize);
    }
  }

  function updateFilter() {
    if (!batch) return;
    visibleRows = filter.checked ? batch.rows.filter(row => row.verdict === 'Invalid') : batch.rows;
    renderPage(0);
  }

  function reset() {
    batch = null;
    visibleRows = [];
    filter.checked = false;
    get('report').hidden = true;
    get('export').disabled = true;
    get('cards').replaceChildren();
    get('checker').className = 'empty';
    get('question').hidden = false;
    get('error').hidden = true;
    input.removeAttribute('aria-invalid');
    get('clear').hidden = !input.value;
    get('count').textContent = input.value ? 'One per line · ' : 'One per line';
  }

  function check() {
    reset();
    const result = CinLlpParser.parseList(input.value);
    get('question').hidden = true;
    if (!result.rows.length) {
      get('checker').className = 'error';
      get('error').hidden = false;
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    batch = result;
    const n = batch.summary.total;
    get('count').textContent = n + (n === 1 ? ' line · ' : ' lines · ');
    get('checker').className = 'results';
    get('notice').textContent = batch.notice;
    for (const [key, value] of Object.entries(batch.summary)) get(key).textContent = value;
    updateFilter();
    get('report').hidden = false;
    get('export').disabled = false;
    get('heading').focus({ preventScroll: true });
    if (get('shown').getBoundingClientRect().bottom > window.innerHeight) {
      get('notice').scrollIntoView({ block: 'start' });
    }
  }

  function csvCell(value) {
    let text = String(value ?? '');
    // Quoting alone does not stop spreadsheet programs from evaluating formulas.
    if (/^[\t\r\n]|^[\s\p{Cf}]*[=+\-@＝＋－＠]/u.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  }

  function download() {
    if (!batch) return;
    const records = [
      [batch.notice],
      ['line', 'input', 'entity', 'verdict', 'reason and warnings', 'suggestion',
        'listed', 'state', 'year', 'company type', 'duplicate of']
    ];
    for (const row of batch.rows) {
      const f = fields(row);
      const messages = [row.format + '.', row.reason, ...row.warnings.map(w => 'Warning. ' + w)];
      records.push([row.line, row.input, f.entity, row.verdict, messages.join(' '),
        row.suggestion, f.listed, f.state, f.year, f.type, row.duplicateOf]);
    }
    const csv = records.map(record => record.map(csvCell).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv, '\r\n'], { type: 'text/csv;charset=utf-8' }));
    const link = element('a');
    link.href = url;
    link.download = 'cin-llpin-results.csv';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  input.addEventListener('input', reset);
  // Avoid slow per-line editing in browsers for large clipboard imports.
  // Keep native paste and undo for ordinary edits.
  input.addEventListener('paste', event => {
    const text = event.clipboardData?.getData('text/plain');
    if (!text || text.length < 8192) return;
    event.preventDefault();
    input.setRangeText(text.replace(/\r\n?/g, '\n'), input.selectionStart, input.selectionEnd, 'end');
    reset();
  });
  input.form.addEventListener('submit', event => {
    event.preventDefault();
    check();
  });
  get('sample').addEventListener('click', () => {
    input.value = sample;
    check();
  });
  get('clear').addEventListener('click', () => {
    input.value = '';
    reset();
    input.focus();
  });
  filter.addEventListener('change', updateFilter);
  const pager = document.querySelector('.pager');
  get('cards').after(pager.cloneNode(true));
  for (const button of document.querySelectorAll('.pager button')) {
    button.addEventListener('click', () => {
      renderPage(start + (button.classList.contains('next') ? pageSize : -pageSize));
      get('shown').focus({ preventScroll: true });
      get('shown').scrollIntoView({ block: 'start' });
    });
  }
  get('export').addEventListener('click', download);
  reset();
})();
