// One infected person's way through the network, with the rates of the original Unity project
// (MarkovChainSim: Rates_Covid and Params_Covid). One random draw a day decides: stay, or move on.
{
  const RATE = { incubated: 1 / 6, infectionEnds: 1 / 6, wardEnds: 1 / 10, immunityFades: 1 / 240 };
  const SHARE = { hospital: 0.001, critical: 0.1, noSymptoms: 0.8382, dies: 1 / 3 };
  const chance = (p) => Math.random() < p;
  const days = (p) => { let n = 1; while (!chance(p)) n++; return n; };

  function passenger() {
    const stops = [['e', 'Incubating', days(RATE.incubated)]];
    let kind = 'a';
    if (chance(SHARE.hospital)) kind = chance(SHARE.critical) ? 'c' : 'h';
    else if (!chance(SHARE.noSymptoms)) kind = 's';
    const name = { a: 'Infectious, without symptoms', s: 'Infectious, with symptoms', h: 'In the hospital', c: 'In critical care' }[kind];
    stops.push([kind, name, days(kind === 'h' || kind === 'c' ? RATE.wardEnds : RATE.infectionEnds)]);
    const dead = kind === 'c' && chance(SHARE.dies);
    if (!dead) stops.push(['r', 'Immune', days(RATE.immunityFades)]);
    return { stops, kind, dead };
  }

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text = '') => Object.assign(document.createElement(tag), { className: cls, textContent: text });
  const count = { all: 0, a: 0, s: 0, h: 0, c: 0, dead: 0 };
  const add = (p) => { count.all++; count[p.kind]++; if (p.dead) count.dead++; return p; };
  const num = (n) => n.toLocaleString('en-US');

  function tally() {
    $('tally').textContent = `${num(count.all)} ${count.all === 1 ? 'passenger' : 'passengers'} so far: ${num(count.a)} without symptoms, ${num(count.s)} with symptoms, ${num(count.h + count.c)} in the hospital. ${num(count.dead)} reached Dead End.`;
  }
  function show({ stops, dead }) {
    $('line').replaceChildren(...stops.map(([cls, , n]) => {
      const bar = el('i', cls);
      bar.style.flexGrow = Math.sqrt(n); // the root keeps short stays visible beside long ones
      return bar;
    }));
    $('trip').replaceChildren(...stops.map(([cls, name, n]) => {
      const li = el('li', cls);
      li.append(el('span', '', name), el('b', '', `${num(n)} ${n === 1 ? 'day' : 'days'}`));
      return li;
    }), el('li', 'last', dead ? 'Dead End' : 'Back at Susceptible Square'));
    tally();
  }
  $('one').onclick = () => show(add(passenger()));
  $('many').onclick = () => { for (let i = 0; i < 1000; i++) add(passenger()); tally(); };
  show(add(passenger()));
}
