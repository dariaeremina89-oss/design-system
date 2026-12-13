import { componentDoc } from './component-doc';

const autocomplete = componentDoc({
  purpose: `**Autocomplete** — поле выбора одного значения через текстовый поиск. Используйте, когда список достаточно большой и пользователю проще искать по названию, чем просматривать его целиком.`,
  anatomy: `Компонент объединяет Input, Menu и Select-модель: поле поиска, popup со списком ItemRow и опциональную очистку. Выбранным значением может стать только item из переданного списка.`,
  api: `- \`data\` — value/label + description/helper/leadingIcon/disabled;
- \`value / defaultValue\` — выбранный item.value;
- \`inputValue / defaultInputValue\` — отдельно управляемый текст поиска;
- \`mode\`: auto / input / select;
- \`minCharacters\`, \`highlightMatches\`, \`showSelectedIcon\`;
- \`loading / loadError / idleText / noOptionsText\` — состояния списка;
- \`open / defaultOpen / onOpenChange\`;
- \`placement / menuMaxHeight\`;
- Label/required/description/caption/error/counter/size/clearable/disabled/skeleton наследуются от Input.`,
  variants: `Mode Auto выбирает визуальную модель по наличию списка. Idle, Menu Message, Loading, Empty и Load Error относятся к popup и не заменяют validation Error самого поля. Disabled option не выбирается и пропускается клавиатурой.`,
  behavior: `Ввод меняет только поисковый текст. Выбор option синхронизирует value и видимый label. Clear сбрасывает и value, и inputValue. menuMessage не содержит встроенной валидации: consumer сам определяет условие показа и передает готовый ReactNode. Popup открывается по пользовательскому действию и при нехватке места может сменить сторону.`,
  responsive: `Поле и popup остаются внутри viewport, типографика не уменьшается. Длинные label/description переносятся внутри Menu.`,
  accessibility: `Используется combobox с aria-expanded/aria-controls/aria-activedescendant и listbox/option. Arrow keys перемещают активный вариант, Enter выбирает, Escape закрывает popup.`,
  checklist: [
    'Controlled и uncontrolled value/inputValue работают независимо.',
    'Validation Error поля не смешивается с loading/loadError списка.',
    'Clear очищает и выбранное значение, и текст поиска.',
    'Disabled option пропускается клавиатурой.',
    'Popup не создает horizontal overflow.',
  ],
});

const asyncAutocomplete = componentDoc({
  purpose: `**AsyncAutocomplete** — Autocomplete для вариантов, которые загружаются по текущему запросу. Используйте для серверного поиска и списков, которые нельзя заранее загрузить целиком.`,
  anatomy: `Анатомия совпадает с Autocomplete: Input + Menu + ItemRow. Дополнительно компонент управляет жизненным циклом запроса.`,
  api: `- все публичные props Autocomplete, кроме локального \`filterData\`;
- \`onFetch(value)\` — запрос вариантов;
- \`minCharacters\` — порог запроса;
- \`debounce\` — задержка;
- \`limit\` — максимум отображаемых результатов;
- \`loading / loadError\` — состояние загрузки списка.`,
  variants: `Idle, Menu Message, Loading, Results, Empty и Load Error меняют только содержимое popup. Validation Error самого поля остается отдельным состоянием Input.`,
  behavior: `До достижения minCharacters Menu остается доступным. idleText можно передать обычным текстом с подсказкой, что вводить, или функцией от remaining/minCharacters для динамического счетчика оставшихся символов. Если idleText не передан, используется встроенная подсказка с количеством оставшихся символов. onFetch запускается после достижения minCharacters и окончания debounce. Локальная фильтрация выключена: источник истины — переданный data. Валидация поискового запроса находится вне компонента: consumer сам определяет правила, передает menuMessage и при необходимости не выполняет запрос внутри onFetch. AsyncAutocomplete не знает, какие символы или форматы допустимы. Выбор, Clear, controlled/uncontrolled value и клавиатура совпадают с Autocomplete.`,
  responsive: `Popup сохраняет ширину при переходах Loading → Results → Empty/Error и остается внутри viewport.`,
  accessibility: `Combobox сохраняет роль во время загрузки; состояние загрузки доступно assistive technologies. Клавиатурная модель совпадает с Autocomplete.`,
  checklist: [
    'Debounce не вызывает запрос на каждый символ.',
    'Запрос не стартует раньше minCharacters.',
    'Новые данные не сбрасывают выбранное значение без причины.',
    'Loading/Error/Empty не меняют геометрию поля.',
    'Disabled блокирует новые запросы и взаимодействие.',
  ],
});

const asyncMultiselect = componentDoc({
  purpose: `**AsyncMultiselect** — выбор нескольких значений через серверный поиск. Используйте для больших или удаленных списков, которые нельзя заранее загрузить целиком.`,
  anatomy: `Поле поиска + выбранные Chips + Menu с ItemRow и визуальным Checkbox-индикатором. Результаты текущего запроса приходят через options; выбранные значения хранятся независимо от следующего ответа сервера.`,
  api: `- \`options\` — результаты текущего серверного запроса без дополнительной локальной фильтрации;
- \`selectedOptions\` — данные уже выбранных значений, если их нет среди текущих options;
- \`value / defaultValue / onValueChange\` — выбранные значения;
- \`inputValue / defaultInputValue / onInputValueChange\` — поисковый запрос;
- \`onFetch(value)\`, \`minCharacters\`, \`debounce\`, \`limit\` — управление серверным поиском;
- \`idleText\` — текст или функция \`(remaining, minCharacters)\` для состояния до начала поиска;
- \`loading / loadingText\`, \`menuMessage\`, \`noOptionsText\`, \`loadError\` — состояния и сообщения Menu;
- \`highlightMatches\`, \`selectionPosition\`;
- \`open / defaultOpen / onOpenChange\`, \`placement / menuMaxHeight\`;
- Label, required, caption/error/counter, size, clearable, leadingIcon, disabled и skeleton наследуются от field-контракта Multiselect.`,
  variants: `Async-состояния: Idle с минимальным количеством символов; Idle с подсказкой, что вводить; Loading; Results; Selected + Results, когда выбранный option исключен из ответа; Selected + Results, когда выбранный option остается в ответе; Filled; No Results; External Menu Message; Load Error. Validation Error самого поля остается отдельным состоянием.`,
  behavior: `До достижения minCharacters Menu может показывать Idle. idleText можно передать обычным текстом или функцией от remaining/minCharacters; если idleText не передан, используется встроенная динамическая подсказка с оставшимся количеством символов. После достижения порога onFetch запускается с debounce. options не фильтруются локально повторно. Правила валидации поискового запроса находятся вне компонента: consumer передает готовый menuMessage и сам решает, выполнять ли запрос внутри onFetch. Приоритет содержимого Menu: menuMessage → Loading → Load Error → Idle → No Results → Results. Выбор нового option добавляет Chip, очищает запрос, закрывает Menu и возвращает фокус в поле. Если следующий ответ сервера не содержит выбранный option, Chip сохраняется; для controlled значений передавайте selectedOptions. Если выбранный option остается в options, он показывается в Menu выбранным. Clear очищает выбор и запрос; Backspace при пустом запросе удаляет последний Chip.`,
  responsive: `Chips переносятся и увеличивают высоту поля. Menu совпадает с шириной поля и остается внутри viewport; типографика компонентов не уменьшается на мобильной ширине.`,
  accessibility: `Поиск использует combobox + listbox/option, aria-expanded, aria-controls и aria-activedescendant. Выбор option передается через aria-selected; Checkbox в строке — визуальный индикатор. Loading передает aria-busy, а Idle, Menu Message, Load Error и No Results объявляются через live status. Arrow keys перемещают активный результат, Enter переключает его, Escape закрывает Menu.`,
  checklist: [
    'До порога поиска поддерживаются и обычная подсказка, и текст от remaining/minCharacters.',
    'Запрос не стартует раньше minCharacters и соблюдает debounce.',
    'Серверные options не фильтруются повторно на клиенте.',
    'После выбора нового результата запрос очищается, Menu закрывается, фокус остается в поле.',
    'Выбранный Chip сохраняется и когда option исключен из следующего ответа, и когда остается в options.',
    'Menu Message/Loading/Load Error/No Results не смешиваются с validation Error поля.',
    'Disabled и Skeleton не запускают onFetch.',
    'listbox/option и aria-selected соответствуют фактическому выбору.',
  ],
});
const highlight = componentDoc({
  purpose: `**Highlight** — подсветка буквального совпадения внутри текста через нативный mark. Используйте для результатов поиска и фильтрации.`,
  anatomy: `Компонент не добавляет layout-контейнер: он заменяет совпавшие текстовые фрагменты на mark, сохраняя окружающую React-разметку.`,
  api: `- \`children\` — текст или разметка;
- \`highlight\` — буквальная подстрока;
- \`matchWholeWord\` — только полные слова;
- \`isCaseInsensitive\` — игнорировать регистр, по умолчанию true.`,
  behavior: `Пустой highlight возвращает исходный контент. Во вложенной разметке поиск идет внутри отдельных текстовых узлов; props и структура элементов сохраняются.`,
  responsive: `Highlight не задает собственную ширину и наследует правила переноса родителя.`,
  accessibility: `mark не получает фокус. Текст должен оставаться понятным без цветовой подсветки.`,
  checklist: [
    'Кириллица и латиница ищутся корректно.',
    'Пустой highlight не меняет DOM-смысл.',
    'matchWholeWord не подсвечивает часть более длинного слова.',
    'Вложенные элементы сохраняют props и структуру.',
  ],
});

