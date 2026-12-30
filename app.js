import * as L from './logic.js';
const { fmt, totals, usd } = L;

// ---------- icons ----------
const IC = {
  home: 'M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z', list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01', plus: 'M12 5v14M5 12h14',
  jar: 'M7 4h10M8 4v3a4 4 0 0 0-2 3.500V18a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-7.500A4 4 0 0 0 16 7V4M6 13h12', chart: 'M5 20v-7M12 20V5M19 20v-10', house: 'M4 11l8-7 8 7v9H4zM10 20v-5h4v5',
  cart: 'M3 5h2l2.500 10h10L20 8H6M9 19.500h.01M16 19.500h.01', car: 'M5 12l1.500-5h11L19 12M4 12h16v5H4zM7 17v2M17 17v2M7.500 14.500h.01M16.500 14.500h.01', food: 'M7 4v6M4.500 4v4a2.500 2.500 0 0 0 5 0V4M7 10v10M17 20v-7h-3V8c0-2.500 1.500-4 3-4z',
  bill: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6', dots: 'M6 12h.01M12 12h.01M18 12h.01', up: 'M12 19V5M6 11l6-6 6 6', down: 'M12 5v14M6 13l6 6 6-6', plane: 'M21 3L3 10.500l6.500 3L13 20zM21 3L9.500 13.500',
  shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4', brief: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16', back: 'M15 5l-7 7 7 7', fwd: 'M9 5l7 7-7 7', search: 'M11 17a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM16 16l4 4',
  swap: 'M4 8h15l-3-3M20 16H5l3 3', cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', note: 'M5 4h14v16H5zM9 9h6M9 13h4', trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', x: 'M6 6l12 12M18 6L6 18', edit: 'M4 20l1-4L16 5l3 3L8 19z', check: 'M5 12l5 5 9-10',
  gym: 'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12', star: 'M12 3l2 6.500 6.500 2.500-6.500 2.500L12 21l-2-6.500L3.500 12 10 9.500z', pill: 'M12 19a5 5 0 0 1-7-7l7-7a5 5 0 0 1 7 7zM8.500 8.500l7 7',
  hair: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.500 15.500M8.500 8.500L20 20', shirt: 'M8 4L3 7.500l2 4 2.500-1V20h9v-9.500l2.500 1 2-4L16 4a4 4 0 0 1-8 0z', gem: 'M6 4h12l3.500 5L12 21 2.500 9zM2.500 9h19M9 9l3 12 3-12',
  shoe: 'M3 6v11h18v-2.500c0-2-1.500-2.800-3.500-3.200L13 10 9 6.500C7 8.500 5 8 3 6zM3 14h18', wifi: 'M3 9.500a13 13 0 0 1 18 0M6 13a8.500 8.500 0 0 1 12 0M9 16.300a4.200 4.200 0 0 1 6 0M12 19.500h.01', repeat: 'M4 11V9a3 3 0 0 1 3-3h12l-3-3M20 13v2a3 3 0 0 1-3 3H5l3 3',
  sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', file: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7', dl: 'M12 4v11M7 11l5 5 5-5M4 20h16', ul: 'M12 16V5M7 9l5-5 5 5M4 20h16',
  moon: 'M20 14A8 8 0 1 1 10 4a6.500 6.500 0 0 0 10 10z', heart: 'M12 20S4 15 4 9.500A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.500C20 15 12 20 12 20z', tooth: 'M12 6c-2-2-7-2-7 3 0 3 1.500 4 2 7 .3 2.500 1 4 2 4 1.500 0 1-5 3-5s1.500 5 3 5c1 0 1.700-1.500 2-4 .5-3 2-4 2-7 0-5-5-5-7-3z',
  gift: 'M4 9h16v4H4zM5.500 13v7h13v-7M12 9v11M12 9C9 9 7 7.500 8 5.500S12 6 12 9zM12 9c3 0 5-1.500 4-3.500S12 6 12 9z', del: 'M9 5h11v14H9l-6-7zM12 9.500l5 5M17 9.500l-5 5', share: 'M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2', addbox: 'M4 4h16v16H4zM12 8v8M8 12h8',
};
const PICK = ['cart', 'food', 'wifi', 'gym', 'star', 'pill', 'hair', 'shirt', 'gem', 'shoe', 'house', 'car', 'bill', 'plane', 'shield', 'brief', 'chart', 'tooth', 'heart', 'gift', 'jar', 'edit', 'repeat', 'dots'];
const COLORS = ['#E0A21B', '#D9604A', '#3B7DD8', '#1C7A58', '#D4569B', '#1597A5', '#8A63C9', '#4B55C4', '#7E8F1E', '#A0622D', '#75827B'];
const ic = (n, s = 22) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[n] || IC.dots}"/></svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tile = (i, c) => `<span class="tile" style="--c:${esc(c)}">${ic(i)}</span>`;
const $ = s => document.querySelector(s);
const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b => b.toString(16).padStart(2, '0')).join('');

// ---------- saved data ----------
const KEY = 'masari.data', PIN = 'masari.pin';
const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const cat = (kind, name, icon, color) => ({ id: uid(), kind, name, icon, color, limit: 0, off: false });
const fresh = () => ({
  v: 1, setup: false, rates: { LBP: 89500, EUR: 0.86 }, main: 'USD', second: 'LBP', theme: 'auto', last: 'USD', backup: 0, entries: [], recs: [], pots: [],
  cats: [cat('out', 'Groceries', 'cart', COLORS[0]), cat('out', 'Eating out', 'food', COLORS[1]), cat('out', 'Subscriptions', 'wifi', COLORS[2]), cat('out', 'Gym', 'gym', COLORS[3]), cat('out', 'Beauty', 'star', COLORS[4]), cat('out', 'Medication', 'pill', COLORS[5]), cat('out', 'Hair', 'hair', COLORS[6]), cat('out', 'Clothes', 'shirt', COLORS[7]), cat('out', 'Accessories', 'gem', COLORS[8]), cat('out', 'Shoes', 'shoe', COLORS[9]), cat('out', 'Other items', 'dots', COLORS[10]),
    cat('in', 'Salary', 'brief', COLORS[3]), cat('in', 'Freelance', 'edit', COLORS[2]), cat('in', 'Business', 'chart', COLORS[0]), cat('in', 'Gift', 'gift', COLORS[1]), cat('in', 'Other', 'dots', COLORS[10])],
});
let S = get(KEY) || fresh();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { toast('Could not save: this phone is out of space for the app'); return false; }
}

