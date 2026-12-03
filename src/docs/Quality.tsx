import { useState } from 'react';
import { Input } from '../components/Input/Input';
import { Select } from '../components/Select/Select';
import './Quality.css';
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
    <section className="fdoc-quality" aria-label="Аудит качества">
      <p>Записей компонентов: {componentAudits.length}. Направлений проверки: {auditDimensions.length}.</p>
      <p>Статусы относятся к подтвержденным результатам аудита, а не к последнему запуску CI. Наличие тестового файла не означает прохождение проверки.</p>
      <p>Accessibility: рекомендательные замечания, не блокируют CI и публикацию. Функциональные проверки клавиатуры и фокуса остаются обязательными.</p>
      <p>Замечания Accessibility: {advisoryFindings}. Замечания по другим направлениям: {otherFindings}.</p>
      <ul className="fdoc-quality__summary" aria-label="Сводка проверок">
        {statusKeys.map(key => <li key={key}><span>{statuses[key]}</span><strong>{counts[key]}</strong></li>)}
      </ul>
      <div className="fdoc-quality__filters">
        <Input label="Компонент" type="search" size="small" value={query}
          placeholder="Название компонента" clearable onClear={() => setQuery('')}
          onChange={event => setQuery(event.target.value)} />
        <Select label="Направление" size="small" value={dimension}
          options={[{ value: 'all', label: 'Все направления' }, ...auditDimensions.map(key => ({ value: key, label: labels[key] }))]}
          onValueChange={value => setDimension(value as AuditDimension | 'all')} />
        <Select label="Статус" size="small" value={status}
          options={[{ value: 'all', label: 'Все статусы' }, ...statusKeys.map(key => ({ value: key, label: statuses[key] }))]}
          onValueChange={value => setStatus(value as AuditStatus | 'all')} />
      </div>
      <p aria-live="polite">Найдено компонентов: {rows.length}</p>
      <div role="region" aria-label="Матрица качества компонентов" tabIndex={0} className="fdoc-quality__matrix">
        <table>
          <thead><tr><th scope="col">Компонент</th>{dimensions.map(key => <th scope="col" key={key}>{labels[key]}{key === 'accessibility' ? ' (рекомендации)' : ''}</th>)}<th scope="col">Тесты</th></tr></thead>
          <tbody>{rows.map(item => <tr key={item.name}>
            <th scope="row">{item.name}</th>
            {dimensions.map(key => {
              const check = item.checks[key];
              return <td key={key} data-audit-status={check.status} data-advisory={key === 'accessibility'}>{check.status === 'not-checked' ? statuses[check.status] :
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
