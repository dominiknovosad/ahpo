import { MY_ID } from '@/data/mock';

import { demoReducer, initialDemoState, type DemoAction, type IncidentDraft } from '../demo-reducer';
import { parsePreferences } from '../preferences';

const T0 = 1_000_000;
const draft: IncidentDraft = { title: 'Nehoda', place: 'Košice', peopleCount: '7', level: 2 };
const run = (...actions: DemoAction[]) => actions.reduce(demoReducer, initialDemoState(T0));
const declare = (level: 1 | 2 | 3 = 2): DemoAction => ({
  type: 'declare',
  draft: { ...draft, level },
  now: T0,
});

it('osloví iba ľudí v službe, pri kritickej všetkých', () => {
  expect(run(declare(2)).incident?.calledIds).toHaveLength(23);
  expect(run(declare(3)).incident?.calledIds).toHaveLength(25);
  expect(run({ type: 'toggleDuty' }, declare(2)).incident?.calledIds).not.toContain(MY_ID);
});

it('zmena služby po odoslaní nezruší výzvu', () => {
  expect(run(declare(), { type: 'toggleDuty' }).incident?.calledIds).toContain(MY_ID);
});

it('prázdnu ani druhú súbežnú udalosť nevyhlási', () => {
  expect(run({ type: 'declare', draft: { ...draft, place: ' ' }, now: T0 }).incident).toBeNull();
  const first = run(declare());
  expect(demoReducer(first, { ...declare(3), now: T0 + 5 } as DemoAction).incident).toBe(first.incident);
});

it('odpovede kolegov prídu postupne a moja sa zapíše', () => {
  const s = run(
    declare(),
    { type: 'tick', now: T0 + 4000 },
    { type: 'answer', answer: 'accepted', now: T0 + 5000 },
  );
  expect(s.incident?.answers).toEqual({ m1: 'accepted', [MY_ID]: 'accepted' });
});

it('ukončenú udalosť presunie do histórie', () => {
  const s = run(declare(), { type: 'end', now: T0 + 9000 });
  expect(s.incident).toBeNull();
  expect(s.history[0].closedAt).toBe(T0 + 9000);
});

it('poškodené nastavenia nahradí predvolenými', () => {
  const sk = { language: 'sk', theme: 'dark', navigationApp: 'Google Maps' };
  for (const raw of [null, '{', 'null', '{"language":"xx","theme":"toString"}'])
    expect(parsePreferences(raw)).toEqual(sk);
  expect(parsePreferences('{"language":"hu"}').language).toBe('hu');
});
