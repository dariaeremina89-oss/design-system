import { componentDoc } from './component-doc';

export const dropzoneDocs = componentDoc({
  purpose: `**Dropzone** — область выбора файлов через системный picker или drag&drop. Компонент принимает новую пачку файлов, валидирует ее по переданным ограничениям и сообщает результат наружу; список уже добавленных файлов хранит родитель.`,
  anatomy: `Состав: Leading/Icon, основное действие выбора файла, поясняющий текст и опциональные строки ограничений. В обеих композициях строки требований можно скрыть независимо от самих ограничений валидации.`,
  api: `- \`align\`: left / center;
- \`formats / maxQuantity / maxFileSize / maxTotalSize\` — ограничения валидации;
- \`currentQuantity / currentTotalSize\` — уже добавленные файлы;
- \`showFormats / showMaxQuantity / showMaxFileSize / showMaxTotalSize\` — только видимость требований;
- \`accept\` — явный accept; иначе строится из formats;
- \`multiple\` — множественный выбор;
- \`onFiles\` — прошедшие валидацию файлы;
- \`onValidationError\` — причины отклонения;
- \`state\`: default / hover / focused / pressed / disabled / error / success / skeleton.`,
  variants: `Left и Center меняют композицию, но не правила выбора и валидации. Default реагирует на реальные hover/focus/press; Error/Success задают семантическое состояние, Disabled блокирует picker/drop; обе композиции скрывают строки требований в Disabled. Skeleton заменяет интерактивное содержимое, сохраняя высоту ожидаемой Default-композиции для выбранного align, ширины контейнера, видимых строк требований и переноса их текста. Фиксированная высота отдельного варианта Figma не является универсальным размером Skeleton.`,
  behavior: `Клик, Enter и Space открывают системный picker. После выбора value скрытого input очищается, поэтому тот же файл можно выбрать повторно. Drag&drop реагирует только на payload типа Files: внутренний reorder FileRow не считается добавлением нового файла. Видимость строк требований не отключает соответствующую валидацию.`,
  responsive: `Компонент занимает ширину родителя, не уменьшает типографику и controls на мобильных и не создает horizontal overflow. Left/Center сохраняют свои правила композиции на доступной ширине.`,
  accessibility: `Область выбора доступна с клавиатуры; Disabled исключает взаимодействие. Ошибка валидации должна быть доступна не только цветом и связываться со сценарием через доступный текст.`,
  checklist: [
    'Picker, drag&drop и повторный выбор того же файла работают одинаково.',
    'Скрытые строки ограничений не отключают formats/quantity/size validation.',
    'Disabled блокирует picker и drop, скрывает Requirements в обоих Align.',
    'Drag FileRow внутри группы не запускает добавление файла.',
    'Длинный текст и список ограничений остаются внутри контейнера.',
    'Skeleton повторяет фактическую высоту ожидаемого Dropzone для всех комбинаций видимых требований и доступной ширины, без скачка при загрузке.',
  ],
});

export const singleFileInputDocs = componentDoc({
  purpose: `**SingleFileInput** — выбор и отображение одного файла. Заполненное состояние повторяет визуальную анатомию FileRow через общий внутренний layout, но компонент остается SingleFileInput и не получает reorder/menu-логику группы.`,
  anatomy: `Пустое состояние содержит текст/кнопку выбора. Заполненное: Leading → File name → Additional content → Trailing/Delete; ниже может появляться Message. На фронте это внутренняя анатомия SingleFileInput, а не публичный FileRow.`,
  api: `- \`type\`: default / disabled / skeleton;
- \`size\`: desktop / mobile;
- \`accept\` — допустимые форматы для picker и итоговой проверки;
- \`maxFileSize\` — максимальный размер файла, например 5 МБ;\n- \`onValidationError\` — причины отклонения файла;\n- \`file\` — controlled File; без него файл хранится внутри;
- \`onFileChange\` — File или null при удалении;
- \`validationMessage\` — текст ошибки, который включает error-оформление;
- \`fileProps\` — имя, Additional content/weight, Leading/preview, Message, Delete и Loading заполненного состояния.`,
  variants: `Desktop использует текстовую кнопку при достаточной ширине и автоматически переходит на ButtonIcon при нехватке места. Mobile можно задать принудительно. Disabled блокирует выбор/удаление; Error сохраняет семантическую иконку ошибки с disabled-токеном даже в Disabled. Skeleton имеет высоту 48 px при первичной загрузке.`,
  behavior: `Кнопка вызывает hidden input напрямую. После успешной проверки формата и размера пустое состояние переходит в заполненное без подмены публичного компонента. Длинное имя отдает ширину первым и сокращается многоточием; Additional/Trailing сохраняют размеры. Error добавляет Message и увеличивает высоту контентной колонки.`,
  responsive: `Desktop-композиция сама выбирает текстовую или icon-only кнопку по доступной ширине. Типографика, Leading и действия не уменьшаются на мобильных.`,
  accessibility: `Выбор файла доступен с клавиатуры. Удаление — отдельное действие с доступным именем. Ошибка передается текстом, а не только цветом. В заполненном Disabled статический Additional остается доступен, а действия недоступны.`,
  checklist: [
    'Пустое и заполненное состояния остаются одним SingleFileInput.',
    'Desktop автоматически заменяет текстовую кнопку на ButtonIcon при нехватке ширины.',
    'Длинное имя сокращается раньше Additional content и действий.',
    'Delete очищает файл и возвращает пустое состояние.',
    'Error/Disabled/Loading не ломают выравнивание Leading и actions.',
    'Disabled + Error сохраняет иконку ошибки и сообщение; кнопка выбора отсутствует.',
  ],
});

