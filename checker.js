(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const input = get('list');
  const filter = get('filter');
  const sample = [
    'U72200TG2014PTC095263',
    'AAA0001',
    'L72200TG2014PTC095263',
    'U72200TG2014PTC095263'
  ].join('\n');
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
    header.append(element('span', 'Line ' + row.line, 'line'), identifier(row), verdict);
    article.append(header);
    if (row.normalized && row.normalized !== row.input) {
      const change = element('p', 'Normalized to ');
      change.append(element('code', row.normalized));
      article.append(change);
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
    const details = element('details');
    details.append(element('summary', 'Check details'),
      facts({ Format: row.format, Consistency: row.consistency }));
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

  function updateFilter() {
    if (!batch) return;
    const { total, invalid } = batch.summary;
    const visible = filter.checked ? invalid : total;
    get('shown').textContent = 'Showing ' + visible + ' of ' + total;
    get('noInvalid').hidden = visible !== 0;
    for (const node of get('cards').children) {
      node.hidden = filter.checked && !node.classList.contains('invalid');
    }
  }

  function reset() {
    batch = null;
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
    const cards = document.createDocumentFragment();
    for (const row of batch.rows) cards.append(card(row));
    get('cards').replaceChildren(cards);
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
  get('export').addEventListener('click', download);
  reset();
})();
