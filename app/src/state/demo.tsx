import { createContext, use, useEffect, useMemo, useReducer, type Dispatch, type ReactNode } from 'react';

import { DEMO_POLICY, MY_ID } from '@/data/mock';
import { isRingingNow, memberStatus } from '@/domain/status';
import type { Incident, Member } from '@/domain/types';

import { demoReducer, initialDemoState, type DemoAction, type DemoState } from './demo-reducer';

interface DemoContext {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
}
const Context = createContext<DemoContext | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(demoReducer, undefined, () => initialDemoState(Date.now()));
  const active = state.incident !== null;

  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => dispatch({ type: 'tick', now: Date.now() }), 1000);
    return () => clearInterval(timer);
  }, [active]);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <Context value={value}>{children}</Context>;
}

export function useDemo(): DemoContext {
  const value = use(Context);
  if (!value) throw new Error('useDemo musí byť vnútri DemoProvider');
  return value;
}

/** Pohľad prihláseného záchranára na výzvu. */
export function useMyCallout() {
  const { state, dispatch } = useDemo();
  const { incident, members, now } = state;
  const me: Member = members.find((m) => m.id === MY_ID)!;
  const status = incident && memberStatus(incident, MY_ID, now, DEMO_POLICY);
  const called = status !== null && status !== 'offDuty';
  return {
    state,
    dispatch,
    me,
    /** Udalosť iba vtedy, keď záchranára naozaj oslovila. */
    incident: called ? incident : null,
    status: called ? status : null,
    ringing: incident !== null && isRingingNow(incident, MY_ID, now, DEMO_POLICY),
  };
}

export const statusOf = (incident: Incident, member: Member, now: number) =>
  memberStatus(incident, member.id, now, DEMO_POLICY);
