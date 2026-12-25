export default {
  "terminal.punctuation.toggle":
    "Временно переключить преобразование китайской пунктуации",
  "terminal.punctuation.on": "Пунктуация: включено",
  "terminal.punctuation.off": "Пунктуация: выключено",
  "terminal.punctuation.enable":
    "Включить преобразование китайской пунктуации для этого терминала до его закрытия. Сохранённая настройка не изменится.",
  "terminal.punctuation.disable":
    "Выключить преобразование китайской пунктуации для этого терминала до его закрытия. Сохранённая настройка не изменится.",
  "terminal.regions.area": "Область терминала",
  "terminal.search.label": "Поиск в истории терминала",
  "terminal.search.placeholder": "Поиск в истории терминала…",
  "terminal.search.close": "Закрыть поиск",
  "terminal.actions.copySelection": "Копировать выделенное",
  "terminal.actions.paste": "Вставить",
  "terminal.actions.find": "Найти в терминале",
  "terminal.actions.scrollToBottom": "Прокрутить вниз",
  "terminal.actions.openLink": "Открыть ссылку",
  "terminal.titles.local": "Локальный терминал",
  "terminal.snapshot.header": "\r\n[Снимок всего экрана перед отключением]\r\n",
  "terminal.auth.title": "Аутентификация SSH",
  "terminal.auth.passwordTitle": "Пароль SSH",
  "terminal.auth.passwordHint":
    "Пароль используется только для этого подключения и не сохраняется автоматически.",
  "terminal.auth.passwordRetryHint":
    "Предыдущий пароль не подошёл. Введите его ещё раз.",
  "terminal.auth.passwordLabel": "Пароль",
  "terminal.auth.privateKeyPassphraseTitle": "Парольная фраза закрытого ключа",
  "terminal.auth.privateKeyPassphraseHint":
    "Введите парольную фразу для расшифровки выбранного закрытого ключа. Она используется только для этого подключения.",
  "terminal.auth.privateKeyPassphraseRetryHint":
    "Не удалось расшифровать закрытый ключ. Проверьте парольную фразу и формат файла.",
  "terminal.auth.privateKeyPassphraseLabel": "Парольная фраза закрытого ключа",
  "terminal.auth.timeout": "Истекло время ожидания аутентификации.",
  "terminal.snapshot.truncated": "[Снимок всего экрана обрезан до 1 МиБ]",
  "terminal.errors.unsentInput":
    "{error}; неотправленный ввод не будет отправлен повторно автоматически.",
  "terminal.actions.closeNamed": "Закрыть терминал {name}",
  "terminal.errors.fontLoad":
    "Не удалось загрузить шрифт терминала. Примените настройки повторно или перезапустите приложение.",
  "terminal.state.created": "Готов к подключению",
  "terminal.paste.tooLarge": "За одну вставку можно передать не более 64 КиБ.",
  "terminal.actions.cancelConnection": "Отменить подключение",
  "terminal.state.startingLocal": "Запуск локального терминала",
  "terminal.titles.command": "Команда",
  "terminal.state.commandFinished":
    "Команда завершена. Чтобы запустить её снова, используйте контекстное меню.",
  "terminal.auth.answerTooLong": "Ответ не должен превышать 16 384 символа",
  "terminal.paste.broadcastDescription":
    "Вставить {lines} строк в терминалы: {count}",
  "terminal.paste.currentDescription": "Вставить {lines} строк в этот терминал",
  "terminal.state.closed": "Подключение закрыто",
  "terminal.state.disconnected": "Отключено",
  "terminal.state.connected": "Подключено",
  "terminal.state.startingSsh": "Установка SSH-подключения",
  "terminal.state.startingTelnet":
    "Установка подключения Telnet (без шифрования)",
  "terminal.state.opening": "Открытие терминала",
  "terminal.paste.warning":
    "Переводы строк могут немедленно выполнить команды на удалённом сервере. Перед продолжением проверьте всё содержимое.",
  "terminal.search.history": "Поиск в истории терминала",
  "terminal.actions.disconnect": "Отключиться",
  "terminal.errors.outputRead":
    "Не удалось прочитать вывод терминала. Переподключитесь, чтобы продолжить.",
  "terminal.errors.sessionClosing":
    "Предыдущее подключение ещё закрывается. Повторите попытку чуть позже.",
  "terminal.errors.inputUnavailable":
    "Не удалось отправить ввод. Переподключитесь, чтобы продолжить.",
  "terminal.state.closing": "Отключение",
  "terminal.state.unavailable": "Подключение устанавливается или уже завершено",
  "terminal.paste.confirmMultiline": "Подтвердите вставку нескольких строк",
  "terminal.paste.confirmBroadcast":
    "Отправить ввод в терминалы: {targetCount}",
  "terminal.paste.confirmCurrent": "Вставить в этот терминал",
  "terminal.state.awaitingHostKey": "Ожидание проверки ключа хоста",
  "terminal.state.awaitingAuth": "Ожидание аутентификации",
  "terminal.titles.terminal": "Терминал",
  "terminal.errors.outputPending":
    "Терминал ещё обрабатывает вывод. Повторите попытку чуть позже. История сохранена.",
  "terminal.errors.outputFailure":
    "Вывод терминала был прерван. Переподключитесь, чтобы продолжить.",
  "terminal.errors.tcpConnectFailed":
    "Не удалось подключиться к хосту и порту.",
  "terminal.form.theme": "Цветовая схема терминала",
  "terminal.accessibility.title": "Терминал: {name}",
  "terminal.state.authenticating": "Аутентификация",
  "terminal.theme.hostDefault":
    "Использовать цветовую схему сервера / по умолчанию",
  "terminal.paste.queueFull":
    "Ввод занят. Подождите немного перед следующей вставкой.",
  "terminal.state.connecting": "Подключение",
  "terminal.state.failed": "Не удалось подключиться",
  "terminal.state.ended": "Подключение завершено",
  "terminal.auth.target": "Подключение к: {targetTitle}",
  "terminal.state.incompleteOutput":
    "Подключение завершено. Последняя часть вывода может быть неполной.",
  "terminal.actions.reopenLocal":
    "Повторное открытие локального терминала. История терминала сохранена.",
  "terminal.actions.rerun": "Запустить снова",
  "terminal.actions.reconnect": "Переподключиться",
  "terminal.actions.reconnectWithHistory":
    "Повторное подключение. История терминала сохранена.",
  "terminal.exit.signal": " (сигнал {exitSignal})",
  "terminal.exit.code": " (код завершения {exitCode})",
} as const;