const icon = componentDoc({
  purpose: `**Icon** — единая SVG-библиотека F.Doc. Используйте только имена из IconName, чтобы продуктовые компоненты не зависели от случайных внешних SVG.`,
  anatomy: `Одна SVG-иконка в квадратном контейнере. Монохромные ресурсы наследуют currentColor; многослойные ресурсы сохраняют собственные цвета.`,
  api: `- \`name\` — имя из библиотеки;
- \`size\` — квадратный размер;
- \`color\` — явный цвет для монохромной иконки;
- \`title\` — доступное имя самостоятельной смысловой иконки.`,
  geometry: `Размер задается явно через size и не должен самопроизвольно сжиматься внутри Button/ButtonIcon и других controls.`,
  responsive: `Размер иконки не уменьшается на мобильных без явного решения родительского компонента.`,
  accessibility: `Декоративная Icon скрывается от screen reader. Если иконка несет смысл без текста, задайте title или доступное имя родительскому интерактивному элементу.`,
  checklist: [
    'Имя существует в экспортированной библиотеке.',
    'Размер соответствует контейнеру.',
    'Монохромная иконка берет цвет через currentColor.',
    'Icon внутри Button/ButtonIcon не дублирует доступное имя действия.',
  ],
});

const infoBlock = componentDoc({
  purpose: `**InfoBlock** — встроенное контекстное сообщение внутри страницы, формы или сценария. Используйте для пояснения, предупреждения, ошибки или статуса, который должен оставаться рядом с контентом. Для краткого временного уведомления используйте Snackbar.`,
  anatomy: `Leading Icon → Title/Text → один или два Action → Close. Title и Text независимы. Leading и Close опциональны. Actions передаются готовыми child components.`,
  api: `- \`color\`: neutral / base / success / accent / warning / error / inverse;
- \`title / text\` — текстовые зоны;
- \`leftIcon / leftIconView / showLeftIcon\` — Leading;
- \`actions\` — до двух действий;
- \`closable / onClose\` — закрытие;
- стандартные HTML/ARIA attributes передаются корню.`,
  variants: `Цвет задает семантические background/icon/text tokens. В Inverse состав Actions повторяет Figma: Secondary + Inverse; Base использует Secondary + Tertiary; остальные стандартные варианты — Base + Tertiary.`,
  geometry: `Корень всегда использует padding 4 / 4 / 4 / 16. Leading имеет слот 24 × 32 с 8 px сверху; текстовая колонка — padding 10 px сверху/снизу. Border рисуется внутри и не увеличивает layout-размер.

Horizontal: Actions справа, контейнер 40 px, кнопки 32 px по центру, без дополнительного bottom padding. Vertical: Actions под текстом, gap 8 px и bottom padding 8 px; при Leading начинаются на 32 px правее его левого края.`,
  behavior: `Actions остаются справа, пока хватает реальной доступной ширины для текста и фактической ширины кнопок; затем переключаются в Vertical. Перестроение не двигает первую строку текста. Child actions сохраняют собственные состояния и доступность.`,
  responsive: `Переключение зависит от доступной ширины компонента, а не фиксированного breakpoint экрана. Длинные слова и URL используют безопасный перенос и не создают horizontal overflow.`,
  accessibility: `Семантика сообщения задается допустимыми HTML/ARIA attributes. Close имеет доступное имя. Error/Warning не должны различаться только цветом, если смысл требует явного текста.`,
  checklist: [
    'Без Title или Text не остается пустого слота.',
    'Horizontal и Vertical совпадают с Figma по отступам.',
    'Один/два Action переключаются по фактической ширине.',
    'Long text не создает overflow.',
    'Close не запускает Action и наоборот.',
  ],
});

const multiselect = componentDoc({
  purpose: `**Multiselect** — выбор нескольких независимых значений из списка. Для одного значения используйте Select.`,
  anatomy: `Поле выбора + Menu с ItemRow/Checkbox + отображение выбранных значений в одном из display-режимов. Chips-режим использует готовый Chips.`,
  api: `- \`options\` — value/label + description/helper/leadingIcon/disabled;
- \`value / defaultValue\` — массив выбранных value;
- \`onValueChange\` — новый полный массив;
- \`display\`: comma / count / firstAndCount / chips;
- \`creatable\` — создание собственного значения;
- \`selectAll / selectAllLabel\` — массовый выбор доступных options;
- \`selectionPosition\`: left / right;
- \`open / defaultOpen / onOpenChange / placement / menuMaxHeight\`;
- \`emptyText\` — пустой список.`,
  variants: `Creatable всегда отображает выбранные значения через Chips. Display меняет только представление, не данные. Disabled option не входит в select-all.`,
  behavior: `Option переключается независимо. Удаление Chips обновляет тот же массив value; Clear вызывает onValueChange([]) и onClear. Созданное значение не добавляется в исходный options автоматически.`,
  responsive: `В comma/firstAndCount длинный текст не раздувает поле; Chips переносятся по правилам компонента. Menu и поле остаются внутри viewport, типографика не уменьшается.`,
  accessibility: `Используется combobox/listbox модель; выбранность options программно доступна. Клавиатура открывает popup, перемещает активный пункт, переключает выбор и закрывает список.`,
  checklist: [
    'Controlled/uncontrolled массивы не расходятся.',
    'Select-all игнорирует Disabled.',
    'Удаление Chips и Clear возвращают корректный полный массив.',
    'Все display-режимы показывают одно и то же выбранное множество.',
    'Длинные значения не создают overflow.',
  ],
});

