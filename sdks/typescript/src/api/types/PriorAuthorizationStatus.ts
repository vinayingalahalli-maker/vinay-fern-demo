import * as core from '../../core';

export const PriorAuthorizationStatus = {
  Submitted: 'submitted',
  UnderReview: 'under-review',
  Approved: 'approved',
  Denied: 'denied',
  NeedsMoreInfo: 'needs-more-info',
} as const;

export type PriorAuthorizationStatus =
  (typeof PriorAuthorizationStatus)[keyof typeof PriorAuthorizationStatus];

export const priorAuthorizationStatus = core.cast.identity<PriorAuthorizationStatus>();
