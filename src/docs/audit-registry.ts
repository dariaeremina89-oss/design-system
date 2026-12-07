import { componentQuality, qualityComponentNames, type QualityComponentName } from './quality';

export const auditDimensions = [
  'figma', 'notion', 'api', 'ui', 'states', 'interaction', 'unit',
  'visualRegression', 'accessibility', 'responsive', 'theming', 'composition',
] as const;

export type AuditDimension = typeof auditDimensions[number];
export type AuditStatus = 'not-checked' | 'pass' | 'fail' | 'not-applicable' | 'blocked';
export type AuditEvidence = {
  status: AuditStatus;
  source?: string;
  expected?: string;
  actual?: string;
  evidence?: string;
  revision?: string;
  checkedAt?: string;
};
export type ComponentAudit = {
  name: QualityComponentName;
  tests: { unit: string; browser?: string };
  checks: Record<AuditDimension, AuditEvidence>;
};

// Only independently reviewed evidence belongs here. Test-file existence is not a pass.
// Do not publish private design data, credentials or sensitive screenshots.
export const reviewedEvidence: Partial<Record<QualityComponentName, Partial<Record<AuditDimension, AuditEvidence>>>> = {};

export function getComponentAudit(name: QualityComponentName): ComponentAudit {
  const contract = componentQuality[name];
  const checks = Object.fromEntries(auditDimensions.map(dimension => [
    dimension, reviewedEvidence[name]?.[dimension] ?? { status: 'not-checked' },
  ])) as Record<AuditDimension, AuditEvidence>;
  return { name, tests: { unit: contract.unit, browser: contract.browser }, checks };
}

export const componentAudits = qualityComponentNames.map(getComponentAudit);
