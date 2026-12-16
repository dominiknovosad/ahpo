/**
 * Stav ukážky pre etapu 1: všetko beží v jednom telefóne s vymyslenými dátami.
 * V etapách 2 a 3 ho nahradí server, obrazovky a src/domain zostanú.
 */
import {
  buildMessage,
  DEMO_POLICY,
  mockMembers,
  mockVehicles,
  MY_ID,
  SENDER_PHONE,
  simulatedAnswers,
} from '@/data/mock';
import { applyAnswer, isCalled } from '@/domain/status';
import type { Answer, Incident, IncidentLevel, Member, Vehicle } from '@/domain/types';

export type Role = 'medic' | 'lead';

export interface DemoState {
  role: Role | null;
  members: Member[];
  vehicles: Vehicle[];
  incident: Incident | null;
  history: Incident[];
  now: number;
}

export interface IncidentDraft {
  title: string;
  place: string;
  peopleCount: string;
  level: IncidentLevel;
}

export type DemoAction =
  | { type: 'setRole'; role: Role | null }
  | { type: 'toggleDuty' }
  | { type: 'declare'; draft: IncidentDraft; now: number }
  | { type: 'answer'; answer: Answer; now: number }
  | { type: 'recall'; now: number }
  | { type: 'end'; now: number }
  | { type: 'tick'; now: number };

export const initialDemoState = (now: number): DemoState => ({
  role: null,
  members: mockMembers,
  vehicles: mockVehicles,
  incident: null,
  history: [],
  now,
});

function applySimulatedAnswers(incident: Incident, now: number): Incident {
  return simulatedAnswers
    .filter((s) => !incident.answers[s.memberId] && now >= incident.createdAt + s.afterSeconds * 1000)
    .reduce((acc, s) => applyAnswer(acc, s.memberId, s.answer, now, DEMO_POLICY), incident);
}

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  const { incident } = state;
  switch (action.type) {
    case 'setRole':
      return { ...state, role: action.role };
    case 'toggleDuty':
      return {
        ...state,
        members: state.members.map((m) => (m.id === MY_ID ? { ...m, onDuty: !m.onDuty } : m)),
      };
    case 'declare': {
      if (incident) return state;
      const title = action.draft.title.trim();
      const place = action.draft.place.trim();
      const peopleCount = action.draft.peopleCount.trim();
      if (!title || !place) return state;
      const { level } = action.draft;
      return {
        ...state,
        now: action.now,
        incident: {
          id: String(action.now),
          title,
          place,
          peopleCount,
          level,
          message: buildMessage(title, place, peopleCount),
          senderPhone: SENDER_PHONE,
          createdAt: action.now,
          calledIds: state.members.filter((m) => isCalled(level, m.onDuty)).map((m) => m.id),
          answers: {},
        },
      };
    }
    case 'answer':
      if (!incident) return state;
      return {
        ...state,
        now: action.now,
        incident: applyAnswer(incident, MY_ID, action.answer, action.now, DEMO_POLICY),
      };
    case 'recall':
      return incident
        ? { ...state, now: action.now, incident: { ...incident, recalledAt: action.now } }
        : state;
    case 'end':
      return incident
        ? {
            ...state,
            now: action.now,
            incident: null,
            history: [{ ...incident, closedAt: action.now }, ...state.history],
          }
        : state;
    case 'tick':
      return {
        ...state,
        now: action.now,
        incident: incident && applySimulatedAnswers(incident, action.now),
      };
  }
}
