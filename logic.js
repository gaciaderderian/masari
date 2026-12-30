// Pure logic: dates, money, periods, repeats, backups and file exports. No DOM here, so it can be tested in Node.

export const pad = n => String(n).padStart(2, '0');
export const today = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const utc = s => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const str = d => d.toISOString().slice(0, 10); // d is always UTC midnight here, so this is the right calendar day
export const addDays = (s, n) => { const d = utc(s); d.setUTCDate(d.getUTCDate() + n); return str(d); };
export const daysBetween = (a, b) => Math.round((utc(b) - utc(a)) / 864e5);
export const validDate = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(utc(s)) && str(utc(s)) === s;
export function addMonths(s, n, day) {
  const [y, m, d] = s.split('-').map(Number), last = new Date(Date.UTC(y, m - 1 + n + 1, 0));
  return `${last.getUTCFullYear()}-${pad(last.getUTCMonth() + 1)}-${pad(Math.min(day || d, last.getUTCDate()))}`;
}
export const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const weekday = s => utc(s).getUTCDay();
export const short = s => `${+s.slice(8)} ${MON[+s.slice(5, 7) - 1]}`;
export const long = s => `${DAY[weekday(s)]}, ${+s.slice(8)} ${MONTH[+s.slice(5, 7) - 1]}`;

// ---------- money ----------
export const SYM = { USD: '$', LBP: 'L.L. ', EUR: '€', GBP: '£' };
export const decimals = c => (c === 'LBP' ? 0 : 2);
export function fmt(n, c) {
  const p = decimals(c), r = Math.round((Math.abs(n) + 1e-9) * 10 ** p) / 10 ** p, whole = Number.isInteger(r);
  return (n < 0 && r ? '-' : '') + (SYM[c] ?? c + ' ') + r.toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : p, maximumFractionDigits: p });
}
export function compact(n, c) {
  const a = Math.abs(n), s = c === 'LBP' ? '' : SYM[c] ?? '';
  const t = a >= 1e9 ? [a / 1e9, 'B'] : a >= 1e6 ? [a / 1e6, 'M'] : a >= 1e4 ? [a / 1e3, 'k'] : [a, ''];
  return s + (t[1] ? t[0].toFixed(t[0] < 100 ? 1 : 0).replace(/\.0$/, '') + t[1] : Math.round(a).toLocaleString('en-US'));
}
// Every entry carries the rates of the day it was saved (units per 1 USD), so later rate changes never move old figures.
export const usd = e => e.amt / (e.cur === 'USD' ? 1 : e.rates?.[e.cur] || 1);
export const value = (e, c, now = {}) => (c === e.cur ? e.amt : usd(e) * (c === 'USD' ? 1 : e.rates?.[c] || now[c] || 1));

export function totals(entries, from, to, c, now) {
  const t = { in: 0, out: 0, save: 0, cats: {}, n: 0 };
  for (const e of entries) {
    if (e.date < from || e.date > to) continue;
    const v = value(e, c, now);
    if (e.type === 'out') { t.out += v; t.cats[e.cat] = (t.cats[e.cat] || 0) + v; t.n++; }
    else if (e.type === 'in') t.in += v;
    else if (e.type === 'save') t.save += v;
    else if (e.type === 'take') t.save -= v;
  }
  t.left = t.in - t.out - t.save;
  return t;
}
export function potBalances(entries) { // in USD
  const b = {}, add = (id, v) => { b[id] = (b[id] || 0) + v; };
  for (const e of entries) {
    if (e.type === 'save' || e.type === 'open') add(e.pot, usd(e));
    else if (e.type === 'take') add(e.pot, -usd(e));
    else if (e.type === 'move') { add(e.pot, -usd(e)); add(e.to, usd(e)); }
  }
  return b;
}

