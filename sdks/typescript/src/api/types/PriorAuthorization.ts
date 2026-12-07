import * as core from '../../core';
import { PriorAuthorizationStatus, priorAuthorizationStatus } from './PriorAuthorizationStatus';
import {
  PriorAuthorizationTriageRecommendation,
  priorAuthorizationTriageRecommendation,
} from './PriorAuthorizationTriageRecommendation';

export interface PriorAuthorization {
  paId?: string;
  memberId?: string;
  procedureCode?: string;
  diagnosisCode?: string;
  status?: PriorAuthorizationStatus;
  /** Output of the PA Triage Assistant */
  triageRecommendation?: PriorAuthorizationTriageRecommendation;
  submittedAt?: string;
  decisionAt?: string | null;
}

export namespace PriorAuthorization {
  export type Status = PriorAuthorizationStatus;
  export const Status = PriorAuthorizationStatus;
  export type TriageRecommendation = PriorAuthorizationTriageRecommendation;
  export const TriageRecommendation = PriorAuthorizationTriageRecommendation;
}

/**
 * Cast schema for the PriorAuthorization model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const priorAuthorization = core.cast.identity<PriorAuthorization>();

/**
 * Cast schema for mapping API responses to the PriorAuthorization application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const priorAuthorizationResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'paId',
    'memberId',
    'procedureCode',
    'diagnosisCode',
    'status',
    'triageRecommendation',
    'submittedAt',
    'decisionAt',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    paId: raw['paId'],
    memberId: raw['memberId'],
    procedureCode: raw['procedureCode'],
    diagnosisCode: raw['diagnosisCode'],
    status: raw['status'],
    triageRecommendation: raw['triageRecommendation'],
    submittedAt: raw['submittedAt'],
    decisionAt: raw['decisionAt'],
  };
}, []);

/**
 * Cast schema for mapping the PriorAuthorization application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const priorAuthorizationRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    paId: raw['paId'],
    memberId: raw['memberId'],
    procedureCode: raw['procedureCode'],
    diagnosisCode: raw['diagnosisCode'],
    status: raw['status'],
    triageRecommendation: raw['triageRecommendation'],
    submittedAt: raw['submittedAt'],
    decisionAt: raw['decisionAt'],
  };
}, []);
