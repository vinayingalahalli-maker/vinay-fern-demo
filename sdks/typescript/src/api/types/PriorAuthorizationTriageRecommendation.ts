import * as core from '../../core';

export const PriorAuthorizationTriageRecommendation = {
  ReadyToApprove: 'ready-to-approve',
  NeedsMoreInfo: 'needs-more-info',
  RouteToClinicalReview: 'route-to-clinical-review',
} as const;

export type PriorAuthorizationTriageRecommendation =
  (typeof PriorAuthorizationTriageRecommendation)[keyof typeof PriorAuthorizationTriageRecommendation];

export const priorAuthorizationTriageRecommendation =
  core.cast.identity<PriorAuthorizationTriageRecommendation>();
