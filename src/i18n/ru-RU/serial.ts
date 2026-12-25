export default {
  "serial.errors.missingConfiguration":
    "Конфигурация последовательного порта отсутствует",
  "serial.connect.title": "Подключение к последовательному порту",
  "serial.form.namePlaceholder": "Например: Отладочная плата",
  "serial.form.stopBits": "Стоповые биты",
  "serial.parity.even": "Чётность",
  "serial.actions.refresh": "Обновить список последовательных портов",
  "serial.parity.odd": "Нечётность",
  "serial.form.encoding": "Кодировка",
  "serial.form.tagsPlaceholder": "плата, отладка",
  "serial.actions.open": "Открытие последовательного порта",
  "serial.form.dataBits": "Биты данных",
  "serial.actions.newHost": "Новый сервер с последовательным портом",
  "serial.empty":
    "Последовательные порты не найдены. Подключите устройство и обновите список или введите его имя вручную. В Linux также проверьте права доступа к последовательному порту.",
  "serial.form.parity": "Контроль чётности",
  "serial.form.baudRate": "Скорость передачи (бод)",
  "serial.validation.baudRate":
    "Скорость должна быть целым числом от 1 до 4 000 000",
  "serial.form.flowControl": "Управление потоком",
  "serial.actions.editHost": "Изменить сервер с последовательным портом",
  "serial.validation.device":
    "Введите путь или имя последовательного устройства (до 1 024 байт, без управляющих символов)",
  "serial.form.devicePlaceholder":
    "Выберите или введите путь либо имя последовательного устройства",
  "serial.form.baudRatePlaceholder":
    "Выберите или введите скорость передачи (по умолчанию 9600)",
  "serial.actions.reopen":
    "Повторное открытие последовательного порта. История терминала сохранена.",
  "serial.form.advanced": "Дополнительные настройки",
} as const;
