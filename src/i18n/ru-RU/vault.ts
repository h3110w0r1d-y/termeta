export default {
  "vault.validation.passwordRequired": "Введите пароль хранилища",
  "vault.validation.passwordMismatch": "Пароли должны совпадать.",
  "vault.setup.title": "Создание пароля хранилища",
  "vault.unlock.title": "Разблокировка хранилища",
  "vault.access.checkingTitle": "Восстановление хранилища",
  "vault.access.checkingDescription":
    "Проверка локального хранилища. Подождите…",
  "vault.access.failedTitle": "Не удалось открыть хранилище",
  "vault.access.failedDescription":
    "Проверьте сообщение об ошибке и повторите попытку. Существующие данные будут сохранены.",
  "vault.setup.passwordPlaceholder": "Пароль (не менее 12 символов)",
  "vault.form.password": "Пароль хранилища",
  "vault.form.confirmPassword": "Повторите пароль",
  "vault.actions.createAndUnlock": "Создать и разблокировать",
  "vault.actions.unlock": "Разблокировать",
  "vault.validation.passwordLength":
    "Используйте не менее 12 символов и не более 1 024 байт.",
  "vault.setup.warning":
    "Ваши серверы и учётные данные шифруются на этом устройстве. Надёжно сохраните пароль: если автоматическая разблокировка станет недоступна, а пароль будет утерян, восстановить данные не удастся.",
  "vault.unlock.automaticProgress":
    "Попытка автоматической разблокировки. Если она недоступна, введите пароль хранилища.",
  "vault.password.title": "Изменение пароля хранилища",
  "vault.password.warning":
    "Запомните новый пароль. Для существующих автономных копий по-прежнему потребуется старый пароль; у сторонних резервных копий отдельный пароль.",
  "vault.password.old": "Текущий пароль",
  "vault.password.new": "Новый пароль",
  "vault.password.confirm": "Повторите новый пароль",
  "vault.password.description":
    "При смене пароля будут заново зашифрованы серверы, учётные данные, настройки и история, сохранённые на этом устройстве.",
  "vault.password.success": "Пароль хранилища изменён.",
  "vault.password.progress": "Повторное шифрование данных. Подождите…",
  "vault.password.submit": "Изменить пароль",
  "vault.password.validation.old": "Введите текущий пароль (до 1 024 байт)",
  "vault.password.validation.length":
    "Используйте не менее 12 символов и не более 1 024 байт",
  "vault.password.validation.unchanged":
    "Новый пароль должен отличаться от текущего",
  "vault.password.validation.mismatch": "Новые пароли не совпадают",
} as const;