// ---------- periods ----------
export const PERIODS = [['day', 'Day', 'Daily'], ['week', 'Week', 'Weekly'], ['month', 'Month', 'Monthly'], ['quarter', 'Quarter', 'Quarterly'], ['half', '6 mo', 'Every six months'], ['year', 'Year', 'Yearly']];
const monthEnd = s => addDays(addMonths(s.slice(0, 8) + '01', 1), -1);
export function period(p, d) {
  const y = d.slice(0, 4), m = +d.slice(5, 7);
  if (p === 'day') return {
    from: d, to: d, label: short(d), name: long(d),
    bars: [...Array(7)].map((_, i) => { const x = addDays(d, i - 6); return { l: DAY[weekday(x)].slice(0, 3), from: x, to: x, go: ['day', x] }; }),
  };
  if (p === 'week') {
    const from = addDays(d, -((weekday(d) + 6) % 7)), to = addDays(from, 6);
    return { from, to, label: `${short(from)} to ${short(to)}`, name: 'that week', bars: [...Array(7)].map((_, i) => { const x = addDays(from, i); return { l: DAY[weekday(x)].slice(0, 3), from: x, to: x, go: ['day', x] }; }) };
  }
  if (p === 'month') {
    const from = `${y}-${pad(m)}-01`, to = monthEnd(from), last = +to.slice(8);
    return { from, to, label: `${MONTH[m - 1]} ${y}`, name: MONTH[m - 1], bars: [1, 8, 15, 22, 29].filter(a => a <= last).map(a => { const b = Math.min(a + 6, last); return { l: a === b ? `${a}` : `${a}–${b}`, from: from.slice(0, 8) + pad(a), to: from.slice(0, 8) + pad(b) }; }) };
  }
  const size = { quarter: 3, half: 6, year: 12 }[p], a = Math.floor((m - 1) / size) * size + 1, from = `${y}-${pad(a)}-01`, to = monthEnd(addMonths(from, size - 1));
  const label = p === 'year' ? y : `${MON[a - 1]} to ${MON[a + size - 2]} ${y}`;
  const bars = p === 'year'
    ? [0, 1, 2, 3].map(i => { const f = addMonths(from, i * 3); return { l: `Q${i + 1}`, from: f, to: monthEnd(addMonths(f, 2)), go: ['quarter', f] }; })
    : [...Array(size)].map((_, i) => { const f = addMonths(from, i); return { l: MON[a - 1 + i], from: f, to: monthEnd(f), go: ['month', f] }; });
  return { from, to, label, name: label, bars };
}
export const shift = (p, d, dir) => { const x = period(p, d); return period(p, dir < 0 ? addDays(x.from, -1) : addDays(x.to, 1)).from; };

// Plain-language findings for a period. A period still in progress is compared with the same number of days of the one before.
export function insights(entries, p, d, now, c, rates, catName) {
  const cur = period(p, d), prev = period(p, shift(p, d, -1)), t = totals(entries, cur.from, cur.to, c, rates), out = [];
  const running = now >= cur.from && now < cur.to, days = daysBetween(cur.from, running ? now : cur.to) + 1;
  // Days before the first entry were not tracked, so they do not count in averages or comparisons.
  const first = entries.reduce((a, e) => (e.date < a ? e.date : a), now), tracked = first > cur.from ? daysBetween(first, running ? now : cur.to) + 1 : days, slack = { day: 0, week: 1 }[p] ?? 3;
  if (!t.n) return ['Nothing spent in this period.'];
  const prevTo = running && addDays(prev.from, days - 1) < prev.to ? addDays(prev.from, days - 1) : prev.to;
  const before = totals(entries, prev.from, prevTo, c, rates).out;
  if (before > 0 && first <= addDays(prev.from, slack)) {
    const diff = t.out - before, pc = Math.round(Math.abs(diff) / before * 100), what = { day: 'the day before', week: 'the week before', month: prev.name, quarter: 'the quarter before', half: 'the six months before', year: prev.name }[p];
    const than = (running ? 'the same days of ' : '') + what;
    out.push(pc < 1 ? `About the same as ${than}.` : `${pc > 300 ? fmt(Math.abs(diff), c) : pc + '%'} ${diff > 0 ? 'more' : 'less'} than ${than}.`);
  }
  if (p === 'day') {
    const from = first > d.slice(0, 8) + '01' ? first : d.slice(0, 8) + '01', n = daysBetween(from, d) + 1, m = totals(entries, from, d, c, rates).out / n;
    if (n > 2) out.push(`Your daily average this month is ${fmt(Math.round(m * 100) / 100, c)}.`);
  } else out.push(`That is ${fmt(t.out / tracked, c)} a day on average.`);
  const [id, v] = Object.entries(t.cats).sort((a, b) => b[1] - a[1])[0];
  if (Object.keys(t.cats).length > 1) out.push(`${catName(id)} took the biggest share, ${Math.round(v / t.out * 100)}%.`);
  if (t.in > 0 && p !== 'day' && p !== 'week') out.push(t.save > 0 ? `You saved ${Math.round(t.save / t.in * 100)}% of what you earned.` : 'You have not saved anything in this period yet.');
  return out;
}

// ---------- repeats ----------
export const nextDate = (date, every, day) => (every === 'week' ? addDays(date, 7) : addMonths(date, every === 'year' ? 12 : 1, day));
export function runRepeats(S, now, uid) {
  let n = 0;
  for (const r of S.recs) {
    for (let guard = 0; r.next <= now && guard < 600; guard++) {
      S.entries.push({ id: uid(), type: r.type, amt: r.amt, cur: r.cur, cat: r.cat, pot: r.pot, note: r.note, date: r.next, at: Date.now() + n, rates: { ...S.rates }, rec: r.id });
      r.next = nextDate(r.next, r.every, r.day); n++;
    }
  }
  return n;
}

