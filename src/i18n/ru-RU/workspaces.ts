export default {
  "workspaces.title": "Рабочее пространство",
  "workspaces.errors.missingLayout":
    "Для этого рабочего пространства не сохранена компоновка.",
  "workspaces.actions.save": "Сохранить рабочее пространство",
  "workspaces.actions.saveMenu": "Сохранить рабочее пространство…",
  "workspaces.save.description":
    "Сохраните текущую компоновку и подключения. Повторное сохранение с тем же названием обновит это рабочее пространство.",
  "workspaces.errors.workspaceOnly":
    "Здесь можно сохранять только рабочие пространства.",
  "workspaces.errors.nameConflict":
    "Подключение с таким названием уже существует. Заменить можно только рабочее пространство с тем же названием.",
  "workspaces.save.confirmReplace":
    "Компоновка и подключения рабочего пространства «{name}» будут заменены.",
  "workspaces.errors.deletedConnection":
    "Подключение, использованное в рабочем пространстве «{name}», удалено. Сохраните рабочее пространство повторно.",
  "workspaces.errors.singleConnection":
    "Откройте это рабочее пространство из хранилища.",
  "workspaces.errors.invalidSplit":
    "Компоновка этого рабочего пространства некорректна.",
  "workspaces.errors.unsavedConnections":
    "Перед сохранением рабочего пространства сохраните все подключения SSH, Telnet и к последовательным портам. Локальные терминалы пока нельзя сохранить.",
  "workspaces.errors.layoutLimit":
    "Размер компоновки рабочего пространства превышает допустимый.",
  "workspaces.errors.invalidFocus":
    "Выбрана недопустимая панель рабочего пространства.",
  "workspaces.errors.invalidConnection":
    "Одно из подключений в этом рабочем пространстве некорректно.",
  "workspaces.actions.replace": "Заменить рабочее пространство",
} as const;
