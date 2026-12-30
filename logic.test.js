import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';
const R = { LBP: 89500, EUR: 0.9 }, eq = assert.equal;
let k = 0; const uid = () => 'x' + ++k, e = (type, amt, date, o = {}) => ({ id: uid(), type, amt, cur: 'USD', date, at: k, rates: { ...R }, ...o });

test('formatting', () => {
  eq(L.fmt(1170, 'USD'), '$1,170'); eq(L.fmt(24.5, 'USD'), '$24.50'); eq(L.fmt(-42, 'USD'), '-$42'); eq(L.fmt(2192750.4, 'LBP'), 'L.L. 2,192,750'); eq(L.fmt(-0.001, 'USD'), '$0'); eq(L.fmt(0.1 + 0.2, 'USD'), '$0.30');
  eq(L.compact(104715000, 'LBP'), '105M'); eq(L.compact(1480, 'USD'), '$1,480'); eq(L.compact(12500, 'USD'), '$12.5k');
});
test('old entries keep their rate', () => {
  const a = e('out', 895000, '2026-01-01', { cur: 'LBP' }); eq(L.usd(a), 10); eq(L.value(a, 'LBP', { LBP: 1 }), 895000);
  eq(L.value(e('out', 10, '2026-01-01'), 'LBP', { LBP: 50000 }), 895000);
});
test('month totals, savings and left to spend', () => {
  const es = [e('in', 3000, '2026-12-01'), e('out', 500, '2026-12-31', { cat: 'a' }), e('out', 9, '2027-01-01', { cat: 'a' }), e('save', 600, '2026-12-05', { pot: 'p' }), e('take', 100, '2026-12-06', { pot: 'p' }), e('move', 50, '2026-12-06', { pot: 'p', to: 'q' }), e('open', 1000, '2026-12-01', { pot: 'q' })];
  const t = L.totals(es, '2026-12-01', '2026-12-31', 'USD', R); eq(t.left, 2000); eq(t.save, 500);
  assert.deepEqual(L.potBalances(es), { p: 450, q: 1050 });
});
test('periods start on Monday and calendar months', () => {
  const w = L.period('week', '2027-01-03'); eq(w.from, '2026-12-28'); eq(w.to, '2027-01-03'); eq(L.period('week', '2026-12-28').from, '2026-12-28');
  eq(L.period('month', '2028-02-10').to, '2028-02-29'); eq(L.period('month', '2026-02-10').bars.length, 4); eq(L.period('month', '2028-02-10').bars.at(-1).l, '29');
  const q = L.period('quarter', '2026-12-30'); eq(q.from, '2026-10-01'); eq(q.to, '2026-12-31'); eq(L.period('half', '2026-06-30').to, '2026-06-30'); eq(L.period('year', '2026-06-30').to, '2026-12-31');
  eq(L.shift('half', '2026-01-05', -1), '2025-07-01'); eq(L.shift('month', '2026-01-31', 1), '2026-02-01');
  for (const [p] of L.PERIODS.slice(1)) { const x = L.period(p, '2026-05-17'); eq(x.bars[0].from, x.from); eq(x.bars.at(-1).to, x.to); x.bars.slice(1).forEach((b, i) => eq(L.addDays(x.bars[i].to, 1), b.from)); }
});
test('repeats catch up and clamp short months', () => {
  const S = { rates: R, entries: [], recs: [{ id: 'r', type: 'out', amt: 5, cur: 'USD', cat: 'a', every: 'month', day: 31, next: '2026-01-31' }] };
  eq(L.runRepeats(S, '2026-04-15', uid), 3); assert.deepEqual(S.entries.map(x => x.date), ['2026-01-31', '2026-02-28', '2026-03-31']); eq(S.recs[0].next, '2026-04-30'); eq(L.runRepeats(S, '2026-04-15', uid), 0);
});
test('insights compare like with like', () => {
  const es = [e('out', 100, '2026-11-02', { cat: 'a' }), e('out', 900, '2026-11-28', { cat: 'a' }), e('out', 50, '2026-12-02', { cat: 'a' })];
  eq(L.insights(es, 'month', '2026-12-10', '2026-12-10', 'USD', R, x => x)[0], '50% less than the same days of November.');
  eq(L.insights(es, 'month', '2026-12-10', '2027-01-10', 'USD', R, x => x)[0], '95% less than November.');
});
test('untracked days are left out', () => {
  const es = [e('out', 100, '2026-12-21', { cat: 'a' }), e('out', 100, '2026-12-30', { cat: 'a' })];
  assert.deepEqual(L.insights(es, 'year', '2026-12-30', '2026-12-30', 'USD', R, x => x), ['That is $20 a day on average.']);
  const late = [e('out', 5, '2026-11-20', { cat: 'a' }), ...es]; assert.ok(!L.insights(late, 'month', '2026-12-30', '2026-12-30', 'USD', R, x => x)[0].includes('than'));
});
test('pots from text', () => assert.deepEqual(L.parsePots('Travel 5000\nNew car: $8,000\nHouse 20k\nRainy day\n'), [{ name: 'Travel', target: 5000 }, { name: 'New car', target: 8000 }, { name: 'House', target: 20000 }, { name: 'Rainy day', target: 0 }]));
test('backup is cleaned', () => {
  eq(L.clean({}), null); eq(L.clean({ app: 'other', entries: [] }), null);
  const c = L.clean({ app: 'masari', rates: { LBP: 9, bad: 1 }, cats: [{ id: 'a"><b', name: '<i>', color: 'red' }], entries: [e('out', 5, '2026-01-01', { cat: 'a' }), e('out', 'x', '2026-01-01'), e('out', 5, '2026-02-31')] });
  eq(c.entries.length, 1); eq(c.cats[0].id, 'ab'); eq(c.cats[0].color, '#75827B'); eq(c.rates.bad, undefined);
});