const codeInput = componentDoc({
  purpose: `**CodeInput** — ввод короткого цифрового значения по отдельным ячейкам. Type=code используется для OTP, кодов подтверждения и PIN-сценариев; Type=phone — когда пользователь вводит только часть номера телефона.`,
  anatomy: `Label → ряд ввода → Caption или Error. В Type=code ряд состоит из 4–6 одинаковых ячеек. В Type=phone структура ряда определяется template: статичный текст до ввода, одна или несколько групп ячеек и статичный текст после ввода.`,
  api: `- \`type\`: code / phone;
- \`value / defaultValue\` — все вводимые цифры одной нормализованной строкой, без статичных частей template;
- \`onValueChange(value)\` — изменение нормализованного значения;
- \`length\`: 4 / 5 / 6, используется только для Type=code;
- \`template\` — шаблон Type=phone: каждый # обозначает одну вводимую цифру; последовательность # образует группу, текст до первой и после последней # остается статичным;
- \`size\`: medium / small для Type=code; Type=phone всегда использует Small 48;
- \`mask\` — включает маскирование введенных цифр звездочкой для Type=code;
- \`maskDelay\` — задержка перед маскированием новой цифры, по умолчанию 800 мс; значение 0 скрывает цифру сразу;
- Label / required / caption / error / disabled / skeleton;
- \`name\` передает итоговое значение через hidden input формы.`,
  variants: `Для Type=code доступны Medium: ячейка 48 × 56, radius-large, H3 20/28 и Small: 32 × 48, radius-middle, Subtitle Strong 16/24. Type=phone в Figma существует только в Small 48, поэтому React-компонент также всегда использует Small независимо от переданного size. Skeleton поддерживает Empty и Filled для Code Medium, Code Small и Phone Small; статичный текст template в Phone заменяется текстовым Skeleton с сохранением ширины. Error применяется ко всем ячейкам; Focus выделяет активную ячейку.`,
  geometry: `Для Type=code между ячейками gap space-8. В Type=phone непрерывная последовательность # формирует группу: внутри группы используется space-4, между группами — space-12, между статичным текстом и группами — space-4. Эталонный пример Figma задается template \`+7 9 ## ### ## 88\`, но конкретный текст и количество ячеек не зашиты в компонент.`,
  behavior: `После ввода цифры фокус переходит в следующую ячейку независимо от границы группы. В Type=code при mask=true новая цифра сначала отображается открыто, затем через maskDelay заменяется на *. Уже переданное заполненное значение отображается замаскированным сразу. Маскирование меняет только отображение: value, onValueChange и hidden input остаются цифровыми. Paste распределяет цифры по ячейкам и использует ту же задержку маскирования. Backspace удаляет текущий символ или предыдущий, если текущая ячейка пуста. Arrow Left / Right, Home и End перемещают фокус. Для Type=phone количество ячеек и группировка выводятся из template, а mask не применяется.`,
  responsive: `Для Type=code размер не меняется автоматически на мобильных. Type=phone всегда использует Small 48, что соответствует Figma и уменьшает риск horizontal overflow при группировке номера. Типографика остается постоянной.`,
  accessibility: `Ячейки объединены в group с доступным названием. Каждая ячейка имеет позиционное имя, Error / Caption связаны через aria-describedby, required и invalid доступны программно. one-time-code autocomplete используется только для первой ячейки Type=code.`,
  checklist: [
    'Type=code поддерживает 4, 5 и 6 ячеек.',
    'Type=phone получает статичный текст, количество ячеек и группировку из template.',
    'Каждый # в template создает одну вводимую ячейку; последовательности # образуют группы.',
    'Type=phone всегда использует Small 48; переданный Medium не применяется.',
    'В Phone внутри группы используется space-4, между группами — space-12.',
    'Ввод принимает только цифры и корректно распределяет Paste через границы групп.',
    'В Type=code mask=true показывает новую цифру открыто и заменяет ее на * через maskDelay.',
    'maskDelay можно изменить; значение 0 маскирует новую цифру сразу.',
    'Paste в mask-сценарии сохраняет цифровое value и использует ту же задержку маскирования.',
    'Маскирование не меняет цифровое value / hidden input и не применяется к Type=phone.',
    'После ввода фокус переходит вперед, Backspace возвращает назад.',
    'Controlled и uncontrolled value работают одинаково.',
    'Skeleton покрывает Empty / Filled для Code Medium, Code Small и Phone Small.',
    'В Phone Skeleton сохраняет геометрию template: статичные части и заполненные ячейки.',
    'Error / Disabled / Skeleton сохраняют геометрию Figma.',
    'Medium и Small для Code не меняют типографику на мобильных.',
  ],
});
const priceInput = componentDoc({
  purpose: `**PriceInput** — специализированный Input для ввода денежной суммы. Используйте, когда значение нужно форматировать как цену с группировкой разрядов и дробной частью.`,
  anatomy: `Компонент переиспользует Input: Label → поле → значение с InlineSuffix валюты → Clear → Caption / Error / Counter. Валюта идет сразу после введенного числа и не занимает слот Sum.`,
  api: `- \`value / defaultValue\` — нормализованная строка без разделителей тысяч, с запятой перед дробной частью;
- \`onValueChange(value)\` — нормализованное значение;
- \`currency\` — ISO-код валюты или готовый символ/текст; ISO-код преобразуется в отображаемый символ через Intl.NumberFormat, по умолчанию ₽;
- \`min / max\` — необязательные границы числового диапазона; можно передать обе, только одну или не задавать диапазон вовсе;
- \`decimalSeparator\` — разделитель дробной части, который подставляется в стандартный текст ошибки формата;\n- \`formatErrorText\` — полностью переопределяет стандартный текст ошибки недопустимого формата;
- \`maxLength\` — независимое ограничение количества цифр. Оно не вычисляется из \`max\` и может использоваться без числового диапазона;
- \`counter=true\` считает только цифры: с \`maxLength\` показывает «N / maxLength», без него — только N. ReactNode в \`counter\` отображается без автоматического пересчета;
- остальные field props наследуются от Input.`,
  variants: `Размеры, Focus, Hover, Error, Disabled и Skeleton полностью наследуются от Input. Заполненное значение показывает Clear и символ валюты.`,
  geometry: `Высота и padding совпадают с Input Medium / Small. Разряды разделяются неразрывными пробелами, дробная часть — запятой. Символ валюты отображается через InlineSuffix с отступом space-4 и визуально продолжает строку значения.`,
  behavior: `При ручном вводе разрешены цифры и один десятичный разделитель; после него — не более двух цифр. Точка технически принимается и нормализуется внутренней логикой компонента. Недопустимый символ не попадает в значение и временно включает стандартную ошибку формата «Можно ввести только цифры и "{separator}"», где separator берется из decimalSeparator. Ошибка формата снимается при следующем валидном вводе, Clear или потере фокуса; range- и внешняя валидация при blur не сбрасываются. Для другой локали или сценария текст можно полностью переопределить через formatErrorText. Если передан min и/или max, непустое завершенное число проверяется только по этим границам; без min/max range-валидации нет. maxLength ограничивает только количество цифр и не зависит от range. Пустое значение и ввод, заканчивающийся запятой, не считаются ошибкой диапазона. ISO-код currency преобразуется в символ и используется одинаково в InlineSuffix, range-error и Paste. Paste принимает распространенные денежные форматы, переданный ISO-код или его символ и нормализует их. Clear сбрасывает значение и форматную ошибку.`,
  responsive: `Компонент использует адаптив Input и не уменьшает типографику на мобильных. Для экранной клавиатуры сохраняется inputMode=decimal. Pattern допускает цифры, запятую и пробельное форматирование разрядов; ручной ввод пробела при этом остается недопустимым. Форматирование не должно создавать horizontal overflow.`,
  accessibility: `Используется один нативный textbox с inputMode=decimal. Символ валюты не меняет вводимое значение формы; при наличии name отправляется нормализованная строка через hidden input. Error и Caption наследуют aria-связи Input.`,
  checklist: [
    'Тысячи форматируются неразрывными пробелами.',
    'При ручном вводе допускаются цифры и запятая; точка нормализуется в запятую.',
    'Невалидный символ не меняет значение и включает временную ошибку формата; при Blur она снимается.',
    'Переданные min/max валидируют числовой диапазон независимо от maxLength.',
    'Без min/max компонент не включает range-валидацию.',
    'Допустимая сумма снимает ошибку диапазона; пустое значение остается для отдельной Required-валидации.',
    'После запятой сохраняется не более двух цифр.',
    'ISO-код валюты преобразуется в отображаемый символ; готовый символ или текст сохраняется как есть.',
    'Paste принимает как переданный ISO-код валюты, так и отображаемый символ.',
    'Символ валюты идет сразу после значения и не использует Sum.',
    'maxLength ограничивает количество цифр независимо от max.',
    'Counter считает только цифры; при наличии maxLength показывает текущий счет относительно лимита.',
    'Clear очищает и видимое, и нормализованное значение.',
    'Focus / Error / Disabled / Skeleton совпадают с Input.',
  ],
});
const phoneInput = componentDoc({
  purpose: `**PhoneInput** — специализированное поле одного телефонного номера на общей основе Input. Поддерживает российский и международный режимы и определяет режим по введенному полному номеру.`,
  anatomy: `Input с selector типа номера слева, редактируемым значением и общей системой Label / Description / Caption / Error. Leading/Trailing управляются самим компонентом и не переопределяются как у обычного Input.`,
  api: `- \`phoneType\`: russian / international;
- \`value / defaultValue\` — нормализованное значение: + и цифры;
- \`onValueChange\` — нормализованное значение;
- \`onPhoneTypeChange\` — смена режима;
- \`open / defaultOpen / onOpenChange\` — Menu типа;
- \`placement / menuMaxHeight\` — popup;
- Required/Error/Disabled/Skeleton наследуют общую модель Input;
- clearable / onClear и пользовательские leading/trailing slots намеренно не входят в API PhoneInput.`,
  variants: `Russian использует формат +7 (xxx) xxx-xx-xx. International хранит и показывает + и введенные цифры без российской маски. В пустом Russian визуально показывается синтетический +7, в пустом International — +; эти префиксы не входят в value до фактического ввода.`,
  behavior: `Ввод и Paste нормализуют значение одинаково. Полный российский номер переводится в Russian и нормализуется к +7, иностранный — в International. Backspace/Delete в Russian удаляют национальные цифры, не застревая на скобках и дефисах; явное удаление 7 из +7 переводит ввод в International. Selector позволяет сменить режим вручную. Skeleton скрывает selector и синтетический телефонный префикс.`,
  responsive: `Поле сохраняет типографику Input, занимает ширину родителя и не выходит за контейнер. Дополнительный padding под синтетический +7 / + входит в ширину input, поэтому пустые состояния не создают horizontal overflow. Skeleton повторяет геометрию поля без selector и телефонного префикса.`,
  accessibility: `Selector — отдельная button с aria-haspopup=listbox и aria-expanded. Menu выбора типа доступно с клавиатуры и возвращает фокус selector после выбора. Required и validation Error связаны с textbox через общую ARIA-модель Input. Skeleton не оставляет интерактивный selector в DOM.`,
  checklist: [
    'Во внешнем value нет пробелов, скобок и дефисов.',
    'Российский номер форматируется после paste.',
    'International не получает российскую маску.',
    'Синтетический +7 / + не входит в пустое value.',
    'Skeleton не показывает selector и синтетический телефонный префикс.',
    'Пустые Russian / International не создают horizontal overflow.',
    'Menu остается внутри viewport.',
  ],
});

