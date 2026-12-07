import * as core from '../../core';

export interface EligibilityResponse {
  memberId?: string;
  eligible?: boolean;
  planName?: string;
  effectiveDate?: string;
}

/**
 * Cast schema for the EligibilityResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const eligibilityResponse = core.cast.identity<EligibilityResponse>();

/**
 * Cast schema for mapping API responses to the EligibilityResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const eligibilityResponseResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['memberId', 'eligible', 'planName', 'effectiveDate']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    memberId: raw['memberId'],
    eligible: raw['eligible'],
    planName: raw['planName'],
    effectiveDate: raw['effectiveDate'],
  };
}, []);

/**
 * Cast schema for mapping the EligibilityResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const eligibilityResponseRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    memberId: raw['memberId'],
    eligible: raw['eligible'],
    planName: raw['planName'],
    effectiveDate: raw['effectiveDate'],
  };
}, []);
