export default {
  "knownHosts.confirmRevoke":
    "Отозвать доверие? При следующем подключении потребуется снова проверить отпечаток ключа.",
  "knownHosts.empty": "Доверенных хостов пока нет.",
  "knownHosts.actions.revoke": "Отозвать доверие",
  "knownHosts.description": "Управление доверенными SSH-хостами",
  "knownHosts.fingerprint": "Отпечаток SHA256",
  "knownHosts.actions.trustOnce": "Доверять только сейчас",
  "knownHosts.actions.trustAndSave": "Доверять и сохранить",
  "knownHosts.actions.reject": "Отклонить",
  "knownHosts.changedWarning":
    "Подключение блокируется, если отпечаток сервера изменился. Перед подключением проверьте новый отпечаток.",
  "knownHosts.verifyTitle": "Проверка подлинности SSH-хоста",
  "knownHosts.algorithm": "Алгоритм",
  "knownHosts.verifyDescription":
    "Проверьте отпечаток сервера по доверенному каналу. Данные аутентификации будут отправлены только после проверки.",
} as const;
