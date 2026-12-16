/** Vymyslené údaje pre etapu 1. V etape 2 ich nahradí server. */
import type { CallPolicy } from '@/domain/status';
import type { Answer, Member, Vehicle } from '@/domain/types';

export const MY_ID = 'm0';

/** Skrátené časy IBA pre ukážku. Skutočné hodnoty určia autori. */
export const DEMO_POLICY: CallPolicy = { ringSeconds: 30, pauseSeconds: 5, attempts: 2 };

// meno, vodič, odpoveď (null = nereaguje), po koľkých sekundách, mimo služby
type Seed = [string, boolean, Answer | null, number, boolean?];
const seeds: Seed[] = [
  ['Miroslav K.', false, null, 0],
  ['Ján E.', false, 'accepted', 3],
  ['Pavol K.', false, 'accepted', 5],
  ['Edita P.', false, 'accepted', 6],
  ['Peter M.', true, 'accepted', 8],
  ['Anna T.', true, 'accepted', 9],
  ['Milan B.', true, 'accepted', 11],
  ['Viktória W.', true, 'accepted', 13],
  ['Ivan C.', true, 'accepted', 14],
  ['Marek K.', false, 'accepted', 16],
  ['František D.', false, 'accepted', 18],
  ['Jana M.', false, 'accepted', 21],
  ['Maroš V.', true, 'accepted', 22],
  ['Martin K.', false, 'accepted', 26],
  ['Lukáš P.', false, 'declined', 7],
  ['Peter D.', true, 'declined', 10],
  ['Dominik M.', false, 'declined', 15],
  ['Norbert K.', true, 'declined', 23],
  ['Andrej P.', false, null, 0],
  ['Marek L.', false, null, 0],
  ['Petra N.', true, null, 0],
  ['Kristína C.', false, null, 0],
  ['Leopold X.', false, null, 0],
  ['Maroš A.', true, null, 0, true],
  ['Nora M.', false, 'accepted', 12, true],
];

export const mockMembers: Member[] = seeds.map(([name, isDriver, , , off], i) => ({
  id: `m${i}`,
  name,
  isDriver,
  onDuty: !off,
  phone: `+421 900 000 1${String(i).padStart(2, '0')}`,
}));

/** Ako vymyslení kolegovia sami odpovedajú na výzvu. */
export const simulatedAnswers = seeds.flatMap(([, , answer, afterSeconds], i) =>
  answer ? [{ memberId: `m${i}`, answer, afterSeconds }] : [],
);

export const mockVehicles: Vehicle[] = [
  { id: 'v1', plate: 'KEZZS789', ready: true },
  { id: 'v2', plate: 'AAXXX155', ready: true },
  { id: 'v3', plate: 'KEXXX123', ready: false, reason: 'Porucha, v servise' },
  { id: 'v4', plate: 'AAZZS456', ready: false, reason: 'Chýba vybavenie' },
];

export const defaultDraft = {
  title: 'Dopravná nehoda dvoch autobusov',
  place: 'Košice, Prešovská cesta smer centrum',
  peopleCount: '70',
};

export const SENDER_PHONE = '+421 900 000 099';

/** Text výzvy je obsah správy, nie rozhranie, preto je vždy po slovensky. */
export function buildMessage(title: string, place: string, peopleCount: string): string {
  const people = peopleCount ? ` Predpokladaný počet ranených ${peopleCount}.` : '';
  return `${title}, ${place}.${people} Svoju účasť bezodkladne nahláste cez aplikáciu UHPO.`;
}
