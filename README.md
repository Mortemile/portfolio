# Ангелина Самойлова — портфолио

Статический сайт-портфолио без сборки и фреймворков.

## Структура

```text
angelina-portfolio/
├─ index.html
├─ css/
│  └─ style.css
├─ js/
│  └─ main.js
├─ images/
│  ├─ portal.png
│  ├─ moon.png
│  ├─ saturn.png
│  ├─ laptop.png
│  ├─ clouds.png
│  ├─ green_sparkle.png
│  ├─ purple_sparkle.png
│  └─ projects/
│     ├─ icons/
│     └─ screenshots/
└─ README.md
```

## Запуск

Можно открыть `index.html` напрямую или поднять локальный сервер:

```bash
python -m http.server 8000
```

Затем открыть <http://localhost:8000>.

## Как редактировать

- **Тексты и переводы** — `js/main.js`, объект `translations` (`ru` / `en`).
- **Разметка** — `index.html`. Переводы привязываются через `data-i18n`, `data-i18n-html` и `data-i18n-aria-label`.
- **Стили** — `css/style.css`.
- **Иконки проектов** — `images/projects/icons/`.
- **Скриншоты проектов** — `images/projects/screenshots/`. Часть файлов пока отсутствуют: на их месте показываются заглушки.

## Переключение языка

Кнопка RU/EN находится внизу справа. Выбранный язык сохраняется в `localStorage` под ключом `language`.

## Примечания

- Сайт статический: для GitHub Pages достаточно загрузить содержимое этой папки в репозиторий.
- У подключения CSS стоит `?v=5` для сброса кэша. Если меняете стили, увеличьте номер версии в `index.html`.