// ---------- screen state ----------
let view = 'home', F = null, locked = !!get(PIN), pinBuf = '', pinStep = null, step = 0, draft = {}, undo = null, hiddenAt = 0;
const act = { f: 'all', q: '', cat: '', from: '', to: '', n: 60 }, ana = { p: 'month', d: L.today() };
const C = id => S.cats.find(c => c.id === id) || { name: 'Deleted category', icon: 'dots', color: COLORS[10] };
const P = id => S.pots.find(c => c.id === id) || { name: 'Deleted pot', icon: 'jar', color: COLORS[10] };
const live = kind => S.cats.filter(c => c.kind === kind && !c.off), pots = () => S.pots.filter(p => !p.off);
const conv = (u, c) => (c === 'USD' ? u : u * S.rates[c]); // a balance held today, at today's rate
const T = (a, b, c = S.main) => totals(S.entries, a, b, c, S.rates);
const curs = () => ['USD', ...Object.keys(S.rates)];
const curName = { USD: 'US dollar', LBP: 'Lebanese pound', EUR: 'Euro' }, tag = c => (c === 'LBP' ? 'L.L.' : c);
const alsoOn = () => S.second !== S.main;
const fit = s => (s.length > 14 ? 32 : s.length > 11 ? 38 : s.length > 8 ? 46 : 54);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// ---------- pieces ----------
const entryRow = e => {
  const potty = !['in', 'out'].includes(e.type), k = potty ? P(e.pot) : C(e.cat);
  const what = { save: 'Saved to ' + k.name, take: 'Taken from ' + k.name, move: `${k.name} to ${P(e.to).name}`, open: k.name + ', starting balance' }[e.type] || k.name;
  const other = e.cur === 'USD' ? (S.second === 'USD' ? S.main : S.second) : 'USD';
  return `<button class="row" data-a="edit" data-v="${esc(e.id)}">${tile(k.icon, k.color)}<span class="f"><span class="b el">${esc(e.note || what)}</span><span class="sm mut el">${esc(e.note ? what : { in: 'Earned', out: 'Spent' }[e.type] || 'Savings')}${e.rec ? ', repeats' : ''}</span></span><span class="end"><span class="num ${e.type === 'in' ? 'good' : ''}">${e.type === 'in' ? '+' : ''}${fmt(e.amt, e.cur)}</span>${other !== e.cur ? `<span class="sm mut">${fmt(L.value(e, other, S.rates), other)}</span>` : ''}</span></button>`;
};
const newest = (a, b) => b.date.localeCompare(a.date) || b.at - a.at;
const nav = () => `<nav aria-label="Main"><div>${[['home', 'Home', 'home'], ['activity', 'Activity', 'list'], 0, ['savings', 'Savings', 'jar'], ['analysis', 'Analysis', 'chart']].map(x => (x ? `<button data-a="go" data-v="${x[0]}" ${view === x[0] ? 'aria-current="page"' : ''}>${ic(x[2], 24)}${x[1]}</button>` : `<button class="plus" data-a="add" data-v="out" aria-label="Add an entry">${ic('plus', 28)}</button>`)).join('')}</div></nav>`;
const sub = (t, back = 'settings', right = '') => `<div class="r"><button class="ib" data-a="go" data-v="${back}" aria-label="Back">${ic('back')}</button><h1 class="f" style="font-size:26px">${t}</h1>${right}</div>`;
const seg = (a, list, on, cls = '') => `<div class="seg ${cls}">${list.map(([v, l, full]) => `<button data-a="${a}" data-v="${esc(v)}" aria-pressed="${v === on}" ${full ? `aria-label="${full}"` : ''}>${esc(l)}</button>`).join('')}</div>`;
const limitsNow = () => {
  const m = L.period('month', L.today()), t = T(m.from, m.to, 'USD');
  return live('out').filter(c => c.limit).map(c => ({ c, v: t.cats[c.id] || 0, pc: (t.cats[c.id] || 0) / c.limit * 100 }));
};
const limitText = x => (x.pc >= 100.5 || x.v > x.c.limit ? `${x.c.name} is ${fmt(conv(x.v - x.c.limit, S.main), S.main)} over its limit this month.` : `${x.c.name} is at ${Math.round(x.pc)}% of its ${fmt(conv(x.c.limit, S.main), S.main)} limit.`);

