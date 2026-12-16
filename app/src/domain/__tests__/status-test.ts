import {
  allowedAnswers,
  applyAnswer,
  countStatuses,
  isCalled,
  isRingingNow,
  memberStatus,
  type CallPolicy,
} from '../status';
import type { Incident, Member } from '../types';

const policy: CallPolicy = { ringSeconds: 30, pauseSeconds: 10, attempts: 2 };
const T0 = 1_000_000;
const at = (s: number) => T0 + s * 1000;

const incident = (over: Partial<Incident> = {}): Incident => ({
  id: 'i1',
  title: 'Test',
  place: 'Test',
  peopleCount: '1',
  level: 2,
  message: '',
  senderPhone: '',
  createdAt: T0,
  calledIds: ['a', 'b'],
  answers: {},
  ...over,
});
const status = (i: Incident, s: number, id = 'a') => memberStatus(i, id, at(s), policy);

describe('koho výzva osloví', () => {
  it('mimo služby iba pri kritickej úrovni', () => {
    expect([1, 2, 3].map((l) => isCalled(l as 1 | 2 | 3, false))).toEqual([false, false, true]);
    expect([1, 2, 3].map((l) => isCalled(l as 1 | 2 | 3, true))).toEqual([true, true, true]);
  });
});

describe('memberStatus', () => {
  it('zvoní → volá sa znova → nereaguje', () => {
    const i = incident();
    expect(status(i, 0)).toBe('ringing');
    expect(status(i, 39)).toBe('ringing');
    expect(status(i, 40)).toBe('retrying');
    expect(status(i, 79)).toBe('retrying');
    expect(status(i, 80)).toBe('noResponse');
  });
  it('neoslovený je mimo služby', () => expect(status(incident(), 0, 'x')).toBe('offDuty'));
  it('odpoveď má prednosť pred časom', () =>
    expect(status(incident({ answers: { a: 'declined' } }), 500)).toBe('declined'));
  it('zopakované volanie osloví iba tých bez odpovede', () => {
    const i = incident({ recalledAt: at(100), answers: { b: 'accepted' } });
    expect(status(i, 101)).toBe('retrying');
    expect(status(i, 101, 'b')).toBe('accepted');
    expect(status(i, 180)).toBe('noResponse');
  });
  it('po ukončení udalosti sa stav už nemení', () =>
    expect(status(incident({ closedAt: at(5) }), 9999)).toBe('ringing'));
  it('posunuté hodiny nezmenia výzvu na nereaguje', () => expect(status(incident(), -60)).toBe('ringing'));
});

describe('isRingingNow', () => {
  const rings = (i: Incident, s: number) => isRingingNow(i, 'a', at(s), policy);
  it('zvoní v pokuse, mlčí v pauze a po poslednom pokuse', () => {
    expect([0, 29, 30, 39, 40, 69, 70, 80].map((s) => rings(incident(), s))).toEqual([
      true,
      true,
      false,
      false,
      true,
      true,
      false,
      false,
    ]);
  });
  it('úroveň 1 nezvoní', () => expect(rings(incident({ level: 1 }), 1)).toBe(false));
  it('po odpovedi ani po ukončení nezvoní', () => {
    expect(rings(incident({ answers: { a: 'accepted' } }), 1)).toBe(false);
    expect(rings(incident({ closedAt: at(1) }), 1)).toBe(false);
  });
});

describe('odpovede', () => {
  const answer = (i: Incident, a: 'accepted' | 'declined' | 'withdrawn', s = 1, id = 'a') =>
    applyAnswer(i, id, a, at(s), policy);
  it('neskorá odpoveď je povolená', () =>
    expect(answer(incident(), 'accepted', 999).answers.a).toBe('accepted'));
  it('odhlásiť sa dá iba po prijatí a potom znova prijať', () => {
    expect(answer(incident(), 'withdrawn').answers.a).toBeUndefined();
    const out = answer(answer(incident(), 'accepted'), 'withdrawn');
    expect(out.answers.a).toBe('withdrawn');
    expect(answer(out, 'accepted').answers.a).toBe('accepted');
  });
  it('prijaté sa nedá omylom zmeniť na odmietnuté', () =>
    expect(answer(answer(incident(), 'accepted'), 'declined').answers.a).toBe('accepted'));
  it('neoslovený a ukončená udalosť odpoveď neprijmú', () => {
    expect(allowedAnswers('offDuty')).toEqual([]);
    expect(answer(incident(), 'accepted', 1, 'x').answers.x).toBeUndefined();
    expect(answer(incident({ closedAt: at(1) }), 'accepted').answers.a).toBeUndefined();
  });
});

it('countStatuses spočíta každého práve raz', () => {
  const m = (id: string): Member => ({ id, name: id, phone: '', isDriver: false, onDuty: true });
  const c = countStatuses(incident({ answers: { a: 'accepted' } }), ['a', 'b', 'x'].map(m), at(1), policy);
  expect(c).toMatchObject({ accepted: 1, ringing: 1, offDuty: 1 });
  expect(Object.values(c).reduce((x, y) => x + y)).toBe(3);
});
