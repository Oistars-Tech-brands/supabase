import { useFlag } from "common";

// TODO: typespec
export function useDisabledDrains(): Set<string> {
  return new Set([
    // { drain: 'sentry', flag: useFlag('SentryLogDrain') },
    { drain: 'sentry', flag: true },
    { drain: 'axiom', flag: useFlag('AxiomLogDrain') },
  ].flatMap(d => d.flag ? [] : [d.drain]));
}
