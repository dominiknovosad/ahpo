export type MemberStatus =
  'ringing' | 'retrying' | 'noResponse' | 'accepted' | 'declined' | 'withdrawn' | 'offDuty';

/** Odpoveď, ktorú môže dať samotný člen. */
export type Answer = 'accepted' | 'declined' | 'withdrawn';

/** 1 = upozornenie, 2 = UHPO, 3 = kritická. Návrh, čaká na potvrdenie autorov. */
export type IncidentLevel = 1 | 2 | 3;

export interface Member {
  id: string;
  name: string;
  phone: string;
  isDriver: boolean;
  onDuty: boolean;
}

export interface Vehicle {
  id: string;
  plate: string;
  ready: boolean;
  reason?: string;
}

export interface Incident {
  id: string;
  title: string;
  place: string;
  peopleCount: string;
  level: IncidentLevel;
  message: string;
  senderPhone: string;
  /** Časy sú v milisekundách (Date.now()). */
  createdAt: number;
  /** Kedy vedúci naposledy spustil opakované volanie. */
  recalledAt?: number;
  closedAt?: number;
  /** Koho výzva oslovila. Určí sa pri odoslaní, neskoršia zmena služby to nemení. */
  calledIds: readonly string[];
  answers: Readonly<Record<string, Answer>>;
}
