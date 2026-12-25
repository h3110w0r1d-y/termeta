export default {
  "backup.title": "Резервное копирование и восстановление",
  "backup.form.provider": "Сервис резервного копирования",
  "backup.form.deviceName": "Название устройства",
  "backup.form.devicePlaceholder": "Например: Мой MacBook",
  "backup.form.webdavUrl": "URL папки WebDAV (HTTPS)",
  "backup.form.password": "Пароль резервной копии (не менее 12 символов)",
  "backup.form.confirmPassword": "Повторите пароль резервной копии",
  "backup.empty": "В этой папке или учётной записи резервные копии не найдены.",
  "backup.description":
    "Создавайте зашифрованные копии серверов, групп, учётных данных, правил переадресации и доверенных ключей хостов. Настройки приложения хранятся только на этом устройстве. Сохраните пароль резервной копии.",
  "backup.passwordHint":
    "Пароль резервной копии сохранён на этом устройстве. Его изменение повлияет только на новые копии. Для старых копий по-прежнему нужен исходный пароль.",
  "backup.actions.test": "Проверить подключение",
  "backup.actions.saveConfig": "Сохранить облачные настройки",
  "backup.actions.uploadVersion": "Создать копию",
  "backup.actions.downloadVersion": "Восстановить",
  "backup.actions.loadMore": "Загрузить ещё копии",
  "backup.form.githubToken": "Токен GitHub (требуется доступ к Gist)",
  "backup.form.webdavPassword": "Пароль WebDAV / пароль приложения",
  "backup.form.savedSecretPlaceholder":
    "Сохранено. Оставьте поле пустым, чтобы не менять, или введите новое значение",
  "backup.form.credentialsHint": "Учётные данные шифруются на этом устройстве",
  "backup.form.passwordHint":
    "Пароль резервной копии будет зашифрован на этом устройстве",
  "backup.version.undecryptable": "Не удалось расшифровать резервную копию",
  "backup.version.decryptError":
    "Неверный пароль или резервная копия повреждена.",
  "backup.download.description":
    "Выберите версию резервной копии и нажмите «Восстановить», чтобы сразу объединить данные.",
  "backup.import.mergeDescription":
    "Импортированные данные добавляются к локальным данным и настройкам. Повторный импорт создаст дубликаты. Конфликтующие ключи хостов будут пропущены с предупреждением.",
  "backup.import.counts":
    "Серверы: {hosts} · Группы: {groups} · Учётные данные: {credentials} · Правила: {forwards} · Доверенные ключи: {knownHosts} · Фрагменты: {snippets}",
  "backup.import.success":
    "Восстановление завершено: {counts}. Существующие локальные данные и настройки сохранены.",
  "backup.defaultDeviceName": "Моё устройство",
  "backup.validation.deviceName": "Введите название устройства (до 256 байт)",
  "backup.validation.urlFormat":
    "Введите HTTPS URL папки без учётных данных, параметров запроса и фрагментов",
  "backup.validation.webdavUrl": "Введите корректный HTTPS URL папки WebDAV",
  "backup.validation.username":
    "Введите имя пользователя без двоеточий (до 1 024 байт)",
  "backup.validation.credentials": "Введите учётные данные облачного сервиса",
  "backup.validation.passwordRequired": "Введите пароль резервной копии",
  "backup.validation.passwordMaxLength":
    "Пароль не должен превышать 1 024 байта",
  "backup.validation.passwordMinLength":
    "Пароль резервной копии должен содержать не менее 12 символов",
  "backup.validation.passwordMismatch": "Пароли резервной копии не совпадают",
  "backup.status.configSaved":
    "Облачные настройки зашифрованы и сохранены на этом устройстве.",
  "backup.status.connected": "Подключение успешно установлено.",
  "backup.status.uploaded":
    "Новая резервная копия загружена. Существующие облачные копии сохранены.",
  "backup.actions.restore": "Восстановить",
} as const;
