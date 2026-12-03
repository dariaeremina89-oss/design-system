import { useState } from 'react';
import { auditDimensions, componentAudits, type AuditDimension, type AuditStatus } from './audit-registry';

const labels: Record<AuditDimension, string> = {
  figma: 'Figma', notion: 'Notion', api: 'API', ui: 'UI', states: 'Состояния',
  interaction: 'Взаимодействие', unit: 'Unit', visualRegression: 'Визуальные регрессии',
  accessibility: 'Доступность', responsive: 'Адаптив', theming: 'Темы', composition: 'Композиция',
};
const statuses: Record<AuditStatus, string> = {
  'not-checked': 'Не проверено', pass: 'Пройдено', fail: 'Есть замечания',
  'not-applicable': 'Не применимо', blocked: 'Заблокировано',
};
const statusKeys = Object.keys(statuses) as AuditStatus[];
const repo = 'https://github.com/dariaeremina89-oss/design-system/blob/main/';

export function Quality() {
  const [query, setQuery] = useState('');
  const [dimension, setDimension] = useState<AuditDimension | 'all'>('all');
  const [status, setStatus] = useState<AuditStatus | 'all'>('all');
  const dimensions = dimension === 'all' ? auditDimensions : [dimension];
  const counts = Object.fromEntries(statusKeys.map(key => [key, 0])) as Record<AuditStatus, number>;
  for (const item of componentAudits) {
    for (const key of auditDimensions) counts[item.checks[key].status]++;
  }
  const advisoryFindings = componentAudits.filter(item => item.checks.accessibility.status === 'fail').length;
  const otherFindings = counts.fail - advisoryFindings;
  const rows = [...componentAudits].sort((a, b) => a.name.localeCompare(b.name)).filter(item =>
    item.name.toLowerCase().includes(query.trim().toLowerCase()) &&
    (status === 'all' || dimensions.some(key => item.checks[key].status === status)),
  );
  return (
    <section aria-label="Аудит качества">
      <p>Записей компонентов: {componentAudits.length}. Направлений проверки: {auditDimensions.length}.</p>
      <p>Статусы относятся к подтвержденным результатам аудита, а не к последнему запуску CI. Наличие тестового файла не означает прохождение проверки.</p>
      <p>Accessibility: рекомендательные замечания, не блокируют CI и публикацию. Функциональные проверки клавиатуры и фокуса остаются обязательными.</p>
      <p>Замечания Accessibility: {advisoryFindings}. Замечания по другим направлениям: {otherFindings}.</p>
      <ul aria-label="Сводка проверок">
        {statusKeys.map(key => <li key={key}>{statuses[key]}: {counts[key]}</li>)}
      </ul>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'end' }}>
        <label>Компонент<br /><input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
        <label>Направление<br /><select aria-label="Направление" value={dimension} onChange={event => setDimension(event.target.value as AuditDimension | 'all')}>
          <option value="all">Все направления</option>
          {auditDimensions.map(key => <option key={key} value={key}>{labels[key]}</option>)}
        </select></label>
        <label>Статус<br /><select aria-label="Статус" value={status} onChange={event => setStatus(event.target.value as AuditStatus | 'all')}>
          <option value="all">Все статусы</option>
          {statusKeys.map(key => <option key={key} value={key}>{statuses[key]}</option>)}
        </select></label>
      </div>
      <p aria-live="polite">Найдено компонентов: {rows.length}</p>
      <div role="region" aria-label="Матрица качества компонентов" tabIndex={0} style={{ overflowX: 'auto', maxWidth: '100%' }}>
        <table>
          <thead><tr><th scope="col">Компонент</th>{dimensions.map(key => <th scope="col" key={key}>{labels[key]}{key === 'accessibility' ? ' (рекомендации)' : ''}</th>)}<th scope="col">Тесты</th></tr></thead>
          <tbody>{rows.map(item => <tr key={item.name}>
            <th scope="row">{item.name}</th>
            {dimensions.map(key => {
              const check = item.checks[key];
              return <td key={key}>{check.status === 'not-checked' ? statuses[check.status] :
                <details><summary>{statuses[check.status]}{key === 'accessibility' && check.status === 'fail' ? ' (не блокирует)' : ''}</summary>
                  <p>Источник: {check.source}</p>
                  {check.expected && <p>Ожидалось: {check.expected}</p>}
                  {check.actual && <p>Фактически: {check.actual}</p>}
                  <p>Подтверждение: {check.evidence}</p><p>Коммит: {check.revision}</p><p>Дата: {check.checkedAt}</p>
                </details>}</td>;
            })}
            <td><a href={repo + item.tests.unit}>Unit</a>{item.tests.browser && <> · <a href={repo + item.tests.browser}>Browser</a></>}</td>
          </tr>)}</tbody>
        </table>
      </div>
      {rows.length === 0 && <p>Нет компонентов по выбранным фильтрам.</p>}
    </section>
  );
}