// ---------- screens ----------
const V = {
  home() {
    const d = L.today(), m = L.period('month', d), t = T(m.from, m.to), dt = T(d, d), h = new Date().getHours(), es = S.entries.filter(e => e.date === d).sort(newest);
    const pc = v => Math.round(Math.max(0, v) / t.in * 100), sum = Math.max(0, t.out) + Math.max(0, t.save) + Math.max(0, t.left), hot = limitsNow().filter(x => x.pc >= 80);
    const recent = es.length ? es : [...S.entries].filter(e => e.type !== 'open').sort(newest).slice(0, 4), big = fmt(t.left, S.main);
    const due = S.entries.length >= 10 && Date.now() - S.backup > 14 * 864e5;
    return `<div class="page"><div class="r sb"><div><h1 style="font-size:26px">Good ${h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'}</h1><span class="mut">${L.long(d)}</span></div><button class="ib" data-a="go" data-v="settings" aria-label="Settings">${ic('sliders')}</button></div>
    <section class="hero"><span class="mut">Left to spend in ${m.name}</span><div class="num big" style="font-size:${fit(big)}px">${big}</div>${alsoOn() ? `<span class="mut">or ${fmt(T(m.from, m.to, S.second).left, S.second)}</span>` : ''}
    ${t.in > 0 && sum ? `<div class="split" aria-hidden="true"><i style="flex:${Math.max(0, t.out)};background:#fff"></i><i style="flex:${Math.max(0, t.save)};background:#7FB89B"></i><i style="flex:${Math.max(0, t.left)};background:#B9F36B"></i></div><div class="r sb sm mut" style="margin-top:6px"><span>Spent ${pc(t.out)}%</span><span>Saved ${pc(t.save)}%</span><span>Left ${pc(t.left)}%</span></div>` : '<p class="mut" style="margin-top:10px">Add what you earned this month to see what is left.</p>'}</section>
    <div class="stats">${[['down', 'Earned', t.in, 'in'], ['up', 'Spent', t.out, 'out'], ['jar', 'Saved', t.save, 'save']].map(x => { const s = S.main === 'LBP' && Math.abs(x[2]) >= 1e6 ? L.compact(x[2], 'LBP') : fmt(x[2], S.main); return `<button class="${x[3] === 'save' ? 'pale' : ''}" data-a="filterMonth" data-v="${x[3]}"><span class="lb">${ic(x[0], 16)}${x[1]}</span><span class="num" style="${s.length > 8 ? 'font-size:17px' : ''}">${s}</span></button>`; }).join('')}</div>
    ${hot.length ? `<div class="note ${hot.some(x => x.pc >= 100) ? 'warn' : ''}">${hot.map(x => `<span>${esc(limitText(x))}</span>`).join('')}</div>` : ''}
    ${due ? `<div class="note"><span>${S.backup ? 'Your last backup is over two weeks old.' : 'You have not made a backup yet.'} Your entries live only on this phone.</span><button class="lk" style="color:inherit;text-decoration:underline" data-a="backup">Back up now</button></div>` : ''}
    <div class="r sb"><h2>${es.length ? `Today, ${fmt(dt.out, S.main)} spent` : recent.length ? 'Recent entries' : 'Today'}</h2>${recent.length ? '<button class="lk" data-a="all">See all</button>' : ''}</div>
    ${recent.length ? `<div class="card">${recent.map(entryRow).join('')}</div>` : `<div class="card pad mut">Nothing yet. Tap the green plus to add your first entry.</div>`}</div>${nav()}`;
  },
  activity() {
    return `<div class="page"><h1 style="min-height:48px;display:flex;align-items:center">Activity</h1><label class="pill" style="cursor:text">${ic('search', 18)}<input type="text" id="q" placeholder="Search notes, categories, amounts" aria-label="Search entries" value="${esc(act.q)}" autocomplete="off" enterkeyhint="search"></label>
    <div class="chips">${[['all', 'All'], ['out', 'Spent'], ['in', 'Earned'], ['save', 'Savings']].map(([v, l]) => `<button data-a="filter" data-v="${v}" aria-pressed="${act.f === v}">${l}</button>`).join('')}</div>
    ${act.cat || act.from ? `<button class="note r sb" style="flex-direction:row" data-a="all"><span>${esc([act.cat && C(act.cat).name, act.from && (act.from === act.to ? L.short(act.from) : `${L.short(act.from)} to ${L.short(act.to)} ${act.to.slice(0, 4)}`)].filter(Boolean).join(', '))}</span>${ic('x', 18)}<span hidden>Clear filter</span></button>` : ''}
    <div id="list" class="col" style="gap:12px">${list()}</div></div>${nav()}`;
  },
  savings() {
    const b = L.potBalances(S.entries), ps = pots(), sum = ps.reduce((a, p) => a + (b[p.id] || 0), 0), goal = ps.reduce((a, p) => a + p.target, 0), m = L.period('month', L.today()), t = T(m.from, m.to), big = fmt(conv(sum, S.main), S.main), sh = ['#0E3B2E', '#2C6B50', '#5C9A3A', '#4B8468', '#1C5440'];
    return `<div class="page"><div class="r sb"><h1>Savings</h1><button class="ib" data-a="potEdit" aria-label="Add a savings pot">${ic('plus')}</button></div>
    ${ps.length ? `<section class="limebox"><span>Saved in ${plural(ps.length, 'pot')}</span><div class="num big" style="font-size:${fit(big)}px">${big}</div><span>${alsoOn() ? 'or ' + fmt(conv(sum, S.second), S.second) : ''}</span>${sum > 0 ? `<div class="split" aria-hidden="true">${ps.filter(p => b[p.id] > 0).map((p, i) => `<i style="flex:${b[p.id]};background:${sh[i % 5]}"></i>`).join('')}</div>` : ''}<p class="b" style="margin-top:10px">${goal ? `${Math.floor(sum / goal * 100)}% of your ${fmt(conv(goal, S.main), S.main)} total. ` : ''}${fmt(t.save, S.main)} added in ${m.name}.</p></section>` : ''}
    ${ps.map(p => { const v = b[p.id] || 0, pc = p.target ? Math.floor(v / p.target * 100) : 0; return `<button class="card r" style="padding:12px 14px;width:100%" data-a="pot" data-v="${p.id}">${tile(p.icon, p.color)}<span class="f col" style="gap:7px"><span class="r sb"><span class="b el" style="font-size:16px">${esc(p.name)}</span><span class="mut" style="flex:none;font-size:14px"><b class="num" style="font-size:17px;color:var(--ink)">${fmt(conv(v, S.main), S.main)}</b>${p.target && S.main !== 'LBP' ? ' of ' + fmt(conv(p.target, S.main), S.main) : ''}</span></span>${p.target ? `<span class="r" style="gap:10px"><span class="track f" style="--c:${p.color}"><i style="width:${Math.max(0, Math.min(100, pc))}%"></i></span><span class="sm b" style="width:36px;text-align:right">${pc}%</span></span>` : ''}</span></button>`; }).join('') || `<div class="card pad col" style="gap:14px"><span class="mut">Make a pot for each thing you are saving for, such as travel or an emergency fund.</span><button class="go" data-a="potEdit">Add a pot</button></div>`}</div>${nav()}`;
  },
  analysis() {
    const { p, d } = ana, now = L.today(), x = L.period(p, d), t = T(x.from, x.to), c = S.main, big = fmt(t.out, c), fut = L.shift(p, d, 1) > now;
    const bars = x.bars.map(b => ({ ...b, v: T(b.from, b.to).out })), mx = Math.max(...bars.map(b => b.v), 0.01), cs = Object.entries(t.cats).sort((a, b) => b[1] - a[1]);
    const top = cs.length > 6 ? cs.slice(0, 5) : cs, rest = cs.slice(top.length).reduce((a, [, v]) => a + v, 0), parts = [...top.map(([id, v]) => [C(id).name, C(id).color, v]), ...(rest ? [['Everything else', COLORS[10], rest]] : [])], R = 2 * Math.PI * 46;
    let at = 0;
    return `<div class="page"><div class="r sb"><h1>Analysis</h1><label class="ib" style="position:relative">${ic('cal')}<input type="date" id="jump" aria-label="Go to a date" value="${d}" max="${now}" style="position:absolute;inset:0;opacity:0;width:100%;height:100%"></label></div>
    ${seg('per', L.PERIODS, p, 't')}
    <section class="card pad"><div class="r sb" style="margin:-6px -6px 2px"><button class="ib" data-a="step" data-v="-1" aria-label="Earlier">${ic('back')}</button><span class="b">${x.label}</span><button class="ib" data-a="step" data-v="1" aria-label="Later" ${fut ? 'disabled' : ''}>${ic('fwd')}</button></div>
    <span class="mut" style="font-size:14px">Spent</span><div class="num" style="font-size:${big.length > 14 ? 30 : 38}px">${big}</div>${alsoOn() ? `<span class="mut" style="font-size:14px">or ${fmt(T(x.from, x.to, S.second).out, S.second)}</span>` : ''}
    <div class="bars ${bars.length > 6 ? 'seven' : ''}">${bars.map(b => { const on = p === 'day' ? b.from === d : now >= b.from && now <= b.to; const inner = `<span class="v">${b.v ? L.compact(b.v, c) : ''}</span><i style="height:${b.v ? Math.max(4, Math.round(b.v / mx * 86)) : 3}px"></i><span class="l">${b.l}</span>`; return b.go && b.from <= now ? `<button class="${on ? 'on' : ''}" data-a="zoom" data-v="${b.go.join(',')}" aria-label="${b.l}, ${fmt(b.v, c)}">${inner}</button>` : `<div class="${on ? 'on' : ''}">${inner}</div>`; }).join('')}</div></section>
    <div class="note">${L.insights(S.entries, p, d, now, c, S.rates, id => C(id).name).map(s => `<span>${esc(s)}</span>`).join('')}</div>
    <div class="hero r sb" style="border-radius:22px;padding:14px 18px;gap:8px">${[['Earned', t.in], ['Saved', t.save], ['Left over', t.left]].map(([l, v]) => `<div class="col"><span class="sm mut">${l}</span><span class="num" style="font-size:20px;white-space:nowrap">${c === 'LBP' && Math.abs(v) >= 1e6 ? (v < 0 ? '-' : '') + L.compact(v, c) : fmt(v, c)}</span></div>`).join('')}</div>
    ${cs.length ? `<section class="card pad r" style="gap:14px"><svg role="img" aria-label="Share of spending by category" width="112" height="112" viewBox="0 0 112 112">${parts.map(([, col, v]) => { const w = v / t.out * R, s = `<circle cx="56" cy="56" r="46" fill="none" stroke="${col}" stroke-width="17" stroke-dasharray="${parts.length > 1 ? Math.max(w - 2, 1) : R} ${R}" stroke-dashoffset="${-at}" transform="rotate(-90 56 56)"/>`; at += w; return s; }).join('')}</svg><div class="leg">${parts.map(([n, col, v]) => `<div><i style="background:${col}"></i><span class="f el">${esc(n)}</span><b class="b">${Math.round(v / t.out * 100)}%</b></div>`).join('')}</div></section>
    <h2>By category</h2><div class="card">${cs.map(([id, v]) => { const k = C(id), lim = p === 'month' && k.limit ? conv(k.limit, c) : 0; return `<button class="row" data-a="catRows" data-v="${esc(id)}">${tile(k.icon, k.color)}<span class="f" style="gap:6px"><span class="r sb"><span class="b el">${esc(k.name)}</span><span class="num">${fmt(v, c)}</span></span>${lim ? `<span class="track" style="--c:${v > lim ? 'var(--bad)' : k.color}"><i style="width:${Math.min(100, v / lim * 100)}%"></i></span><span class="sm ${v > lim ? 'bad b' : 'mut'}">${v > lim ? fmt(v - lim, c) + ' over' : fmt(lim - v, c) + ' left'} of ${fmt(lim, c)}</span>` : ''}</span></button>`; }).join('')}</div>` : ''}</div>${nav()}`;
  },
  settings() {
    const item = (i, t, s, a, v = '') => `<button class="row" data-a="${a}" data-v="${v}">${tile(i, COLORS[3])}<span class="f"><span class="b">${t}</span><span class="sm mut">${s}</span></span><span class="mut">${ic('fwd', 18)}</span></button>`;
    return `<div class="page sub">${sub('Settings', 'home')}
    <div class="card">${item('swap', 'Currencies', `1 USD = ${fmt(S.rates.LBP, 'LBP')}`, 'go', 'currencies')}${item('cart', 'Categories and limits', `${live('out').length} spending, ${live('in').length} earning`, 'go', 'cats')}${item('repeat', 'Repeating entries', S.recs.length ? plural(S.recs.length, 'active entry').replace('entrys', 'entries') : 'None yet', 'go', 'recs')}</div>
    <div class="card">${item('dl', 'Back up', S.backup ? 'Last backup ' + L.short(L.today(new Date(S.backup))) : 'Save a copy to Files or iCloud', 'backup')}${item('ul', 'Restore a backup', 'Replaces what is on this phone', 'restore')}${item('file', 'Export to Excel', 'All entries, monthly totals and savings', 'excel')}</div>
    <div class="card">${item('lock', 'Change PIN', 'Locks after a minute away', 'pinChange')}${item('bell', 'Daily reminder', 'Adds an alert to your iPhone calendar', 'remind')}</div>
    <h2>Appearance</h2>${seg('theme', [['auto', 'Same as phone'], ['light', 'Light'], ['dark', 'Dark']], S.theme)}
    <button class="go red" data-a="wipeAsk">Erase everything</button></div>`;
  },
  currencies() {
    return `<div class="page sub">${sub('Currencies')}
    <section class="hero"><span class="mut">Your rate for 1 US dollar</span><div class="r sb"><span class="num" style="font-size:38px">${fmt(S.rates.LBP, 'LBP')}</span><button class="ib lime" data-a="rate" data-v="LBP" aria-label="Edit the rate">${ic('edit')}</button></div><p class="mut" style="margin-top:8px">A new rate applies to new entries. Older ones keep the rate from the day you saved them.</p></section>
    <h2>In your app</h2><div class="card">${curs().map(c => { const inner = `<span class="tile num" style="--c:${COLORS[3]};font-size:${c.length > 2 && !L.SYM[c] ? 13 : 16}px">${esc((L.SYM[c] || c).trim())}</span><span class="f"><span class="b">${esc(curName[c] || c)}</span><span class="sm mut">${c === 'USD' ? 'Rates are set against the dollar' : `1 USD = ${esc(c === 'LBP' ? fmt(S.rates[c], c) : S.rates[c] + ' ' + c)}`}</span></span>`; return c === 'USD' ? `<div class="row">${inner}</div>` : `<button class="row" data-a="rate" data-v="${c}">${inner}<span class="mut">${ic('edit', 18)}</span></button>`; }).join('')}<button class="row good b" style="justify-content:center" data-a="rate">${ic('plus', 20)}Add a currency</button></div>
    <h2>Show totals in</h2>${seg('main', curs().map(c => [c, tag(c)]), S.main)}<h2>And underneath</h2>${seg('second', curs().map(c => [c, tag(c)]), S.second)}</div>`;
  },
  cats() {
    const group = (k, t) => `<h2>${t}</h2><div class="card">${live(k).map(c => `<button class="row" data-a="catEdit" data-v="${c.id}">${tile(c.icon, c.color)}<span class="f"><span class="b">${esc(c.name)}</span>${k === 'out' ? `<span class="sm mut">${c.limit ? 'Limit ' + fmt(c.limit, 'USD') + ' a month' : 'No limit'}</span>` : ''}</span><span class="mut">${ic('edit', 18)}</span></button>`).join('')}<button class="row good b" style="justify-content:center" data-a="catEdit" data-v="new-${k}">${ic('plus', 20)}Add a category</button></div>`;
    return `<div class="page sub">${sub('Categories')}${group('out', 'Spending')}${group('in', 'Earning')}</div>`;
  },
  recs() {
    const ev = { week: 'Every week', month: 'Every month', year: 'Every year' };
    return `<div class="page sub">${sub('Repeating entries')}<p class="mut">These add themselves on their date. To make one, tap the repeat button when you add an entry.</p>${S.recs.length ? `<div class="card">${S.recs.map(r => { const k = r.type === 'save' ? P(r.pot) : C(r.cat); return `<button class="row" data-a="recEdit" data-v="${r.id}">${tile(k.icon, k.color)}<span class="f"><span class="b el">${esc(r.note || k.name)}</span><span class="sm mut">${ev[r.every]}, next ${L.short(r.next)}</span></span><span class="num ${r.type === 'in' ? 'good' : ''}">${r.type === 'in' ? '+' : ''}${fmt(r.amt, r.cur)}</span></button>`; }).join('')}</div>` : `<div class="card pad mut">Good ones to start with: salary, gym, phone and internet.</div>`}</div>`;
  },
  form() {
    const special = { take: 'Take from', move: 'Move from', open: 'Starting balance of' }[F.type], ps = pots().filter(p => F.type !== 'move' || p.id !== F.pot), dateL = F.date === L.today() ? 'Today' : F.date === L.addDays(L.today(), -1) ? 'Yesterday' : L.short(F.date);
    const picks = F.type === 'out' || F.type === 'in' ? S.cats.filter(c => c.kind === F.type && (!c.off || c.id === F.cat)) : F.type === 'save' ? S.pots.filter(p => !p.off || p.id === F.pot) : F.type === 'move' ? ps : [], on = F.type === 'move' ? F.to : F.type === 'save' ? F.pot : F.cat;
    const reps = { '': 'Does not repeat', week: 'Every week', month: 'Every month', year: 'Every year' }, notes = [...new Set([...S.entries].sort(newest).filter(e => e.note && (e.cat === F.cat || !F.cat)).map(e => e.note))].slice(0, 12);
    return `<div class="form"><div class="r sb"><button class="ib" data-a="close" aria-label="Close">${ic('x')}</button><h1 style="font-size:20px" class="el">${special ? `${special} ${esc(P(F.pot).name)}` : F.id ? 'Edit entry' : 'New entry'}</h1>${F.id ? `<button class="ib red" data-a="del" aria-label="Delete this entry">${ic('trash')}</button>` : '<span style="width:48px"></span>'}</div>
    ${special ? '' : seg('type', [['out', 'Spent'], ['in', 'Earned'], ['save', 'Saved']], F.type)}
    <div class="num amt" id="amt" aria-live="polite"></div><div class="mut other" id="other"></div>
    <div style="align-self:center;min-width:180px">${seg('cur', curs().map(c => [c, tag(c)]), F.cur)}</div>
    ${F.type === 'move' ? '<span class="b">Move to</span>' : ''}
    ${picks.length ? `<div class="cats ${picks.length <= 5 ? 'one' : ''}" id="cats">${picks.map(c => `<button data-a="pick" data-v="${c.id}" aria-pressed="${c.id === on}"><span class="ring">${tile(c.icon, c.color)}</span><span class="el">${esc(c.name)}</span></button>`).join('')}</div>` : F.type === 'save' ? '<button class="go alt" data-a="potEdit">Add a savings pot first</button>' : ''}
    <div class="opts"><label class="pill">${ic('cal', 18)}<span>${dateL}</span><input type="date" id="date" aria-label="Date" value="${F.date}" max="${L.today()}"></label>${special || F.rec ? '' : `<label class="pill ${F.rep ? 'set' : ''}">${ic('repeat', 18)}${F.rep ? `<span>${{ week: 'Weekly', month: 'Monthly', year: 'Yearly' }[F.rep]}</span>` : ''}<select id="rep" aria-label="Repeat">${Object.entries(reps).map(([v, l]) => `<option value="${v}" ${v === F.rep ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`}<label class="pill f">${ic('note', 18)}<input type="text" id="note" placeholder="Note" aria-label="Note" maxlength="120" value="${esc(F.note)}" list="notes" autocomplete="off" enterkeyhint="done"></label><datalist id="notes">${notes.map(n => `<option value="${esc(n)}">`).join('')}</datalist></div>
    <div class="keys">${keys('key', F.cur === 'LBP' ? '000' : '.')}</div><button class="go" data-a="saveEntry">${F.id ? 'Save changes' : 'Save'}</button></div>`;
  },
};
const keys = (a, extra) => ['1', '2', '3', '4', '5', '6', '7', '8', '9', extra, '0', 'del'].map(k => (k ? `<button data-a="${a}" data-v="${k}" ${k === 'del' ? 'aria-label="Delete last digit"' : k === '.' ? 'aria-label="Decimal point"' : ''}>${k === 'del' ? ic('del', 26) : k}</button>` : '<span class="nil"></span>')).join('');
function list() {
  const q = act.q.trim().toLowerCase(), qn = q.replace(/[,$]/g, ''), es = S.entries.filter(e => (act.f === 'all' || (act.f === 'save' ? !['in', 'out'].includes(e.type) : e.type === act.f)) && (!act.cat || e.cat === act.cat) && (!act.from || (e.date >= act.from && e.date <= act.to))
    && (!q || [e.note, ['in', 'out'].includes(e.type) ? C(e.cat).name : P(e.pot).name, e.type === 'move' ? P(e.to).name : ''].join(' ').toLowerCase().includes(q) || (qn && String(e.amt).startsWith(qn)))).sort(newest);
  if (!es.length) return `<div class="card pad mut">${S.entries.length ? 'Nothing matches.' : 'Your entries will show here, newest first.'}</div>`;
  const days = new Map(); es.slice(0, act.n).forEach(e => days.set(e.date, [...(days.get(e.date) || []), e]));
  return [...days].map(([d, r]) => { const t = totals(r, d, d, S.main, S.rates), y = d.slice(0, 4) === L.today().slice(0, 4) ? '' : ' ' + d.slice(0, 4); return `<div class="r sb" style="padding:4px 4px 0"><h2 style="font-size:18px">${d === L.today() ? 'Today' : d === L.addDays(L.today(), -1) ? 'Yesterday' : L.DAY[L.weekday(d)].slice(0, 3) + ', ' + L.short(d) + y}</h2><span class="mut" style="font-size:14px">${[t.out && fmt(t.out, S.main) + ' spent', t.in && fmt(t.in, S.main) + ' earned'].filter(Boolean).join(', ')}</span></div><div class="card">${r.map(entryRow).join('')}</div>`; }).join('') + (es.length > act.n ? '<button class="go alt" data-a="more">Show more</button>' : '');
}

// ---------- setup and lock ----------
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
function setup() {
  if (step === 0 && !standalone() && !draft.here) return `<div class="start"><img class="logo" src="icon-192.png" alt=""><h1>Put Masari on your home screen</h1><p class="mut">Do this first. The home screen app keeps its own data, separate from the browser.</p><ol class="steps">${[['share', 'Open this page in Safari and tap <b>Share</b>'], ['addbox', 'Choose <b>Add to Home Screen</b>, then <b>Add</b>'], ['home', 'Open Masari from its new icon']].map(([i, t]) => `<li>${tile(i, COLORS[3])}<span>${t}</span></li>`).join('')}</ol><span class="f"></span><button class="lk" style="justify-content:center" data-a="here">Use it in this browser instead</button></div>`;
  if (step === 0) return `<div class="start"><img class="logo" src="icon-192.png" alt=""><h1>Welcome to Masari</h1><p class="mut">Your entries stay on this phone. Nothing is sent anywhere, so make a backup now and then from Settings.</p><label class="fl">Lebanese pounds for 1 US dollar<input class="in" id="s-lbp" inputmode="numeric" value="${(+(draft.lbp ?? S.rates.LBP)).toLocaleString('en-US')}"></label><label class="fl">Euros for 1 US dollar<input class="in" id="s-eur" inputmode="decimal" value="${draft.eur ?? S.rates.EUR}"></label><p class="sm mut">Set these to the rates you use. You can change them any time.</p><span class="f"></span><button class="go" data-a="next">Continue</button><button class="lk" style="justify-content:center" data-a="restore">Restore from a backup</button></div>`;
  return `<div class="start"><h1>What are you saving for?</h1><p class="mut">One per line, with the target in dollars. You can paste a list.</p><textarea class="in" id="s-pots" rows="8" aria-label="Savings pots" placeholder="Travel 3000&#10;Emergency fund 6000&#10;New car 8000">${esc(draft.pots || '')}</textarea><span class="f"></span><button class="go" data-a="next">Continue</button><button class="lk" style="justify-content:center" data-a="prev">Back</button></div>`;
}
const lockScreen = () => `<div class="lock"><img class="logo" src="icon-192.png" alt=""><h1 style="font-size:24px">${{ new: 'Choose a 4-digit PIN', again: 'Enter it once more', old: 'Enter your current PIN' }[pinStep] || 'Enter your PIN'}</h1><div class="dots" role="img" aria-label="${pinBuf.length} of 4 digits entered">${[0, 1, 2, 3].map(i => `<i class="${i < pinBuf.length ? 'on' : ''}"></i>`).join('')}</div><p id="pinmsg" role="alert" style="min-height:20px">${esc(draft.msg || '')}</p><div class="keys">${keys('pin', '')}</div>${locked && !pinStep ? '<button class="lk" data-a="forgot">Forgot your PIN?</button>' : pinStep && S.setup && get(PIN) ? '<button class="lk" data-a="pinCancel">Cancel</button>' : ''}</div>`;
async function hash(pin, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  return Array.from(new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 150000 }, k, 256)), b => b.toString(16).padStart(2, '0')).join('');
}
async function pinDone(pin) {
  const p = get(PIN);
  if (pinStep === 'new') { draft.pin = pin; pinStep = 'again'; draft.msg = ''; return; }
  if (pinStep === 'again') {
    if (pin !== draft.pin) { pinStep = 'new'; draft.msg = 'Those did not match. Try again.'; return; }
    const salt = uid(); localStorage.setItem(PIN, JSON.stringify({ salt, hash: await hash(pin, salt), bad: 0, until: 0 }));
    const first = !S.setup; S.setup = true; save(); pinStep = null; locked = false; draft = {}; view = first ? 'home' : 'settings'; navigator.storage?.persist?.(); toast(first ? 'All set' : 'PIN changed'); return;
  }
  if (Date.now() < p.until) { draft.msg = `Too many tries. Wait ${Math.ceil((p.until - Date.now()) / 1000)} seconds.`; return; }
  if (await hash(pin, p.salt) === p.hash) { p.bad = 0; localStorage.setItem(PIN, JSON.stringify(p)); draft.msg = ''; if (pinStep === 'old') pinStep = 'new'; else { locked = false; wake(); } }
  else { p.bad++; if (p.bad >= 5) p.until = Date.now() + Math.min(3600, 30 * 2 ** (p.bad - 5)) * 1000; localStorage.setItem(PIN, JSON.stringify(p)); draft.msg = p.bad >= 5 ? `Too many tries. Wait ${Math.ceil((p.until - Date.now()) / 1000)} seconds.` : 'That PIN is not right.'; }
}

// ---------- drawing ----------
function theme() {
  const t = S.theme === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : S.theme;
  document.documentElement.dataset.theme = t;
  $('meta[name=theme-color]').content = locked || pinStep ? '#0E3B2E' : t === 'dark' ? '#0A1511' : '#F2F6F0';
}
function draw(top) {
  const keep = $('#cats')?.scrollLeft, y = scrollY;
  $('#app').innerHTML = locked || pinStep ? lockScreen() : !S.setup ? setup() : F ? V.form() : V[view]();
  theme(); if (F) amount();
  if (keep && $('#cats')) $('#cats').scrollLeft = keep;
  scrollTo(0, top ? 0 : y);
}
function amount() {
  if (!$('#amt')) return;
  const n = parseFloat(F.amt) || 0, [w, f] = F.amt.split('.'), s = (L.SYM[F.cur] ?? F.cur + ' ') + (+w || 0).toLocaleString('en-US') + (f === undefined ? '' : '.' + f), o = F.cur === 'USD' ? (S.second === 'USD' ? S.main : S.second) : 'USD';
  $('#amt').textContent = s; $('#amt').style.fontSize = s.length > 15 ? '32px' : s.length > 9 ? '40px' : '';
  $('#other').textContent = o === F.cur ? '' : 'or ' + fmt(L.value({ amt: n, cur: F.cur, rates: F.rates || S.rates }, o, S.rates), o);
}
let tt;
const toastEl = $('#toast'); // moves into an open sheet, which would otherwise cover it
function toast(msg, fn) { undo = fn || null; const el = toastEl; ($('#sheet').open ? $('#sheet') : document.body).append(el); el.innerHTML = `<span>${esc(msg)}</span>${fn ? '<button data-a="undo">Undo</button>' : ''}`; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), fn ? 6000 : 3200); }
function sheet(html) { const d = $('#sheet'); d.innerHTML = `<div class="sh">${html}</div>`; if (!d.open) d.showModal(); d.scrollTop = 0; }
const shut = () => $('#sheet').open && $('#sheet').close();
const shHead = t => `<div class="r sb"><h2>${t}</h2><button class="ib" data-a="shut" aria-label="Close">${ic('x')}</button></div>`;
const num = id => parseFloat(($(id)?.value || '').replace(/[^\d.]/g, '')) || 0;
const styleOf = () => ({ icon: draft.icon, color: draft.color });
const picker = () => `<div class="fl b" style="font-size:14px">Icon</div><div class="pick" id="icons">${PICK.map(i => `<button data-a="icon" data-v="${i}" aria-pressed="${draft.icon === i}" aria-label="${i}">${ic(i)}</button>`).join('')}</div><div class="b" style="font-size:14px">Colour</div><div class="pick" id="colors">${COLORS.map((c, i) => `<button data-a="color" data-v="${c}" aria-pressed="${draft.color === c}" aria-label="Colour ${i + 1}"><span class="dot" style="--c:${c}"></span></button>`).join('')}</div>`;
const press = (box, v) => document.querySelectorAll(box + ' button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));

async function hand(name, type, data, title) { // the iPhone share sheet when there is one, otherwise a download
  const file = new File([data], name, { type });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title }); return true; } catch (e) { if (e.name === 'AbortError') return false; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); return true;
}
const guess = n => ({ icon: (Object.entries({ plane: /travel|trip|holiday|vacation/i, house: /house|home|apart|flat|rent/i, car: /car\b|vehicle/i, shield: /emergency|rainy|safety/i, brief: /business|work|shop/i, chart: /invest|stock|gold/i, tooth: /dent|teeth/i, heart: /health|medical|surgery|wedding/i, gift: /gift/i }).find(([, r]) => r.test(n)) || ['jar'])[0] });

// ---------- actions ----------
const start = (type, o = {}) => { F = { type, amt: '0', cur: S.last, cat: '', pot: '', to: '', date: L.today(), note: '', rep: '', ...o }; shut(); draw(true); };
const A = {
  go(v) { view = v; if (v === 'activity') Object.assign(act, { cat: '', from: '', to: '', q: '', f: 'all', n: 60 }); draw(true); },
  all() { A.go('activity'); }, add(v) { start(v); }, close() { F = null; draw(true); }, shut, undo() { const f = undo; toastEl.classList.remove('on'); undo = null; if (f) { f(); save(); draw(); } },
  filter(v) { act.f = v; act.n = 60; draw(); }, more() { act.n += 100; $('#list').innerHTML = list(); },
  filterMonth(v) { const m = L.period('month', L.today()); A.go('activity'); Object.assign(act, { f: v, from: m.from, to: m.to }); draw(true); },
  catRows(v) { const x = L.period(ana.p, ana.d); A.go('activity'); Object.assign(act, { f: 'out', cat: v, from: x.from, to: x.to }); draw(true); },
  per(v) { ana.p = v; draw(); }, step(v) { ana.d = L.shift(ana.p, ana.d, +v); const x = L.period(ana.p, ana.d), n = L.today(); if (n >= x.from && n <= x.to) ana.d = n; draw(); }, zoom(v) { const [p, d] = v.split(','); ana.p = p; const x = L.period(p, d), n = L.today(); ana.d = n >= x.from && n <= x.to ? n : d; draw(); },
  // entry form
  type(v) { F.type = v; F.cat = F.pot = ''; if (v === 'save' && pots().length === 1) F.pot = pots()[0].id; draw(); },
  cur(v) { F.cur = v; if (!L.decimals(v)) F.amt = F.amt.split('.')[0]; draw(); },
  pick(v) { F[F.type === 'move' ? 'to' : F.type === 'save' ? 'pot' : 'cat'] = v; draw(); },
  key(k) {
    let a = F.amt;
    if (k === 'del') a = a.slice(0, -1) || '0';
    else if (k === '.') { if (!a.includes('.')) a += '.'; }
    else if ((a.split('.')[1] || '').length < 2 && a.replace('.', '').length + k.length <= 12) a = a === '0' ? (/^0+$/.test(k) ? '0' : k) : a + k;
    F.amt = a; amount();
  },
  edit(v) { const e = S.entries.find(x => x.id === v); if (e) start(e.type, { ...e, amt: String(e.amt), rep: '', note: e.note || '' }); },
  del() {
    const i = S.entries.findIndex(e => e.id === F.id), e = S.entries[i]; S.entries.splice(i, 1); F = null;
    if (save()) toast('Entry deleted', () => S.entries.push(e)); draw(true);
  },
  saveEntry() {
    const amt = Math.round(parseFloat(F.amt) * 100) / 100, t = F.type;
    if (!amt) return toast('Enter an amount first');
    if ((t === 'out' || t === 'in') && !F.cat) return toast('Pick a category');
    if (t === 'save' && !F.pot) return toast('Pick a savings pot');
    if (t === 'move' && !F.to) return toast('Pick where to move it');
    const old = S.entries.find(e => e.id === F.id), rates = old ? { ...S.rates, ...old.rates } : { ...S.rates };
    const e = { id: F.id || uid(), type: t, amt, cur: F.cur, cat: F.cat, pot: F.pot, to: F.to, note: F.note.trim(), date: F.date, at: old?.at ?? Date.now(), rates, rec: F.rec || '' };
    if (t === 'take' || t === 'move') { const have = L.potBalances(S.entries.filter(x => x.id !== e.id))[e.pot] || 0; if (usd(e) > have + 0.005) return toast(`${P(e.pot).name} only has ${fmt(conv(have, F.cur), F.cur)}`); }
    let made = 0;
    if (F.rep) { const r = { id: uid(), type: t, amt, cur: e.cur, cat: e.cat, pot: e.pot, note: e.note, every: F.rep, day: +e.date.slice(8), next: L.nextDate(e.date, F.rep, +e.date.slice(8)) }; e.rec = r.id; S.recs.push(r); }
    if (old) S.entries[S.entries.indexOf(old)] = e; else S.entries.push(e);
    if (F.rep) made = L.runRepeats(S, L.today(), uid);
    S.last = F.cur; F = null; if (!save()) return draw(true);
    const x = t === 'out' && e.date.slice(0, 7) === L.today().slice(0, 7) && limitsNow().find(x => x.c.id === e.cat);
    toast(x && x.pc >= 80 ? limitText(x) : made ? `Saved, with ${made} more since ${L.short(e.date)}` : old ? 'Changes saved' : 'Saved'); draw(true);
  },
  // pots
  pot(v) {
    const p = P(v), b = L.potBalances(S.entries)[v] || 0, es = S.entries.filter(e => e.pot === v || e.to === v).filter(e => !['in', 'out'].includes(e.type)).sort(newest), left = p.target - b, now = L.today();
    const months = p.by && p.by > now ? Math.max(1, Math.ceil(L.daysBetween(now, p.by) / 30.44)) : 0, m = u => fmt(conv(u, S.main), S.main);
    sheet(`${shHead(esc(p.name))}<div class="r">${tile(p.icon, p.color)}<div class="f"><div class="num" style="font-size:32px">${m(b)}</div><span class="mut">${p.target ? `of ${m(p.target)}${left > 0 ? `, ${m(left)} to go` : ', target reached'}` : 'No target set'}</span></div></div>${p.target ? `<div class="track" style="--c:${p.color}"><i style="width:${Math.max(0, Math.min(100, b / p.target * 100))}%"></i></div>` : ''}
    ${p.target && left > 0 ? `<div class="note">${months ? `Save ${m(Math.ceil(left / months))} a month to get there by ${L.short(p.by)} ${p.by.slice(0, 4)}.` : p.by ? `The date you set, ${L.short(p.by)} ${p.by.slice(0, 4)}, has passed.` : 'Add a date to this pot to see how much to save each month.'}</div>` : ''}
    <button class="go" data-a="potAdd" data-v="${v}">Add money</button><div class="r"><button class="go alt" data-a="potTake" data-v="${v}">Take out</button><button class="go alt" data-a="potMove" data-v="${v}">Move</button><button class="go alt" data-a="potEdit" data-v="${v}">Edit</button></div>${es.length ? `<div class="card">${es.slice(0, 30).map(entryRow).join('')}</div>` : ''}`);
  },
  potAdd(v) { start('save', { pot: v }); }, potTake(v) { start('take', { pot: v }); }, potMove(v) { if (pots().length < 2) return toast('Add a second pot first'); start('move', { pot: v }); },
  potEdit(v) {
    const p = S.pots.find(x => x.id === v); draft = { id: v, icon: p?.icon || 'jar', color: p?.color || COLORS[S.pots.length % 10] };
    sheet(`${shHead(p ? 'Edit pot' : 'New savings pot')}<label class="fl">Name<input class="in" id="p-name" maxlength="30" value="${esc(p?.name || '')}" autocomplete="off"></label><label class="fl">Target in US dollars<input class="in" id="p-target" inputmode="decimal" value="${p?.target || ''}" placeholder="Optional"></label><label class="fl">Reach it by<input class="in" id="p-by" type="date" value="${p?.by || ''}"></label>${p ? '' : '<label class="fl">Already saved, in US dollars<input class="in" id="p-open" inputmode="decimal" placeholder="Optional"></label><span class="sm mut">This does not count as saved this month.</span>'}${picker()}<button class="go" data-a="potSave">Save</button>${p ? `<button class="go red" data-a="potDel" data-v="${v}">Delete pot</button>` : ''}`);
  },
  potSave() {
    const name = $('#p-name').value.trim(); if (!name) return $('#p-name').focus();
    const d = { name, target: num('#p-target'), by: $('#p-by').value, ...styleOf() }; let p = S.pots.find(x => x.id === draft.id);
    if (p) Object.assign(p, d); else { p = { id: uid(), off: false, ...d }; if (p.icon === 'jar') p.icon = guess(name).icon; S.pots.push(p); const o = num('#p-open'); if (o) S.entries.push({ id: uid(), type: 'open', amt: o, cur: 'USD', cat: '', pot: p.id, to: '', note: '', date: L.today(), at: Date.now(), rates: { ...S.rates }, rec: '' }); }
    save(); shut(); toast('Pot saved'); draw();
  },
  potDel(v) {
    const b = L.potBalances(S.entries)[v] || 0; if (Math.abs(b) >= 0.01) return toast(`Move or take out its ${fmt(b, 'USD')} first`);
    const p = P(v), recs = S.recs; p.off = true; S.recs = S.recs.filter(r => r.pot !== v); save(); shut(); toast('Pot deleted', () => { p.off = false; S.recs = recs; }); draw();
  },
  icon(v) { draft.icon = v; press('#icons', v); }, color(v) { draft.color = v; press('#colors', v); },
  // categories
  catEdit(v) {
    const c = S.cats.find(x => x.id === v), kind = c?.kind || v.slice(4); draft = { id: v, kind, icon: c?.icon || 'dots', color: c?.color || COLORS[S.cats.length % 10] };
    sheet(`${shHead(c ? 'Edit category' : 'New category')}<label class="fl">Name<input class="in" id="c-name" maxlength="30" value="${esc(c?.name || '')}" autocomplete="off"></label>${kind === 'out' ? `<label class="fl">Monthly limit in US dollars<input class="in" id="c-limit" inputmode="decimal" value="${c?.limit || ''}" placeholder="No limit"></label><span class="sm mut">You get a warning at 80% and again when you go over.</span>` : ''}${picker()}<button class="go" data-a="catSave">Save</button>${c ? `<button class="go red" data-a="catDel" data-v="${v}">Delete category</button>` : ''}`);
  },
  catSave() {
    const name = $('#c-name').value.trim(); if (!name) return $('#c-name').focus();
    const d = { name, limit: num('#c-limit'), ...styleOf() }, c = S.cats.find(x => x.id === draft.id); if (c) Object.assign(c, d); else S.cats.push({ id: uid(), kind: draft.kind, off: false, ...d });
    save(); shut(); toast('Category saved'); draw();
  },
  catDel(v) { const c = C(v); if (live(c.kind).length < 2) return toast('Keep at least one category'); if (S.recs.some(r => r.cat === v)) return toast('A repeating entry uses this. Delete that first'); c.off = true; save(); shut(); toast('Deleted. Past entries keep it', () => { c.off = false; }); draw(); },
  // repeats
  recEdit(v) {
    const r = S.recs.find(x => x.id === v), k = r.type === 'save' ? P(r.pot) : C(r.cat); draft = { id: v };
    sheet(`${shHead(esc(r.note || k.name))}<label class="fl">Amount in ${tag(r.cur)}<input class="in" id="r-amt" inputmode="decimal" value="${r.amt.toLocaleString('en-US')}"></label><label class="fl">Repeats<select class="in" id="r-every">${[['week', 'Every week'], ['month', 'Every month'], ['year', 'Every year']].map(([x, l]) => `<option value="${x}" ${x === r.every ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label class="fl">Next date<input class="in" type="date" id="r-next" value="${r.next}" min="${L.addDays(L.today(), 1)}"></label><p class="sm mut">Changes apply from the next one. Past entries stay as they are.</p><button class="go" data-a="recSave">Save</button><button class="go red" data-a="recDel" data-v="${v}">Stop repeating</button>`);
  },
  recSave() { const r = S.recs.find(x => x.id === draft.id), a = num('#r-amt'), n = $('#r-next').value; if (!a) return toast('Enter an amount'); if (!L.validDate(n) || n <= L.today()) return toast('Pick a date after today'); if (n !== r.next) r.day = +n.slice(8); Object.assign(r, { amt: a, every: $('#r-every').value, next: n }); save(); shut(); toast('Changes saved'); draw(); },
  recDel(v) { const old = S.recs; S.recs = S.recs.filter(r => r.id !== v); save(); shut(); toast('It will not repeat any more', () => { S.recs = old; }); draw(); },
  // settings
  theme(v) { S.theme = v; save(); draw(); }, main(v) { if (S.second === v) S.second = S.main; S.main = v; save(); draw(); }, second(v) { S.second = v; save(); draw(); },
  rate(v) { draft = { cur: v }; sheet(`${shHead(v ? esc(curName[v] || v) : 'Add a currency')}${v ? '' : '<label class="fl">Three-letter code<input class="in" id="x-code" maxlength="3" placeholder="GBP" autocapitalize="characters" autocomplete="off"></label>'}<label class="fl">How many for 1 US dollar?<input class="in" id="x-rate" inputmode="decimal" value="${v ? (v === 'LBP' ? S.rates[v].toLocaleString('en-US') : S.rates[v]) : ''}"></label><p class="sm mut">Entries you already saved keep their old rate.</p><button class="go" data-a="rateSave">Save</button>${v && v !== 'LBP' ? `<button class="go red" data-a="rateDel" data-v="${v}">Remove currency</button>` : ''}`); },
  rateSave() { const c = draft.cur || $('#x-code').value.trim().toUpperCase(), r = num('#x-rate'); if (!/^[A-Z]{3}$/.test(c) || c === 'USD') return toast('Use a three-letter code, such as GBP'); if (!r) return toast('Enter a rate'); S.rates[c] = r; save(); shut(); toast('Rate saved'); draw(); },
  rateDel(v) { if (S.recs.some(r => r.cur === v)) return toast('A repeating entry uses this currency'); delete S.rates[v]; if (S.main === v) S.main = 'USD'; if (S.second === v) S.second = S.main === 'LBP' ? 'USD' : 'LBP'; if (S.last === v) S.last = 'USD'; save(); shut(); draw(); },
  async backup() { const was = S.backup; S.backup = Date.now(); if (await hand(`masari-backup-${L.today()}.json`, 'application/json', JSON.stringify({ app: 'masari', ...S }), 'Masari backup')) { save(); toast('Backup made'); } else S.backup = was; draw(); },
  async excel() { if (!S.entries.length) return toast('Add an entry first'); await hand(`masari-${L.today()}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', L.workbook(S), 'Masari'); },
  restore() { $('#restore').click(); },
  restoreYes() { const bak = S; S = draft.data; if (!save()) { S = bak; return; } L.runRepeats(S, L.today(), uid); save(); draft = {}; shut(); view = 'home'; if (!get(PIN)) pinStep = 'new'; else toast('Backup restored'); draw(true); },
  remind() { sheet(`${shHead('Daily reminder')}<p>This adds a daily alert to your iPhone calendar, so it reaches you even when Masari is closed.</p><label class="fl">Remind me at<input class="in" type="time" id="m-time" value="21:00"></label><button class="go" data-a="remindGo">Add to calendar</button><p class="sm mut">Choose Calendar in the next step. To stop it, delete the event there.</p>`); },
  async remindGo() { const t = $('#m-time').value || '21:00'; await hand('masari-reminder.ics', 'text/calendar', L.reminder(t, L.today()), 'Masari reminder'); shut(); },
  wipeAsk() { sheet(`${shHead('Erase everything?')}<p>This deletes every entry, pot and setting from this phone. Only a backup can bring them back.</p><button class="go" data-a="backup">Back up first</button><button class="go red" data-a="wipe">Erase everything</button>`); },
  wipe() { localStorage.removeItem(KEY); localStorage.removeItem(PIN); S = fresh(); F = null; view = 'home'; step = 0; draft = {}; pinStep = null; pinBuf = ''; locked = false; shut(); draw(true); },
  // setup and PIN
  here() { draft.here = true; draw(true); },
  next() {
    if (step === 0) { draft.lbp = num('#s-lbp'); draft.eur = num('#s-eur'); if (!draft.lbp || !draft.eur) return toast('Enter both rates'); S.rates.LBP = draft.lbp; S.rates.EUR = draft.eur; step = 1; return draw(true); }
    draft.pots = $('#s-pots').value; S.pots = L.parsePots(draft.pots).map((p, i) => ({ id: uid(), ...p, icon: guess(p.name).icon, color: COLORS[i % 10], by: '', off: false })); pinStep = 'new'; draw(true);
  },
  prev() { draft.pots = $('#s-pots').value; step = 0; draw(true); },
  async pin(k) { if (draft.busy) return; if (k === 'del') pinBuf = pinBuf.slice(0, -1); else if (pinBuf.length < 4) pinBuf += k; draw(); if (pinBuf.length === 4) { draft.busy = true; await pinDone(pinBuf); draft.busy = false; pinBuf = ''; draw(); } },
  pinChange() { pinStep = 'old'; pinBuf = ''; draft = {}; draw(true); }, pinCancel() { pinStep = null; pinBuf = ''; draft = {}; draw(true); },
  forgot() { sheet(`${shHead('Forgot your PIN?')}<p>There is no way to recover a PIN. You can erase the app on this phone and restore your last backup.</p><button class="go red" data-a="wipe">Erase and start again</button>`); },
};
addEventListener('click', e => {
  if (e.target === $('#sheet')) return shut();
  const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v);
});
addEventListener('input', e => {
  const { id, value } = e.target;
  if (id === 'q') { act.q = value; act.n = 60; $('#list').innerHTML = list(); } else if (id === 'note') F.note = value;
});
addEventListener('change', e => {
  const { id, value } = e.target;
  if (id === 'date' && F) { if (L.validDate(value)) F.date = value > L.today() ? L.today() : value; draw(); }
  else if (id === 'rep') { F.rep = value; draw(); }
  else if (id === 'jump' && L.validDate(value)) { ana.d = value > L.today() ? L.today() : value; draw(); }
  else if (id === 'restore' && e.target.files[0]) {
    const f = e.target.files[0];
    f.text().then(t => { let d = null; try { d = L.clean(JSON.parse(t)); } catch {} e.target.value = ''; if (!d) return toast('That is not a Masari backup'); draft = { data: d }; sheet(`${shHead('Restore this backup?')}<p>It holds ${plural(d.entries.length, 'entry').replace('entrys', 'entries')} and ${plural(d.pots.filter(p => !p.off).length, 'savings pot')}.${S.entries.length ? ` It replaces the ${S.entries.length} on this phone.` : ''}</p><button class="go" data-a="restoreYes">Restore</button>`); });
  }
});
addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'note') e.target.blur(); });
document.addEventListener('gesturestart', e => e.preventDefault()); // no accidental pinch zoom on the keypad

function wake() { if (S.setup && !locked) { const n = L.runRepeats(S, L.today(), uid); if (n) { save(); toast(n === 1 ? '1 repeating entry added' : `${n} repeating entries added`); } } }
let day = L.today();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); if (get(PIN) && S.setup) $('#cover').classList.add('on'); return; }
  $('#cover').classList.remove('on');
  let redraw = false;
  if (get(PIN) && S.setup && !locked && Date.now() - hiddenAt > 60000) { locked = true; pinStep = null; pinBuf = ''; draft = {}; shut(); redraw = true; }
  if (day !== L.today()) { if (ana.d === day) ana.d = L.today(); day = L.today(); wake(); redraw = true; }
  if (redraw) draw();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
wake(); draw(true);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