const selectionGeometry = `| Элемент | Размеры |
| --- | --- |
| Checkbox / Radio | 24 px, внутренняя фигура 20 px |
| State layer | 32 px, radius-full |
| Checkbox | radius-small, border-small, icon 20 px |
| Radio | radius-full, внутренний круг 12 px |
| Switch | Track 36 × 20; Handle 12 / 16 |
| Control → Text | space-16 |
| Label | Subtitle 16/24 |
| Description | Caption 12/16, gap 4 px |`;

const checkbox = componentDoc({
  purpose: `**Checkbox** — независимый выбор boolean-значения. Поддерживает Indeterminate для частично выбранного набора.`,
  anatomy: `Control может использоваться без текста или с Label/Description через тот же API. Error заменяет Description.`,
  api: `Checkbox — основной публичный компонент. CheckboxControl и CheckboxOption — совместимые алиасы того же SelectionControlProps без отдельной реализации.`,
  variants: `Default/Hover/Focused/Pressed/Disabled, Selected/Unselected, Indeterminate и Error используют семантические state-layer/background/border tokens. Disabled использует -disabled значения.`,
  geometry: selectionGeometry,
  behavior: `Клик по всей строке с Label переключает значение. Tab фокусирует Checkbox, Space переключает; Enter не переключает.`,
  responsive: `Label/Description переносятся, Control сохраняет размер. Label 16/24 не уменьшается на мобильных.`,
  accessibility: `Нативный checkbox. Control без Label требует aria-label. Description/Error связываются через aria-describedby; Indeterminate объявляется как mixed.`,
  checklist: ['Control/Option используют одинаковые состояния.','Disabled блокирует всю строку.','Длинный Label не сжимает Control.','Error и Description не показываются одновременно.','Space переключает, Enter — нет.'],
});

const radio = componentDoc({
  purpose: `**Radio** — выбор одного значения внутри общей RadioGroup.`,
  anatomy: `Control может использоваться без текста или с Label/Description через тот же API. Error заменяет Description.`,
  api: `Radio — основной публичный компонент. RadioControl и RadioOption — совместимые алиасы того же SelectionControlProps.`,
  variants: `Default/Hover/Focused/Pressed/Disabled, Selected/Unselected и Error используют семантические state-layer/background/border tokens.`,
  geometry: selectionGeometry,
  behavior: `Tab входит в radio-набор, Arrow keys перемещают выбор, Space выбирает активный вариант.`,
  responsive: `Label/Description переносятся, Control сохраняет размер. Label 16/24 не уменьшается на мобильных.`,
  accessibility: `Нативный radio; связанные варианты объединяются общим name. Control без Label требует aria-label; Description/Error — aria-describedby.`,
  checklist: ['Control/Option используют одинаковые состояния.','В группе выбран максимум один вариант.','Disabled пропускается клавиатурой.','Длинный Label не сжимает Control.','Arrow keys работают внутри группы.'],
});