export const multipleFileInputDocs = componentDoc({
  purpose: `**MultipleFileInput** — управляемая группа добавленных файлов с выбором новых файлов, Dropzone, сворачиванием, общей ошибкой, суммарным размером и опциональным reorder.`,
  anatomy: `Состав: область кнопок выбора, опциональный Dropzone, список FileRow, Group Error/Summary и управление сворачиванием. DropIndicator появляется между строками только во время reorder.`,
  api: `- \`files\` — массив props для FileRow;
- \`showButtons / showDropzone / showCollapse\` — области интерфейса;
- \`collapsed / onToggleCollapse\` — сворачивание;
- \`validation\` — formats / maxQuantity / maxFileSize / maxTotalSize;
- \`onAddFiles / onValidationError\` — результат добавления;
- \`onDeleteAll\` и callbacks строк — изменение списка;
- \`reorderable / onReorder(from, to)\` — изменение порядка;
- \`groupErrorText / errorCount\` — ошибки уровня группы;
- \`totalSize\` — отображение и входные данные для следующей валидации.`,
  variants: `Группа может состоять только из списка, списка с кнопками, Dropzone или всех областей вместе. Reorder включается отдельно и не меняет contract FileRow.`,
  behavior: `Кнопка выбора и Dropzone используют один validation contract, включая значения по умолчанию выбранного align. При достижении maxQuantity стандартная кнопка выбора и Dropzone переходят в Disabled; удаление остается доступным. При наличии свободных мест выбранная пачка проходит общую валидацию. \`onChooseFiles\` сообщает о клике, но не обходит picker/валидацию. Reorder начинается за handle FileRow и использует один Pointer Events contract для mouse, touch и pen. Место исходной строки сохраняется, но ее содержимое скрывается; переносимая строка идет за указателем, а DropIndicator отмечает будущую позицию. При pointerup строка всегда вставляется в позицию, которую показывает DropIndicator. Родитель переставляет целый объект файла. ArrowUp/ArrowDown на handle вызывает тот же reorder callback.`,
  responsive: `Список и Dropzone занимают ширину родителя. FileRow сохраняют размеры controls, а имя файла отдает ширину первым. Reorder одинаково работает мышью и на touch/pen без отдельной мобильной реализации. Группа не создает horizontal overflow на мобильных.`,
  accessibility: `Добавление и удаление файлов доступны с клавиатуры. Reorder имеет клавиатурную альтернативу через handle; Disabled FileRow и строки с reorderDisabled не меняют порядок. В текущей реализации перестановка не пересекает заблокированные и неперемещаемые строки; применение этого ограничения за пределами согласованного сценария шаблонов требует отдельного уточнения.`,
  checklist: [
    'Кнопка и Dropzone применяют одинаковые ограничения.',
    'При достижении maxQuantity добавление недоступно, удаление остается доступным; ниже лимита добавление снова доступно.',
    'Group Error не подменяет Message конкретного FileRow.',
    'Delete одной строки и Delete All обновляют управляемый список через callbacks.',
    'Во время pointer reorder исходная строка сохраняет место, но не дублируется визуально с preview.',
    'Pointer reorder переносит весь объект файла вместе с Message/Additional content.',
    'Mouse, touch/pen и клавиатурный reorder дают одинаковый результат.',
    'После pointerup строка встает ровно в позицию, которую показывал DropIndicator.',
  ],
});
