import type { Assessment } from './types';

/** Teacher-supplied HK1 papers, published as timed practice rather than official tests. */
export const HK1_MOCK_VARIANT = 'thi-thu-hk1-2026';
export function isMockExam(assessment?: Pick<Assessment, 'variant'> | null) {
  return assessment?.variant === HK1_MOCK_VARIANT;
}
