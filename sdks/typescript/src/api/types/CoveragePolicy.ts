import * as core from '../../core';

export interface CoveragePolicy {
  procedureCode?: string;
  policyName?: string;
  priorAuthRequired?: boolean;
  coverageCriteria?: string;
  /** Only applicable to drug/medication procedure codes */
  formularyTier?: string | null;
}

/**
 * Cast schema for the CoveragePolicy model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const coveragePolicy = core.cast.identity<CoveragePolicy>();

/**
 * Cast schema for mapping API responses to the CoveragePolicy application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const coveragePolicyResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'procedureCode',
    'policyName',
    'priorAuthRequired',
    'coverageCriteria',
    'formularyTier',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    procedureCode: raw['procedureCode'],
    policyName: raw['policyName'],
    priorAuthRequired: raw['priorAuthRequired'],
    coverageCriteria: raw['coverageCriteria'],
    formularyTier: raw['formularyTier'],
  };
}, []);

/**
 * Cast schema for mapping the CoveragePolicy application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const coveragePolicyRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    procedureCode: raw['procedureCode'],
    policyName: raw['policyName'],
    priorAuthRequired: raw['priorAuthRequired'],
    coverageCriteria: raw['coverageCriteria'],
    formularyTier: raw['formularyTier'],
  };
}, []);