const switchControl = componentDoc({
  purpose: `**Switch** — немедленное включение или выключение boolean-настройки.`,
  anatomy: `В SwitchOption Label расположен слева, Switch справа. Description/Error относятся к текстовой части; Error заменяет Description.`,
  api: `Switch — основной публичный компонент. SwitchControl и SwitchOption — совместимые алиасы того же SelectionControlProps.`,
  variants: `Off/On + Default/Hover/Focused/Pressed/Disabled/Error используют семантические tokens. Track Off — base-tertiary, On — primary-default; Handle использует base-default и disabled-варианты.`,
  geometry: selectionGeometry,
  behavior: `Клик по строке переключает значение. Tab фокусирует Switch, Space и Enter переключают.`,
  responsive: `Label/Description переносятся, Switch сохраняет размер и остается справа. Label 16/24 не уменьшается на мобильных.`,
  accessibility: `Используется role=switch с программно доступным checked-state. Control без Label требует aria-label; Description/Error связываются через aria-describedby.`,
  checklist: ['Off/On используют правильные tokens.','Disabled блокирует строку.','Label переносится без сжатия Switch.','Space и Enter переключают.','Error остается доступным текстом.'],
});

function selectionGroup(kind: string, single: boolean) {
  return componentDoc({
    purpose: `**${kind}Group** объединяет связанные ${kind}Option и управляет групповым Label/Description/Error и layout.`,
    anatomy: `Group Label/Description → список options → Group Error. Индивидуальный Error option остается внутри строки и не подменяет Group Error.`,
    api: `Группа поддерживает controlled/uncontrolled value, disabled, direction и Position Up/Left. Дочерние options сохраняют собственные props.`,
    variants: `Row/Column меняют layout. Disabled группы блокирует дочерние controls. Group Error и option Error независимы.`,
    geometry: `Gap от заголовка до options, между строками и до Group Error — space-16. В Row между options — space-24. Position Left: Label 116 px, gap space-20.`,
    behavior: single ? 'Выбран максимум один Radio; клавиатурная модель следует нативной radio-группе.' : 'Options меняются независимо и группа сообщает актуальное значение родителю.',
    responsive: `Row перестраивается в Column на мобильной ширине без сброса выбора. Position Left переходит в заголовок сверху.`,
    accessibility: `Группа имеет доступное имя и связывает Group Error с набором controls. Дочерние элементы сохраняют нативную семантику ${kind}.`,
    checklist: ['Group Error не заменяет option Error.','Responsive не сбрасывает выбор.','Disabled группы блокирует options.','Label группы остается доступным именем.'],
  });
}

function linkDoc(button: boolean) {
  return componentDoc({
    purpose: button
      ? '**ButtonLink** — текстовое локальное действие. Для перехода используйте Link, для основного действия — Button.'
      : '**Link** — текстовая ссылка для перехода на страницу, документ или якорь. Для локального действия используйте ButtonLink.',
    anatomy: `Text + опциональные Leading/Trailing Icon. Decoration применяется только к тексту.`,
    api: `- \`size\`: small / medium / large / giant;
- \`color\`: base / primary / accent / neutral / inverse;
- \`decoration\`: solid / dashed / dotted / null;
- \`typography\`: fixed / inherit;
- Leading/Trailing Icon, Disabled и Skeleton.`,
    variants: `Hover/Pressed/Disabled используют соответствующие semantic tokens; Focused сохраняет базовые цвета и добавляет внешнюю border-large.`,
    geometry: `| Size | Text | Icon |
| --- | --- | --- |
| Small | Caption Base | 16 |
| Medium | Body Base | 20 |
| Large | Subtitle Base | 24 |
| Giant | Subtitle Strong | 28 |

Gap — space-8. Decoration: border-small с offset space-2. Focus не меняет layout-размер.`,
    behavior: button
      ? 'ButtonLink рендерится нативным button, поддерживает Enter/Space и по умолчанию type=button.'
      : 'Link рендерится нативной ссылкой. Disabled убирает href, ставит aria-disabled и исключает ссылку из Tab.',
    responsive: `fixed сохраняет size. \`typography="inherit"\` наследует font/size/line-height окружающего текста, включая mobile-стили; Icons масштабируются до 1em.`,
    accessibility: button
      ? 'ButtonLink сохраняет button-семантику; Disabled использует нативный disabled.'
      : 'Link активируется Enter и должен иметь понятное название перехода.',
    checklist: ['Размеры/цвета используют правильные tokens.','Decoration не затрагивает Icon.','Focus не сдвигает layout.','typography=inherit совпадает с абзацем.','Disabled не активируется.'],
  });
}

const buttonToggle = componentDoc({
  purpose: `**ButtonToggle** — сегментированный переключатель одного обязательного значения. Используйте для двух-трех равнозначных вариантов.`,
  anatomy: `Container + 2–3 сегмента Button + Divider только между двумя неактивными соседями.`,
  api: `\`options\` — уникальные value/label, опциональные iconLeft и disabled; \`value / defaultValue / onValueChange\` — controlled/uncontrolled выбор; \`color\`: primary/base/inverse; \`size\`: small/medium; \`disabled\`, \`isLoading\`, \`name\` формы.`,
  variants: `В рабочей группе выбирается одно значение. Skeleton задается isLoading, сохраняет число сегментов и высоту Small/Medium; активный сегмент содержит Skeleton, остальные неинтерактивны. Primary: active Primary / inactive Secondary. Base: active Secondary / inactive Base. Inverse: active Inverse / inactive Secondary.`,
  geometry: `Small 32 px, Medium 40 px наследуют Button. Внешняя border-small, radius-middle.`,
  behavior: `Arrow keys и Home/End переключают доступные сегменты, Disabled пропускаются. Повторная активация выбранного сегмента не снимает выбор.`,
  responsive: `Компонент остается в одну строку. Если текстовые варианты не помещаются, автоматически используется Select с теми же значениями, выбором и disabled-состояниями. Измеряется ширина контейнера, а не только viewport. При восстановлении ширины возвращается ButtonToggle. Для произвольных ReactNode-label автоматический Select не поддерживается.`,
  accessibility: `Container role=radiogroup, segments role=radio + aria-checked. Tab входит на выбранный доступный сегмент, а если выбранный disabled — на первый доступный; при полностью отключенной группе Tab ее пропускает. Controlled value не изменяется автоматически.`,
  checklist: ['Передано 2–3 уникальных value.','Выбран один доступный сегмент.','Divider только между неактивными соседями.','Arrow/Home/End меняют выбор и фокус.','Select fallback сохраняет значение при изменении ширины.','Disabled выбранного сегмента не блокирует доступ к остальным.'],
});

const divider = componentDoc({
  purpose: `**Divider** — декоративная линия для визуального разделения блоков, строк и групп.`,
  anatomy: `Одна horizontal или vertical линия без интерактивных частей.`,
  api: `- \`orientation\`: horizontal / vertical;
- \`inset\`: любое неотрицательное число px, по умолчанию 0.`,
  geometry: `Толщина — border-small (1 px), цвет — border-base-tertiary. inset добавляется к границам контента родителя и не дублирует его padding.`,
  responsive: `Divider следует доступной ширине/высоте родителя и автоматически учитывает изменение его padding.`,
  accessibility: `Декоративный компонент скрыт от screen reader и не получает фокус.`,
  checklist: ['inset=0 совпадает с границами контента.','Inset не ограничен Figma-пресетами.','Толщина остается 1 px.','Обе orientation не интерактивны.'],
});

