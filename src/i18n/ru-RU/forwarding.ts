export default {
  "forwarding.validation.nameLength":
    "Название не должно превышать 128 символов",
  "forwarding.form.bindAddress": "IP-адрес прослушивания",
  "forwarding.form.bindPort": "Порт прослушивания",
  "forwarding.form.targetAddress": "Адрес назначения",
  "forwarding.form.targetPort": "Порт назначения",
  "forwarding.actions.edit": "Изменить переадресацию портов",
  "forwarding.actions.new": "Новое правило переадресации портов",
  "forwarding.form.namePlaceholder":
    "Например: база данных, сервис разработки или прокси",
  "forwarding.form.hostHint":
    "Сначала добавьте SSH-сервер на странице «Серверы».",
  "forwarding.form.mode": "Режим переадресации",
  "forwarding.modes.local": "Локальная переадресация",
  "forwarding.modes.remote": "Удалённая переадресация",
  "forwarding.modes.dynamic": "Динамический SOCKS5",
  "forwarding.form.remoteBindAddress": "Удалённый IP-адрес прослушивания",
  "forwarding.form.localBindAddress": "Локальный IP-адрес прослушивания",
  "forwarding.form.loopbackPlaceholder": "127.0.0.1 или ::1",
  "forwarding.form.localTargetAddress": "Локальный адрес назначения",
  "forwarding.form.remoteTargetAddress": "Удалённый адрес назначения",
  "forwarding.form.targetPlaceholder":
    "Имя узла или IP; для IPv6 не используйте квадратные скобки",
  "forwarding.confirmDelete":
    "Удалить правило переадресации «{name}»? SSH-сервер останется.",
  "forwarding.actions.create": "Создать переадресацию",
  "forwarding.search.placeholder":
    "Поиск по названию, SSH-серверу или адресу переадресации",
  "forwarding.search.label": "Поиск правил переадресации портов",
  "forwarding.search.noResults": "Правила переадресации не найдены",
  "forwarding.empty": "Правил переадресации пока нет",
  "forwarding.status.stopped": "Остановлено",
  "forwarding.errors.hostDeleted": "SSH-сервер удалён",
  "forwarding.endpoints.local": "Локально",
  "forwarding.endpoints.dynamicTarget":
    "SOCKS5 → назначение выбирает приложение",
  "forwarding.endpoints.localSide": "Локальная сторона",
  "forwarding.endpoints.remoteSide": "Удалённая сторона",
  "forwarding.endpoints.target": "→ {value1} {value2}",
  "forwarding.descriptions.local":
    "Доступ к удалённому адресу через локальный порт. Адрес назначения разрешается SSH-сервером.",
  "forwarding.descriptions.remote":
    "Доступ к локальному адресу через порт сервера. Адрес назначения разрешается вашим компьютером.",
  "forwarding.descriptions.dynamic":
    "Создаёт SOCKS5-прокси, доступный только на этом компьютере. Имена узлов разрешаются SSH-сервером. Только TCP, без аутентификации.",
  "forwarding.warning.publicListener":
    "Прослушивание на 0.0.0.0 или :: позволяет подключаться другим устройствам. Удалённый доступ также зависит от настроек сервера.",
} as const;
