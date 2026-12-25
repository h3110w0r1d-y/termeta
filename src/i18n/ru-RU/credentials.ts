export default {
  "credentials.validation.passwordRequired": "Введите пароль",
  "credentials.confirmDelete":
    "Удалить учётные данные «{label}» из хранилища? Это действие нельзя отменить.",
  "credentials.description":
    "Сохраняйте пароли и закрытые ключи, чтобы использовать их для разных серверов.",
  "credentials.actions.new": "Новые учётные данные",
  "credentials.search.label": "Поиск учётных данных",
  "credentials.search.placeholder": "Поиск по названиям…",
  "credentials.status.loading": "Загрузка учётных данных…",
  "credentials.search.noResults":
    "Совпадений не найдено. Попробуйте другой запрос.",
  "credentials.empty":
    "Сохранённых учётных данных пока нет. Создайте запись для подключения к серверам.",
  "credentials.actions.create": "Создать учётные данные",
  "credentials.types.password": "Пароль",
  "credentials.types.privateKey": "Закрытый ключ",
  "credentials.status.ready": "Готово",
  "credentials.status.awaitingRecovery": "Ожидание восстановления",
  "credentials.status.pendingDeletion": "Ожидает удаления",
  "credentials.delete.referenceHint":
    "Сначала удалите эту запись из настроек серверов",
  "credentials.actions.delete": "Удалить учётные данные",
  "credentials.actions.retryDelete": "Повторить удаление",
  "credentials.form.description":
    "Безопасно сохранено в хранилище для аутентификации на сервере.",
  "credentials.form.namePlaceholder": "Например: Пароль SSH для production",
  "credentials.form.sshPassword": "Пароль SSH",
  "credentials.form.sshPrivateKey": "Закрытый ключ SSH",
  "credentials.form.privateKeyPlaceholder":
    "Вставьте закрытый ключ SSH целиком (OpenSSH, PEM или PuTTY PPK)",
  "credentials.form.passphrase": "Парольная фраза ключа (необязательно)",
  "credentials.form.passphraseHint":
    "Оставьте поле пустым: при необходимости парольная фраза будет запрошена при подключении",
  "credentials.actions.save": "Сохранить учётные данные",
  "credentials.delete.description":
    "Перед удалением уберите эти учётные данные из настроек серверов.",
  "credentials.form.keyHint":
    "Закрытый ключ будет зашифрован и сохранён в хранилище. Максимальный размер: 1 МиБ.",
  "credentials.referenceCount": "Используется серверами: {count}",
  "credentials.actions.showPublicKey": "Показать открытый ключ",
  "credentials.actions.copyPublicKey": "Скопировать открытый ключ",
  "credentials.publicKey.title": "Открытый ключ SSH",
  "credentials.publicKey.loading": "Загрузка открытого ключа…",
  "credentials.publicKey.hint":
    "Этот ключ можно добавить в файл authorized_keys на сервере.",
  "credentials.publicKey.copied": "Открытый ключ скопирован",
  "credentials.publicKey.passphraseHint":
    "Если закрытый ключ зашифрован, введите его парольную фразу и повторите попытку. Она используется только для просмотра открытого ключа и не будет сохранена.",
} as const;