const tooltip = componentDoc({
  purpose: `**Tooltip** — краткое пояснение к Icon, статусу, сокращению или обрезанному тексту. Не используйте для Error, важной информации или интерактивного содержимого.`,
  anatomy: `Portal-поверхность с коротким текстом; Arrow по умолчанию отсутствует.`,
  api: `placement, trigger hover/focus/hover+focus, delayShow 200 ms, delayHide 120 ms и варианты ширины String / Area / Area max.`,
  variants: `String подстраивается под текст, но не превышает 288 px. Area — 216 px, Area max — 288 px; все варианты дополнительно ограничиваются viewport.`,
  geometry: `background-base-inverse, text-base-inverse, Caption Base, padding space-8, radius-small, shadow-m.`,
  behavior: `Hover/focus показывают Tooltip с задержкой. Hover по самому Tooltip сохраняет его. Placement пересчитывается у края viewport и при scroll.`,
  responsive: `Ширина ограничивается viewport; длинные слова переносятся внутри.`,
  accessibility: `Trigger связывается через aria-describedby. Tooltip не перехватывает фокус; Disabled trigger не показывает подсказку.`,
  checklist: ['Все ширины помещаются во viewport.','Hover и keyboard focus показывают Tooltip.','aria-describedby связывает trigger.','Размонтирование удаляет portal/timers.'],
});

const accordion = componentDoc({
  purpose: `**Accordion** показывает и скрывает раздел внутри страницы.`,
  anatomy: `Header — одна кнопка с Title, опциональным Description и Chevron справа. Content содержит произвольные компоненты; Content Divider показывается только внутри открытой панели.`,
  api: `controlled expanded или defaultExpanded, callbacks, size medium/large, Title/Description/children, headingLevel, disabled/state.`,
  variants: `Header: Default transparent, Hover/Pressed background, Focused state layer, Disabled disabled colors. Medium/Large различаются типографикой и spacing.`,
  geometry: `| Параметр | Medium | Large |
| --- | --- | --- |
| Title | Subtitle Strong | H3 Heading |
| Description | Body Base | Body Base |
| Header padding Y / L / R | 16 / 16 / 8 | 24 / 32 / 24 |
| Gap до Chevron | 16 | 24 |
| Gap Title → Description | 4 | 8 |
| ButtonIcon / Icon | 40 / 24 | 40 / 24 |`,
  behavior: `Click по Header, Enter и Space переключают раскрытие. Disabled сохраняет текущее состояние и блокирует переключение.`,
  responsive: `Large на мобильных использует spacing Medium, но H3 сохраняет 20/28. Длинные слова используют overflow-wrap:anywhere.`,
  accessibility: `Header сообщает aria-expanded/aria-controls, hidden Content исключается из Tab. headingLevel выбирается по структуре страницы.`,
  checklist: ['Title переносится, Chevron сохраняет 40 × 40.','Все состояния работают в обоих размерах.','Content Divider скрыт с Content.','Hidden Content не содержит Tab-controls.'],
});

const accordionGroup = componentDoc({
  purpose: `**AccordionGroup** объединяет связанные Accordion и управляет количеством одновременно открытых панелей.`,
  anatomy: `Список Accordion. Group Divider между соседями принадлежит группе; Content Divider — отдельному Accordion.`,
  api: `- \`multiple\`: false / true;
- \`value / defaultValue\` — массив id;
- callbacks изменения;
- \`gap\` — любое неотрицательное число px.`,
  variants: `multiple=false — максимум один открытый раздел; multiple=true — несколько. Полностью закрытая группа допустима в обоих режимах.`,
  geometry: `gap=0 показывает Group Divider, gap>0 скрывает его и задает расстояние между Accordion.`,
  behavior: `В single открытие новой панели закрывает предыдущую; повторная активация открытой панели закрывает ее.`,
  responsive: `Группа наследует адаптив Accordion; gap не меняет размеры Header.`,
  accessibility: `Каждый Accordion сохраняет собственные aria-expanded/aria-controls; группа не добавляет лишнюю интерактивную роль.`,
  checklist: ['Single закрывает предыдущую панель.','Multiple сохраняет остальные.','Group/Content Divider независимы.','Disabled Accordion не меняет состояние.'],
});

const breadcrumbs = componentDoc({
  purpose: `**Breadcrumbs** отражает иерархию текущей страницы, а не историю переходов. Показывается начиная с двух уровней.`,
  anatomy: `Nav → максимум три видимых элемента. Предыдущие уровни — Link Neutral Small, Current — текст с aria-current=page, separators — декоративные Chevron. Если исходная иерархия глубже трех уровней, начало заменяется некликабельным Ellipsis.`,
  api: `Breadcrumbs — основной компонент. Breadcrumb — совместимый алиас без отдельной логики. API: items / aria-label / isLoading / className.`,
  geometry: `Caption Base, gap space-4, Chevron 16 px, icon-base-secondary. Current text-base-default, Ellipsis text-base-secondary.`,
  behavior: `До трех уровней показываются все элементы. При четырех и более уровнях отображаются только Ellipsis + Previous + Current; скрытые ранние уровни не остаются в DOM. Последний уровень не ссылка. Длинный текст сокращается ellipsis, полное название остается в DOM/title. В Loading текст видимых уровней и Chevron-разделители заменяются Skeleton соответствующей геометрии.`,
  responsive: `Количество видимых уровней не зависит от viewport или ширины контейнера: максимум три элемента сохраняется на desktop и mobile. Текст сокращается внутри доступной ширины без уменьшения типографики.`,
  accessibility: `Nav имеет доступное имя, Current — aria-current=page. Ellipsis не ссылка, не кнопка и не получает фокус. Скрытые ранние уровни исключаются из DOM и Tab.`,
  checklist: ['Один уровень скрывает компонент.','До трех уровней показываются полностью.','Четыре и более уровней сворачиваются в Ellipsis + Previous + Current.','Ellipsis не интерактивен.','Current не ссылка.','Loading заменяет текст и разделители на Skeleton.','Длинный текст не создает overflow.'],
});
const tabs = componentDoc({
  purpose: `**Tabs** переключает связанные разделы внутри одной страницы. В каждый момент выбран один Tab.`,
  anatomy: `Tablist + Tabs с Text/Icon/Badge + связанный tabpanel. При overflow появляются navigation arrows.`,
  api: `Tabs управляет items/value/callbacks/keyboard/overflow/tabpanel. Tab — низкоуровневый публичный control с selected/icon/badge/state.`,
  variants: `Text / Icon / Text+Icon; Selected меняет нижнюю линию на Primary. Disabled использует disabled tokens; Hover/Focused/Pressed — state-layer.`,
  geometry: `Высота 48 px, padding Y 12. Text X 16, icon-only X 12. Icon 24 px, Text Body Strong с X padding 8, Badge left 4. Bottom border-middle.`,
  behavior: `Arrow/Home/End перемещают фокус, Enter/Space активируют. Focus не меняет selection. Overflow поддерживает arrows/scroll/swipe и прокручивает selected Tab в видимую область.`,
  responsive: `Высота/типографика сохраняются; при нехватке ширины используется horizontal overflow, а не уменьшение текста.`,
  accessibility: `role=tablist/tab/tabpanel, aria-selected/aria-controls. При входе фокус попадает на selected Tab.`,
  checklist: ['Tabs связаны с tabpanel.','Arrow/Home/End меняют только фокус.','Enter/Space меняют выбор.','Overflow позволяет добраться до каждого Tab.','Disabled пропускается.'],
});

