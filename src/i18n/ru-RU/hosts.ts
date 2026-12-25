export default {
  "hosts.errors.invalidConfiguration":
    "Сохранённая конфигурация подключения некорректна; её нельзя прочитать или изменить.",
  "hosts.batch.title": "Подключение к нескольким серверам",
  "hosts.batch.confirm":
    "Подключиться ко всем серверам ({count}) в группе «{groupName}», включая вложенные группы?",
  "hosts.batch.separateTabs": "Открыть в отдельных вкладках",
  "hosts.batch.workspace": "Открыть в группе вкладок",
  "hosts.auth.password": "Пароль",
  "hosts.auth.publicKey": "Открытый ключ",
  "hosts.startup.shell": "Интерактивная оболочка",
  "hosts.startup.command": "Выполнить команду",
  "hosts.validation.privateKeyRequired": "Выберите закрытый ключ",
  "hosts.groups.ungrouped": "Без группы",
  "hosts.form.address": "Адрес сервера",
  "hosts.form.icon": "Значок",
  "hosts.form.startupMode": "Режим запуска",
  "hosts.form.startupCommand": "Команда при запуске",
  "hosts.form.authentication": "Аутентификация",
  "hosts.form.privateKeyCredential": "Учётные данные закрытого ключа",
  "hosts.form.privateKeyHint":
    "Выберите сохранённый закрытый ключ или нажмите «Новые учётные данные», чтобы создать запись",
  "hosts.actions.quickConnect": "Быстрое подключение",
  "hosts.actions.newCredentialOption": "+ Новые учётные данные",
  "hosts.actions.edit": "Изменить сервер",
  "hosts.actions.new": "Новый сервер",
  "hosts.form.namePlaceholder": "Например: Production · Шанхай",
  "hosts.form.iconLabel": "Значок сервера",
  "hosts.form.passwordCredential": "Учётные данные пароля",
  "hosts.form.password": "Пароль сервера (необязательно)",
  "hosts.form.passwordHint":
    "Безопасно сохраняется вместе с сервером; оставьте поле пустым, чтобы вводить пароль при подключении",
  "hosts.form.commandPlaceholder": "Например: /usr/bin/btop или docker stats",
  "hosts.form.theme": "Цветовая схема сервера",
  "hosts.form.tagsPlaceholder": "Production, Linux",
  "hosts.actions.retryTheme": "Повторить сохранение цветовой схемы",
  "hosts.actions.save": "Сохранить сервер",
  "hosts.errors.sidebarSave":
    "Не удалось сохранить настройки боковой панели: {value1}",
  "hosts.errors.expansionSave":
    "Не удалось сохранить состояние раскрытых групп: {value1}",
  "hosts.filters.all": "Все серверы",
  "hosts.groups.topLevel": "Верхний уровень",
  "hosts.groups.newChild": "Новая вложенная группа",
  "hosts.groups.create": "Создать группу",
  "hosts.groups.editParent": "Изменить группу / родительскую группу",
  "hosts.groups.deleteMenu": "Удалить группу…",
  "hosts.groups.topLevelDestination":
    "Верхний уровень (серверы останутся без группы)",
  "hosts.groups.name": "Название группы",
  "hosts.groups.confirmDeleteAll":
    "Безвозвратно удалить «{name}», её вложенные группы ({groups}) и серверы ({hosts})? Пароли серверов также будут удалены. Это действие нельзя отменить. Существующие сеансы и общие учётные данные сохранятся.",
  "hosts.groups.refreshAfterDeleteFailed":
    "Группа удалена, но обновить список не удалось: {value1}. Обновите список, чтобы продолжить.",
  "hosts.groups.title": "Группы серверов",
  "hosts.groups.new": "Новая группа",
  "hosts.groups.showHosts": "Показать серверы",
  "hosts.groups.showHostsInSidebar": "Показывать серверы на боковой панели",
  "hosts.groups.edit": "Изменить группу",
  "hosts.groups.parent": "Родительская группа",
  "hosts.groups.delete": "Удалить группу",
  "hosts.groups.deletePrompt":
    "Выберите, что сделать с содержимым группы «{name}»:",
  "hosts.groups.keepContents":
    "Сохранить серверы и вложенные группы, переместив их в родительскую группу",
  "hosts.groups.moveContentsDescription":
    "Переместить {direct} серверов напрямую и все вложенные группы в {parent}. Содержимое вложенных групп останется вместе.",
  "hosts.groups.deleteContents": "Удалить все вложенные группы и серверы",
  "hosts.groups.deleteContentsDescription":
    "Будут удалены все вложенные группы ({groups}) и все серверы ({hosts}) в самой группе и её подгруппах. Потребуется дополнительное подтверждение.",
  "hosts.groups.deleteAndMove": "Удалить группу и переместить содержимое",
  "hosts.search.limit":
    "Показаны первые 100 из {count} серверов. Уточните запрос.",
  "hosts.search.placeholder": "Поиск по всем серверам…",
  "hosts.search.label": "Поиск по всем серверам",
  "hosts.search.noResults": "Серверы не найдены",
  "hosts.search.hint": "Начните вводить текст для поиска по всем серверам",
  "hosts.actions.moveToGroup": "Переместить в группу…",
  "hosts.validation.invalidGroup": "Выберите существующую группу",
  "hosts.confirmDelete":
    "Удалить сервер «{name}»? Существующие сеансы и общие учётные данные сохранятся.",
  "hosts.filters.group": "Серверы в группе",
  "hosts.count": "Серверов: {count}",
  "hosts.filters.includeSubgroups": "Включая вложенные группы",
  "hosts.view.label": "Режим отображения серверов",
  "hosts.view.cards": "Карточки",
  "hosts.view.list": "Список",
  "hosts.groups.empty":
    "В этой группе пока нет серверов. Создайте сервер или перетащите его сюда из другой группы.",
  "hosts.actions.createHere": "Создать сервер в этой группе",
  "hosts.actions.move": "Переместить сервер",
  "hosts.move.prompt": "Переместить «{name}» в:",
  "hosts.move.destination": "Целевая группа",
  "hosts.newTab.description":
    "Выберите сохранённый сервер или воспользуйтесь быстрым подключением.",
  "hosts.newTab.searchLabel": "Поиск серверов для новой вкладки",
  "hosts.newTab.available": "Доступные серверы",
  "hosts.newTab.empty":
    "Сохранённых серверов пока нет. Начните с быстрого подключения.",
  "hosts.search.limitDescription":
    "Показаны первые 100 из {count} серверов. Уточните запрос.",
  "hosts.drag.destination": "Переместить в: {target}",
  "hosts.drag.invalidTarget": "Сюда переместить нельзя",
  "hosts.batch.description":
    "Выберите отдельные вкладки или группу вкладок с разделённым экраном.",
  "hosts.batch.savedWorkspaceHint":
    "Сохранённые рабочие пространства открываются с исходной компоновкой.",
  "hosts.form.useHostPassword":
    "Использовать отдельный пароль для этого сервера",
  "hosts.errors.themeSave":
    "Сервер сохранён, но цветовую схему сохранить не удалось. Повторите попытку: {value1}",
  "hosts.validation.invalidCommand":
    "Команда слишком длинная или содержит недопустимые символы",
  "hosts.validation.nameConflict":
    "Это название уже используется другим сервером или рабочим пространством",
  "hosts.accessibility.connect":
    "{name}: нажмите Enter для подключения; щёлкните правой кнопкой мыши или нажмите Shift+F10, чтобы открыть действия",
  "hosts.errors.savedWithoutTheme":
    "Сервер сохранён, но его цветовую схему сохранить не удалось. Повторите попытку. {error}",
  "hosts.selection.sshRequired": "Выберите сохранённый SSH-сервер",
  "hosts.selection.sshPlaceholder": "Выберите сохранённый SSH-сервер",
  "hosts.selection.label": "Выбранные серверы",
  "hosts.selection.count": "Выбрано: {count}",
  "hosts.move.selectionPrompt": "Переместить выбранные серверы ({count}) в:",
  "hosts.batch.selectionConfirm":
    "Подключиться к выбранным серверам ({count})?",
  "hosts.sort.label": "Изменить порядок",
  "hosts.sort.first": "Переместить в начало",
  "hosts.sort.up": "Переместить выше",
  "hosts.sort.down": "Переместить ниже",
  "hosts.sort.last": "Переместить в конец",
  "hosts.sort.before": "Перед «{name}»",
  "hosts.sort.after": "После «{name}»",
  "hosts.drag.selection": "Перемещение серверов ({count}) · {destination}",
} as const;
