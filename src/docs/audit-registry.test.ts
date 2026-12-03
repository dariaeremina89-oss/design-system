import { describe, expect, it } from 'vitest';
import { auditDimensions, componentAudits, getComponentAudit, reviewedEvidence } from './audit-registry';
import { componentQuality, qualityComponentNames } from './quality';

describe('component audit registry', () => {
  it('has exactly one entry per registered component', () => {
    expect(componentAudits.map(item => item.name)).toEqual(qualityComponentNames);
    expect(new Set(componentAudits.map(item => item.name)).size).toBe(qualityComponentNames.length);
  });

  it('inherits test references and covers all audit dimensions', () => {
    for (const item of componentAudits) {
      expect(item.tests.unit).toBe(componentQuality[item.name].unit);
      expect(item.tests.browser).toBe(componentQuality[item.name].browser);
      expect(Object.keys(item.checks)).toEqual([...auditDimensions]);
      for (const dimension of auditDimensions) {
        const evidence = reviewedEvidence[item.name]?.[dimension];
        expect(item.checks[dimension]).toEqual(evidence ?? { status: 'not-checked' });
      }
    }
  });

  it('requires evidence for reviewed conclusions', () => {
    for (const item of componentAudits) {
      for (const dimension of auditDimensions) {
        const check = getComponentAudit(item.name).checks[dimension];
        if (check.status === 'not-checked') continue;
        expect(check.source?.trim(), item.name + ':' + dimension).toBeTruthy();
        expect(check.evidence?.trim(), item.name + ':' + dimension).toBeTruthy();
        expect(check.revision?.trim(), item.name + ':' + dimension).toBeTruthy();
        expect(check.checkedAt?.trim(), item.name + ':' + dimension).toBeTruthy();
        if (check.status === 'pass' || check.status === 'fail') {
          expect(check.expected?.trim()).toBeTruthy();
          expect(check.actual?.trim()).toBeTruthy();
        }
      }
    }
  });
});
