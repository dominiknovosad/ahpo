import { summarizeCrews } from '../crews';
import type { Member, Vehicle } from '../types';

const people = (drivers: number, paramedics: number): Member[] =>
  Array.from({ length: drivers + paramedics }, (_, i) => ({
    id: String(i),
    name: '',
    phone: '',
    isDriver: i < drivers,
    onDuty: true,
  }));
const cars = (ready: number, broken = 0): Vehicle[] =>
  Array.from({ length: ready + broken }, (_, i) => ({ id: String(i), plate: '', ready: i < ready }));

it.each([
  // vodiči, záchranári, pripravené sanitky, posádky, upozornenie
  [2, 2, 2, 2, 'allCovered'],
  [9, 9, 2, 2, 'allCovered'],
  [0, 5, 2, 0, 'noDriver'],
  [5, 0, 2, 0, 'noParamedic'],
  [0, 0, 2, 0, 'noDriver'],
  [1, 5, 2, 1, 'needDriver'],
  [5, 1, 2, 1, 'needParamedic'],
  [1, 1, 2, 1, 'needDriver'],
  [5, 5, 0, 0, 'noVehicle'],
] as const)('%i vodičov, %i záchranárov, %i sanitiek → %i posádok (%s)', (d, p, v, crews, issue) => {
  expect(summarizeCrews(people(d, p), cars(v))).toMatchObject({ crews, issue });
});

it('neschopné sanitky nepočíta', () => {
  expect(summarizeCrews(people(3, 3), cars(1, 2))).toMatchObject({ crews: 1, readyVehicles: 1 });
});