const pagination = componentDoc({
  purpose: `**Pagination** — навигация по страницам с опциональным Counter. ButtonPagination — низкоуровневая специализация Button Small.`,
  anatomy: `Counter + nav с Previous/Next, ButtonPagination и Ellipsis. Skeleton заменяет только отображаемые части.`,
  api: `totalElements, size элементов на странице, page с 1, onChangePage, direction, color, showCounter=true, isLoading. ButtonPagination наследует Button props с фиксированным small size.`,
  variants: `0 элементов скрывает компонент. 1 страница показывает только Counter. 2–4 страницы без arrows, от 5 — Previous/Next. Selected — Primary, остальные Base/Inverse.`,
  geometry: `Button: height/min-width 32, padding Y 8 / X 4, radius-middle, Caption Strong. Counter Body Base. Gap кнопок 4 px, Counter → nav 24 px.`,
  behavior: `Counter from–to из totalElements. Horizontal до 6 номеров, Vertical/узкий контейнер до 4. Первая/последняя/текущая сохраняются, Ellipsis не фокусируется. Previous/Next Disabled на краях.`,
  responsive: `Количество соседних страниц зависит от доступной ширины и фактической ширины чисел; узкий layout ставит Counter сверху без уменьшения шрифта.`,
  accessibility: `Nav имеет имя, текущая кнопка aria-current=page. Tab/Enter/Space нативны. Disabled/Loading не вызывают onChangePage.`,
  checklist: ['Проверены 0, 1, 2–4 и много страниц.','Counter корректен на последней странице.','Нет дублирующих Ellipsis.','Arrows блокируются на краях.','Long Numbers не создают overflow.'],
});

const scrollbar = componentDoc({
  purpose: '**Scrollbar** — единый визуальный вертикальный индикатор для scroll-area компонентов F.Doc. Нативный механизм прокрутки сохраняется, системная полоса скрывается, а Scrollbar отображается overlay и не уменьшает ширину контента.',
  anatomy: 'Track 16 px поверх правого края scroll-area → Thumb 8 px с inset 4 px сверху/снизу. Thumb использует background-base-tertiary и radius-middle.',
  api: '- viewportRef — ref на нативный scroll-container;\n- minThumbSize — минимальная высота Thumb, по умолчанию 32 px.',
  variants: 'Scrollbar отображается только при фактическом overflow. Размер Thumb пропорционален видимой части контента, но не меньше minThumbSize.',
  geometry: 'Track 16 px. Thumb 8 px, расположен по центру Track. Верхний/нижний inset — 4 px. Scrollbar лежит поверх контента и не резервирует место в layout.',
  behavior: 'Wheel, trackpad, keyboard и scrollIntoView работают через нативный scroll-container. Thumb синхронизируется со scrollTop; Thumb можно перетаскивать, клик по Track перемещает viewport.',
  responsive: 'Геометрия Scrollbar не меняется между desktop и mobile.',
  accessibility: 'Scrollbar не создает отдельный Tab-stop: клавиатурная прокрутка остается на исходном scroll-container.',
  checklist: ['Появляется только при overflow.','Не уменьшает ширину контента.','Thumb синхронизирован с нативной прокруткой.','Drag Thumb прокручивает контент.','Menu, Dialog и mobile RangeCalendar используют общий Scrollbar.'],
});

const calendar = componentDoc({
  purpose: '**Calendar** — самостоятельный компонент выбора одной даты, месяца или года. Он не содержит поле ввода и может открываться из Datepicker, кнопки, меню или другого элемента управления.',
  anatomy: 'Container → Header с Selection menu слева и группой Previous / Next справа → область значений → опциональные Buttons. Для Type=date область значений содержит Weekdays и Day grid; для Month / Year — сетку соответствующих значений.',
  api: '- type: date / month / year — определяет итоговое значение;\n- value / defaultValue — выбранная дата, месяц или год в виде Date;\n- visibleMonth / defaultVisibleMonth — отображаемый период;\n- minDate / maxDate / isDateDisabled — доступность значений;\n- showActions — аналог Buttons в Figma;\n- onValueChange / onApply / onCancel;\n- view используется только для управляемого внутреннего уровня навигации.',
  variants: 'Type=date: Days → Month → Year для навигации, итогом остается дата. Type=month: Month → Year, итогом является месяц. Type=year: Year, итогом является год. Month grid содержит 12 месяцев, Year grid — 24 последовательных года в 4 колонках × 6 строках.',
  geometry: 'Container 288 px, radius-small, shadow-m. Header 56 px с padding 12 / 20. Selection menu имеет высоту 32 px и ширину по контенту; arrow-drop-down / up — 24 px. Previous / Next — интерактивная область 32 × 32, иконка 24 px, gap 8. Day — 32 × 32 с внутренним элементом 28 × 28. Buttons — 56 px.',
  behavior: 'Selection menu переключает внутренний уровень выбора. Previous / Next сдвигают дни на месяц, месяцы на год, годы на диапазон из 24 лет. Недоступный соседний период блокирует соответствующую стрелку. При showActions=false итоговый выбор применяется сразу; при showActions=true значение остается временным до «Выбрать», а «Отменить» не применяет его.',
  responsive: 'Отдельной mobile-версии нет. Calendar сохраняет ширину 288 px, размеры ячеек и типографику. Как popover предпочитает положение под вызывающим элементом, при нехватке места делает flip вверх и смещается внутрь viewport по горизонтали.',
  accessibility: 'Selection menu и навигация — отдельные кнопки. Дни и значения Month / Year — интерактивная grid-модель. Disabled-значения недоступны. Для полноценной клавиатурной модели сетка должна использовать один активный элемент и Arrow / Home / End / Page Up / Page Down.',
  checklist: [
    'Type определяет итоговое значение, а не только стартовый view.',
    'Header: Selection menu слева, Previous / Next группой справа.',
    'Selection menu и навигационные иконки имеют размер 24 px.',
    'Year grid содержит 24 года.',
    'Buttons=False применяет итоговый выбор сразу.',
    'Min / max / custom disabled учитываются на Date / Month / Year.',
  ],
});

