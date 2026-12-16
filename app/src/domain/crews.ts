import type { Member, Vehicle } from './types';

export type CrewIssue =
  'noVehicle' | 'noDriver' | 'noParamedic' | 'needDriver' | 'needParamedic' | 'allCovered';

export interface CrewSummary {
  crews: number;
  drivers: number;
  paramedics: number;
  readyVehicles: number;
  issue: CrewIssue;
}

/**
 * Kompletná posádka = 1 vodič + 1 záchranár + 1 pripravená sanitka.
 * Je to návrh, skutočné zloženie (RZP, RLP) musia potvrdiť autori (ZADANIE, otázka 3).
 */
export function summarizeCrews(accepted: readonly Member[], vehicles: readonly Vehicle[]): CrewSummary {
  const drivers = accepted.filter((m) => m.isDriver).length;
  const paramedics = accepted.length - drivers;
  const readyVehicles = vehicles.filter((v) => v.ready).length;
  const crews = Math.min(drivers, paramedics, readyVehicles);

  let issue: CrewIssue;
  if (readyVehicles === 0) issue = 'noVehicle';
  else if (crews >= readyVehicles) issue = 'allCovered';
  else if (drivers === 0) issue = 'noDriver';
  else if (paramedics === 0) issue = 'noParamedic';
  else issue = drivers <= paramedics ? 'needDriver' : 'needParamedic';

  return { crews, drivers, paramedics, readyVehicles, issue };
}
