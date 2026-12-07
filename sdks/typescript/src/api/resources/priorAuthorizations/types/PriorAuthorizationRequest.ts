import * as core from '../../../../core';

export interface PriorAuthorizationRequest {
  memberId: string;
  /** CPT procedure code */
  procedureCode: string;
  /** ICD-10 diagnosis code */
  diagnosisCode: string;
  clinicalNotes?: string;
}

/**
 * Cast schema for the PriorAuthorizationRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const priorAuthorizationRequest_3 = core.cast.identity<PriorAuthorizationRequest>();

/**
 * Cast schema for mapping API responses to the PriorAuthorizationRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const priorAuthorizationRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'memberId',
      'procedureCode',
      'diagnosisCode',
      'clinicalNotes',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      memberId: raw['memberId'],
      procedureCode: raw['procedureCode'],
      diagnosisCode: raw['diagnosisCode'],
      clinicalNotes: raw['clinicalNotes'],
    };
  },
  ['memberId', 'procedureCode', 'diagnosisCode'],
);

/**
 * Cast schema for mapping the PriorAuthorizationRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const priorAuthorizationRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      memberId: raw['memberId'],
      procedureCode: raw['procedureCode'],
      diagnosisCode: raw['diagnosisCode'],
      clinicalNotes: raw['clinicalNotes'],
    };
  },
  ['memberId', 'procedureCode', 'diagnosisCode'],
);