// ---------- savings pots typed as text, one per line: "Travel 5000" ----------
export function parsePots(text) {
  return text.split(/\n+/).map(l => l.trim()).filter(Boolean).map(l => {
    const m = l.match(/^(.*?)[\s:,=-]*\$?\s*(\d[\d,]*(?:\.\d+)?)\s*(k)?\s*\$?$/i);
    return m && m[1].trim() ? { name: m[1].trim().slice(0, 30), target: parseFloat(m[2].replace(/,/g, '')) * (m[3] ? 1000 : 1) } : { name: l.slice(0, 30), target: 0 };
  }).slice(0, 40);
}

// ---------- restoring a backup: keep only known fields with sane values ----------
export function clean(o) {
  if (!o || o.app !== 'masari' || !Array.isArray(o.entries)) return null;
  const s = (v, n = 80) => String(v ?? '').slice(0, n), id = v => s(v, 40).replace(/[^\w-]/g, ''), num = v => (Number.isFinite(+v) && +v > 0 ? +v : 0), col = v => (/^#[0-9a-f]{6}$/i.test(v) ? v : '#75827B'), arr = v => (Array.isArray(v) ? v : []);
  const code = v => (/^[A-Z]{3}$/.test(v) ? v : 'USD'), rates = r => Object.fromEntries(Object.entries(r || {}).filter(([k, v]) => /^[A-Z]{3}$/.test(k) && num(v)).map(([k, v]) => [k, +v]));
  const R = rates(o.rates); if (!R.LBP) R.LBP = 89500;
  const rec = e => ({ amt: num(e.amt), cur: code(e.cur), cat: id(e.cat), pot: id(e.pot), note: s(e.note, 120) });
  const known = c => (c === 'USD' || R[c] ? c : 'USD');
  return {
    v: 1, setup: true, rates: R, main: known(code(o.main)), second: known(code(o.second)), theme: ['auto', 'light', 'dark'].includes(o.theme) ? o.theme : 'auto', last: known(code(o.last)), backup: num(o.backup),
    cats: arr(o.cats).map(c => ({ id: id(c.id), kind: c.kind === 'in' ? 'in' : 'out', name: s(c.name, 30), icon: id(c.icon), color: col(c.color), limit: num(c.limit), off: !!c.off })),
    pots: arr(o.pots).map(c => ({ id: id(c.id), name: s(c.name, 30), icon: id(c.icon), color: col(c.color), target: num(c.target), by: validDate(c.by) ? c.by : '', off: !!c.off })),
    entries: o.entries.filter(e => validDate(e?.date) && num(e.amt) && ['out', 'in', 'save', 'take', 'move', 'open'].includes(e.type)).map(e => ({ id: id(e.id), type: e.type, ...rec(e), to: id(e.to), date: e.date, at: num(e.at), rates: rates(e.rates), rec: id(e.rec) })),
    recs: arr(o.recs).filter(r => validDate(r?.next) && num(r.amt) && ['out', 'in', 'save'].includes(r.type) && ['week', 'month', 'year'].includes(r.every)).map(r => ({ id: id(r.id), type: r.type, ...rec(r), every: r.every, day: Math.min(31, num(r.day) || 1), next: r.next })),
  };
}

// ---------- daily reminder as a calendar file ----------
export const reminder = (time, now) => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Masari//EN', 'BEGIN:VEVENT', 'UID:masari-daily-reminder', `DTSTAMP:${now.replace(/-/g, '')}T000000Z`, `DTSTART:${now.replace(/-/g, '')}T${time.replace(':', '')}00`, 'DURATION:PT5M', 'RRULE:FREQ=DAILY', 'TRANSP:TRANSPARENT', 'SUMMARY:Log today in Masari', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Log today in Masari', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');

// ---------- Excel workbook (a stored zip of XML parts) ----------
const CRC = [...Array(256)].map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = b => { let c = ~0; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
function zip(files) {
  const enc = new TextEncoder(), parts = [], dir = []; let at = 0;
  const h = (...f) => { const b = new Uint8Array(f.reduce((a, [n]) => a + n, 0)), v = new DataView(b.buffer); let o = 0; for (const [n, x] of f) { n === 2 ? v.setUint16(o, x, true) : v.setUint32(o, x, true); o += n; } return b; };
  for (const [name, text] of files) {
    const n = enc.encode(name), d = enc.encode(text), k = crc(d), common = [[2, 20], [2, 0x800], [2, 0], [2, 0], [2, 33], [4, k], [4, d.length], [4, d.length], [2, n.length], [2, 0]];
    parts.push(h([4, 0x04034b50], ...common), n, d);
    dir.push(h([4, 0x02014b50], [2, 20], ...common, [2, 0], [2, 0], [2, 0], [4, 0], [4, at]), n);
    at += 30 + n.length + d.length;
  }
  const size = dir.reduce((a, b) => a + b.length, 0), all = [...parts, ...dir, h([4, 0x06054b50], [2, 0], [2, 0], [2, files.length], [2, files.length], [4, size], [4, at], [2, 0])];
  const out = new Uint8Array(all.reduce((a, b) => a + b.length, 0)); let o = 0; for (const b of all) { out.set(b, o); o += b.length; } return out;
}
const xml = s => String(s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// sheets: [{name, widths, rows}]; a cell is text, a number, or {d:'YYYY-MM-DD'}; the first row is the header
export function xlsx(sheets) {
  const ref = (r, c) => String.fromCharCode(65 + c) + (r + 1), H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', NS = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"', RN = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', PR = 'xmlns="http://schemas.openxmlformats.org/package/2006/relationships"';
  const cell = (v, r, c) => v === '' || v == null ? '' : v.d ? `<c r="${ref(r, c)}" s="2"><v>${daysBetween('1899-12-30', v.d)}</v></c>` : typeof v === 'number' ? `<c r="${ref(r, c)}" s="3"><v>${Math.round(v * 100) / 100}</v></c>` : `<c r="${ref(r, c)}" t="inlineStr"${r ? '' : ' s="1"'}><is><t xml:space="preserve">${xml(v)}</t></is></c>`;
  return zip([
    ['[Content_Types].xml', H + `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels', H + `<Relationships ${PR}><Relationship Id="rId1" Type="${RN}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', H + `<workbook ${NS} xmlns:r="${RN}"><sheets>${sheets.map((s, i) => `<sheet name="${xml(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', H + `<Relationships ${PR}>${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${RN}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId99" Type="${RN}/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', H + `<styleSheet ${NS}><numFmts count="1"><numFmt numFmtId="164" formatCode="dd mmm yyyy"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0E3B2E"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="4"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/><xf numFmtId="164" applyNumberFormat="1"/><xf numFmtId="4" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
    ...sheets.map((s, i) => [`xl/worksheets/sheet${i + 1}.xml`, H + `<worksheet ${NS}><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${s.widths.map((w, c) => `<col min="${c + 1}" max="${c + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${s.rows.map((r, y) => `<row r="${y + 1}">${r.map((v, x) => cell(v, y, x)).join('')}</row>`).join('')}</sheetData></worksheet>`]),
  ]);
}
const TYPE = { out: 'Spent', in: 'Earned', save: 'Saved', take: 'Taken from savings', move: 'Moved between pots', open: 'Starting balance' };
export function workbook(S) {
  const cat = Object.fromEntries(S.cats.map(c => [c.id, c.name])), pot = Object.fromEntries(S.pots.map(c => [c.id, c.name])), es = [...S.entries].sort((a, b) => a.date.localeCompare(b.date) || a.at - b.at);
  const months = [...new Set(es.map(e => e.date.slice(0, 7)))], outs = S.cats.filter(c => c.kind === 'out'), bal = potBalances(es);
  return xlsx([
    { name: 'Entries', widths: [13, 20, 24, 24, 16, 10, 14, 18, 30], rows: [['Date', 'Type', 'Category or pot', 'Moved to', 'Amount', 'Currency', 'In USD', 'In L.L.', 'Note'], ...es.map(e => [{ d: e.date }, TYPE[e.type], (e.type === 'out' || e.type === 'in' ? cat[e.cat] : pot[e.pot]) || '', e.type === 'move' ? pot[e.to] || '' : '', e.amt, e.cur, usd(e), value(e, 'LBP', S.rates), e.note || ''])] },
    { name: 'By month', widths: [14, 14, 14, 14, 14], rows: [['Month', 'Earned USD', 'Spent USD', 'Saved USD', 'Left USD'], ...months.map(m => { const p = period('month', m + '-01'), t = totals(es, p.from, p.to, 'USD', S.rates); return [p.label, t.in, t.out, t.save, t.left]; })] },
    { name: 'By category', widths: [14, 26, 14], rows: [['Month', 'Category', 'Spent USD'], ...months.flatMap(m => { const p = period('month', m + '-01'), t = totals(es, p.from, p.to, 'USD', S.rates); return outs.filter(c => t.cats[c.id]).map(c => [p.label, c.name, t.cats[c.id]]); })] },
    { name: 'Savings', widths: [26, 14, 14, 14], rows: [['Pot', 'Saved USD', 'Target USD', 'To go USD'], ...S.pots.map(p => [p.name, bal[p.id] || 0, p.target, Math.max(0, p.target - (bal[p.id] || 0))])] },
  ]);
}