const rangeCalendar = componentDoc({
  purpose: '**RangeCalendar** — самостоятельный календарь выбора непрерывного периода между двумя датами. Он не зависит от поля Rangepicker.',
  anatomy: 'Desktop: два последовательных месяца 288 + 288, Divider между ними, Previous только у внешнего левого края, Next только у внешнего правого, отдельный Month and Year control у каждого месяца. Mobile: Weekdays сверху и вертикальный Scroll area с последовательностью Month title → Days grid. Buttons располагаются вне Scroll area.',
  api: '- value / defaultValue: { start, end };\n- minDate / maxDate / isDateDisabled;\n- minRange / maxRange — длительность в календарных днях;\n- visibleMonth / defaultVisibleMonth;\n- months: responsive / 1 / 2;\n- showActions;\n- onValueChange / onComplete / onApply / onCancel.',
  variants: 'Range single, start, middle, end и preview существуют независимо от интерактивных состояний Day. Desktop имеет ширину 576 px, mobile — 288 px.',
  geometry: 'Month 288 px, Day 32 × 32. Previous / Next используют иконку 24 px внутри области 32 px. Между desktop-месяцами border-base-tertiary. Mobile Weekdays — 48 px, Scroll area — до 304 px, Month title — 44 px. Container использует shadow-m.',
  behavior: 'Первый выбор задает опорную дату и формирует Range single, если minRange позволяет один день. Второй выбор завершает диапазон и автоматически упорядочивает даты. Новый выбор после готового Range начинает новый период. Preview строится от опорной даты до hover / focus. Потенциальный End блокируется, если период нарушает minRange / maxRange, min / max date или проходит через Disabled date.',
  responsive: 'В responsive-режиме desktop показывает два месяца рядом. На mobile вместо стрелочного одностраничного календаря используется один столбец с вертикально прокручиваемой последовательностью месяцев; Weekdays остаются сверху, Buttons — вне Scroll area. Scroll area использует единый overlay Scrollbar.',
  accessibility: 'Даты остаются кнопками; Disabled date нельзя выбрать. Start / End имеют aria-pressed. Полная модель предусматривает клавиатурную навигацию по датам и возврат фокуса вызывающему элементу после закрытия.',
  checklist: [
    'Desktop показывает два последовательных месяца с Divider.',
    'Previous есть только слева, Next — только справа.',
    'Mobile использует вертикальный scroll нескольких месяцев.',
    'Первый выбор может создать Range single.',
    'Нельзя выбрать Range через Disabled date.',
    'Preview не изменяет Value.',
  ],
});

const datePicker = componentDoc({
  purpose: '**DatePicker** — поле ввода и выбора одной календарной даты. Оно связывает field-модель с самостоятельным Calendar, но Calendar может использоваться отдельно.',
  anatomy: 'Опциональные Label / Required → Container с Placeholder / Input text / Value и отдельной Calendar icon справа → Caption / Error / Counter. В DatePicker нет Leading, Description и Clear Button.',
  api: '- value / defaultValue: Date | null;\n- manualInput — разрешает редактирование с клавиатуры;\n- calendarSelection — показывает Calendar icon и разрешает выбор через Calendar;\n- open / defaultOpen / onOpenChange;\n- minDate / maxDate / isDateDisabled;\n- calendarProps — в том числе showActions для Buttons Calendar;\n- field props: label / required / caption / error / counter / size / disabled / skeleton.',
  variants: 'Small 48 и Medium 56 наследуют геометрию базового поля. Manual input=False делает input readonly, но не Disabled. Calendar selection=False полностью убирает Calendar icon. Оба способа ввода одновременно отключить нельзя.',
  geometry: 'Между Label / Container / Helper — 4 px. Между текстом и Calendar icon — 16 px. Calendar icon: glyph 24 × 24 внутри отдельной интерактивной области 32 × 32. Container radius-middle.',
  behavior: 'Ручной ввод использует фиксированный формат ДД.ММ.ГГГГ и placeholder __.__.____; фокус или клик по текстовому полю не открывает Calendar. Calendar открывается только отдельной иконкой. Базовый сценарий использует Calendar Buttons=False: выбор дня сразу обновляет Value и закрывает popup. При Buttons=True выбор остается draft до подтверждения. Пока popup открыт, Container сохраняет Focused.',
  responsive: 'Отдельной mobile-версии нет: поле не меняет состав, а Calendar остается popover и не превращается в Dialog / Bottom sheet. Popup привязан к Container поля, а Label / Caption / Error не влияют на его координату.',
  accessibility: 'Field и Calendar icon — разные Tab-stop. Иконка использует aria-haspopup=dialog, aria-expanded и aria-controls. Manual input=False использует readonly. После закрытия с клавиатуры фокус возвращается на Calendar icon.',
  checklist: [
    'Calendar icon — 24 px внутри 32 px.',
    'Calendar открывается только через Calendar icon.',
    'Default Calendar работает без Buttons и применяет дату сразу.',
    'Manual input и Calendar selection можно настраивать независимо.',
    'Открытый Calendar сохраняет Focused-состояние field.',
    'Маска ручного ввода остается __.__.____.',
  ],
});

const rangePicker = componentDoc({
  purpose: '**RangePicker** — поле ввода и выбора периода между двумя календарными датами. Field и самостоятельный RangeCalendar работают с одним значением { start, end }.',
  anatomy: 'Label / Required → один Container со Start и End, разделенными « — », и отдельной Calendar icon → Caption / Error. RangeCalendar открывается только через Calendar icon.',
  api: '- value / defaultValue: { start, end };\n- manualInput / calendarSelection;\n- minDate / maxDate / isDateDisabled;\n- minRange / maxRange;\n- open / defaultOpen / onOpenChange;\n- calendarProps — в том числе showActions;\n- field props label / required / caption / error / size / disabled / skeleton.',
  variants: 'Small / Medium наследуют field-геометрию. Manual input=False использует readonly. Calendar selection=False скрывает Calendar icon. Однодневный период хранится как start = end.',
  geometry: 'Calendar icon — glyph 24 px в интерактивной области 32 px, gap до текста 16 px. Field сохраняет единую строку периода. Popup использует RangeCalendar: 576 px desktop и 288 px mobile.',
  behavior: 'Ручной ввод идет последовательно Start → End по маске __.__.____ — __.__.____. RangeCalendar учитывает те же min/max/disabled/minRange/maxRange. При Buttons=True изменения остаются draft до Apply; при Buttons=False полный выбранный Range применяется сразу, а валидный Range single может сохраниться при закрытии после первого выбора.',
  responsive: 'Field не меняет структуру. Popup привязан к Container поля, а Helper не участвует в позиционировании. На mobile RangeCalendar показывает вертикальный scroll месяцев под общими Weekdays, а не один месяц с переключателями.',
  accessibility: 'Field и Calendar icon — отдельные Tab-stop. Иконка имеет доступное имя и aria-haspopup / expanded / controls. Esc закрывает popup, после клавиатурного закрытия фокус возвращается на Calendar icon.',
  checklist: [
    'Start и End находятся в одном Container.',
    'Calendar icon — 24 px внутри 32 px.',
    'Min / max / disabled / minRange / maxRange одинаковы для field и Calendar.',
    'Desktop RangeCalendar — два месяца; mobile — вертикальный scroll.',
    'Buttons=True не применяет draft до подтверждения.',
    'Range через Disabled date не допускается.',
  ],
});

const docs: Record<string, string> = {
  Autocomplete: autocomplete,
  AsyncAutocomplete: asyncAutocomplete,
  AsyncMultiselect: asyncMultiselect,
  Highlight: highlight,
  Icon: icon,
  InfoBlock: infoBlock,
  Multiselect: multiselect,
  CodeInput: codeInput,
  PriceInput: priceInput,
  PhoneInput: phoneInput,
  Checkbox: checkbox,
  Radio: radio,
  Switch: switchControl,
  CheckboxGroup: selectionGroup('Checkbox', false),
  RadioGroup: selectionGroup('Radio', true),
  SwitchGroup: selectionGroup('Switch', false),
  Link: linkDoc(false),
  ButtonLink: linkDoc(true),
  ButtonToggle: buttonToggle,
  Divider: divider,
  Scrollbar: scrollbar,
  Tooltip: tooltip,
  Accordion: accordion,
  AccordionGroup: accordionGroup,
  Breadcrumbs: breadcrumbs,
  Tabs: tabs,
  Pagination: pagination,
  Calendar: calendar,
  RangeCalendar: rangeCalendar,
  DatePicker: datePicker,
  RangePicker: rangePicker,
};

export function componentDocs(name: string) {
  return docs[name];
}
