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
const verifiedUnit = (revision: string, run: string): AuditEvidence => ({
  status: 'pass',
  source: 'GitHub Actions / Vitest unit',
  expected: 'Все зарегистрированные unit-тесты компонента проходят.',
  actual: 'Unit suite завершен успешно.',
  evidence: 'GitHub Actions run ' + run,
  revision,
  checkedAt: '2026-12-12',
});

export const reviewedEvidence: Partial<Record<QualityComponentName, Partial<Record<AuditDimension, AuditEvidence>>>> = {
  MultipleFileInput: { unit: verifiedUnit('b77ef0bbbbe986745c7ff328e46b9e65b6bf864c', '48020479908') },
  Dropzone: { unit: verifiedUnit('c34f9af7fc2491f9000e7c18a770a278214cd32b', '48022436096') },
  SingleFileInput: { unit: verifiedUnit('c34f9af7fc2491f9000e7c18a770a278214cd32b', '48022436096') },
  FileRow: { unit: verifiedUnit('0b679c1ea90161b60117b3bdbfba2c0894771504', '48029865252') },
  Button: {
    unit: verifiedUnit('93fd8d02b050563cb0419fb9d7fa01f26a44de45', '48282944650'),
    responsive: {
      status: 'pass',
      source: 'Playwright / Button geometry',
      expected: 'Высота, типографика, иконки и Badge сохраняют размеры на 320/390/768/1280 px.',
      actual: 'Все четыре браузерные проверки прошли.',
      evidence: 'tests/visual/button.visual.spec.ts; GitHub Actions run 48282944650',
      revision: '93fd8d02b050563cb0419fb9d7fa01f26a44de45',
      checkedAt: '2026-12-12',
    },
  },
  ButtonFAB: {
    states: {
      status: 'pass',
      source: 'Figma variant inventory / frontend type definitions',
      expected: '4 цвета и 6 состояний, 24 варианта размером 64 × 64 px.',
      actual: 'Все 24 комбинации присутствуют в Figma и поддерживаются API.',
      evidence: 'Figma metadata; src/components/ButtonFAB/ButtonFAB.tsx; не пиксельная приемка.',
      revision: '0336f4d2848073ce4bfb30a04a754774c2e7aa59',
      checkedAt: '2026-12-13',
    },
  },
  ButtonIcon: {
    states: {
      status: 'pass',
      source: 'Figma variant inventory / frontend type definitions',
      expected: '6 размеров, 8 цветов и 6 состояний; 288 уникальных комбинаций.',
      actual: '288 вариантов Figma; все размеры корневых элементов совпадают с Size. API поддерживает всю матрицу.',
      evidence: 'Проверка metadata и src/components/ButtonIcon/ButtonIcon.tsx; не является пиксельной приемкой.',
      revision: '79791c2888293a8361bd2249764821c06715a586',
      checkedAt: '2026-12-12',
    },
  },
};

export function getComponentAudit(name: QualityComponentName): ComponentAudit {
  const contract = componentQuality[name];
  const checks = Object.fromEntries(auditDimensions.map(dimension => [
    dimension, reviewedEvidence[name]?.[dimension] ?? { status: 'not-checked' },
  ])) as Record<AuditDimension, AuditEvidence>;
  return { name, tests: { unit: contract.unit, browser: contract.browser }, checks };
}

export const componentAudits = qualityComponentNames.map(getComponentAudit);
