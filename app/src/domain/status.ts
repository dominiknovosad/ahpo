import type { Answer, Incident, IncidentLevel, Member, MemberStatus } from './types';

/** Pravidlá opakovaného volania. Skutočné hodnoty musia určiť autori (ZADANIE, otázka 2). */
export interface CallPolicy {
  ringSeconds: number;
  pauseSeconds: number;
  /** Celkový počet pokusov vrátane prvého. */
  attempts: number;
}

export function isCalled(level: IncidentLevel, onDuty: boolean): boolean {
  return onDuty || level === 3;
}

/** Úroveň 1 je iba správa v aplikácii, bez zvonenia. */
export function levelRings(level: IncidentLevel): boolean {
  return level >= 2;
}

/** Kolo volania: prvé od odoslania, ďalšie od ručného zopakovania vedúcim. */
function currentRound(incident: Incident, now: number) {
  const recalled = incident.recalledAt !== undefined && now >= incident.recalledAt;
  const start = recalled ? incident.recalledAt! : incident.createdAt;
  return { recalled, elapsed: Math.max(0, (now - start) / 1000) };
}

export function memberStatus(
  incident: Incident,
  memberId: string,
  now: number,
  policy: CallPolicy,
): MemberStatus {
  if (!incident.calledIds.includes(memberId)) return 'offDuty';
  const answer = incident.answers[memberId];
  if (answer) return answer;

  const { recalled, elapsed } = currentRound(incident, incident.closedAt ?? now);
  const cycle = policy.ringSeconds + policy.pauseSeconds;
  if (elapsed >= cycle * policy.attempts) return 'noResponse';
  return recalled || elapsed >= cycle ? 'retrying' : 'ringing';
}

/** Či má telefón člena práve teraz zvoniť (medzi pokusmi je pauza). */
export function isRingingNow(incident: Incident, memberId: string, now: number, policy: CallPolicy): boolean {
  if (incident.closedAt !== undefined || !levelRings(incident.level)) return false;
  const status = memberStatus(incident, memberId, now, policy);
  if (status !== 'ringing' && status !== 'retrying') return false;
  const { elapsed } = currentRound(incident, now);
  return elapsed % (policy.ringSeconds + policy.pauseSeconds) < policy.ringSeconds;
}

/**
 * Ktoré odpovede sú z daného stavu povolené.
 * Neskorá odpoveď a zmena odmietnutia na prijatie sú povolené, odhlásiť sa dá iba po prijatí.
 */
export function allowedAnswers(status: MemberStatus): readonly Answer[] {
  switch (status) {
    case 'ringing':
    case 'retrying':
    case 'noResponse':
      return ['accepted', 'declined'];
    case 'accepted':
      return ['withdrawn'];
    case 'declined':
    case 'withdrawn':
      return ['accepted'];
    case 'offDuty':
      return [];
  }
}

/** Zapíše odpoveď; nepovolenú odpoveď ignoruje a vráti pôvodnú udalosť. */
export function applyAnswer(
  incident: Incident,
  memberId: string,
  answer: Answer,
  now: number,
  policy: CallPolicy,
): Incident {
  if (incident.closedAt !== undefined) return incident;
  if (!allowedAnswers(memberStatus(incident, memberId, now, policy)).includes(answer)) {
    return incident;
  }
  return { ...incident, answers: { ...incident.answers, [memberId]: answer } };
}

export type StatusCounts = Record<MemberStatus, number>;

export function countStatuses(
  incident: Incident,
  members: readonly Member[],
  now: number,
  policy: CallPolicy,
): StatusCounts {
  const counts: StatusCounts = {
    ringing: 0,
    retrying: 0,
    noResponse: 0,
    accepted: 0,
    declined: 0,
    withdrawn: 0,
    offDuty: 0,
  };
  for (const m of members) counts[memberStatus(incident, m.id, now, policy)] += 1;
  return counts;
}
