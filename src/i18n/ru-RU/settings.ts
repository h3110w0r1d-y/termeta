export default {
  "settings.terminal.convertChinesePunctuation":
    "Преобразовывать китайскую пунктуацию в английскую при вводе",
  "settings.terminal.convertChinesePunctuationHint":
    "Преобразовывать китайские знаки препинания, вводимые в терминале или подтверждаемые методом ввода. Вставленный текст не изменяется. Настройку можно временно переопределить для текущего терминала в нижней строке состояния; после закрытия терминала действует это значение.",
  "settings.general.hostSortMode": "Порядок сортировки серверов",
  "settings.hostSort.recent": "Сначала недавно использованные",
  "settings.hostSort.manual": "Вручную",
  "settings.hostSort.description":
    "При сортировке по времени использования серверы можно перетаскивать между группами, но нельзя менять их порядок. При возврате к ручной сортировке восстановится прежний порядок.",
  "settings.general.sftpPosition": "Расположение SFTP",
  "settings.sftpPosition.left": "Слева",
  "settings.sftpPosition.right": "Справа",
  "settings.language.system": "Как в системе",
  "settings.actions.open": "Открыть настройки",
  "settings.detection.enabled":
    "Определять операционную систему при подключении по SSH",
  "settings.detection.description":
    "Автоматически выбирать значки ОС для сохранённых SSH-серверов. Значки, выбранные вручную, имеют приоритет. При отключении этой функции уже полученные результаты сохраняются.",
  "settings.title": "Настройки",
  "settings.windowTitle": "Настройки Termeta",
  "settings.sections.general": "Общие",
  "settings.general.tabPosition": "Расположение панели вкладок",
  "settings.general.tabDoubleClick": "Двойной щелчок по вкладке",
  "settings.general.tabDoubleClickAction":
    "Действие при двойном щелчке по вкладке",
  "settings.general.accentColor": "Акцентный цвет",
  "settings.terminal.font": "Шрифт терминала",
  "settings.terminal.fontSize": "Размер шрифта",
  "settings.terminal.scrollback": "Количество строк истории прокрутки",
  "settings.terminal.rightClickAction":
    "Действие по щелчку правой кнопкой в терминале",
  "settings.terminal.middleClickAction":
    "Действие по щелчку средней кнопкой в терминале",
  "settings.mouseAction.none": "Ничего не делать",
  "settings.sections.systemDetection": "Определение системы по SSH",
  "settings.sections.search": "Поиск",
  "settings.sections.security": "Безопасность",
  "settings.sections.backup": "Резервное копирование / восстановление",
  "settings.sections.shortcuts": "Сочетания клавиш",
  "settings.tabPosition.top": "Сверху",
  "settings.tabPosition.left": "Слева",
  "settings.security.confirmClose":
    "Подтверждать закрытие терминала, в котором может выполняться команда",
  "settings.security.confirmMultilinePaste":
    "Подтверждать вставку нескольких строк",
  "settings.validation.accentColor": "Введите HEX-цвет из 6 цифр",
  "settings.validation.fontSize": "Размер шрифта должен быть от 10 до 32",
  "settings.doubleClick.none": "Ничего не делать",
  "settings.doubleClick.close": "Закрыть вкладку",
  "settings.validation.terminalRange":
    "Размер шрифта должен быть от 10 до 32, а история прокрутки — от 1 000 до 50 000 строк",
  "settings.validation.invalid":
    "Настройки некорректны. Проверьте введённые значения",
  "settings.search.pinyin": "Нечёткий поиск по пиньиню",
  "settings.search.address": "Адрес",
  "settings.general.language": "Язык",
  "settings.languages.zhCN": "简体中文",
  "settings.languages.zhTW": "繁體中文",
  "settings.languages.jaJP": "日本語",
  "settings.languages.koKR": "한국어",
  "settings.languages.ruRU": "Русский",
} as const;
