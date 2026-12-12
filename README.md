# Считайка — Android-проект

Обучающие игры по математике для детей 4–9 лет: футбольный турнир «Звёздный кубок» и «Весёлая ферма». Игры сделаны на HTML и лежат в `app/src/main/assets/www/` (стартовая страница `index.html`, игры `football.html` и `farm.html`, графика `sprites.js` — Kenney, CC0). Android-обёртка (`MainActivity.java`) показывает её во весь экран, озвучивает задания системным голосом Android и обрабатывает кнопку «Назад». Интернет, реклама и сбор данных не используются.

- Пакет (applicationId): `uz.schitayka.game` (можно поменять в `app/build.gradle`, **до** первой загрузки в Google Play)
- minSdk 26 (Android 8), targetSdk 36 (Android 16) — соответствует требованию Google Play с 31.08.2026
- Версия: `versionCode 1`, `versionName 1.0`. Для каждого обновления увеличивайте `versionCode`.

## Вариант 1. Собрать через GitHub (ничего не нужно устанавливать)

1. Зарегистрируйтесь на github.com и создайте **приватный** репозиторий (New repository → Private).
2. Загрузите в него всё содержимое этой папки (Add file → Upload files, перетащите все файлы и папки, включая `.github`). Если веб-загрузка не видит скрытую папку `.github`, создайте файл через Add file → Create new file с именем `.github/workflows/build.yml` и вставьте туда текст из этого файла.
3. Откройте Settings → Secrets and variables → Actions → New repository secret и добавьте 4 секрета из файла `SECRETS.txt` (он лежит в архиве с ключом, не в проекте):
   - `KEYSTORE_BASE64`
   - `SIGNING_STORE_PASSWORD`
   - `SIGNING_KEY_ALIAS`
   - `SIGNING_KEY_PASSWORD`
4. Откройте вкладку Actions → «Сборка Android» → Run workflow. Через 3–5 минут внизу страницы сборки появятся файлы:
   - `ferma-schitayka-apk` — APK, чтобы установить игру на свой телефон и проверить;
   - `ferma-schitayka-google-play-aab` — файл `.aab` для загрузки в Google Play.

Без секретов сборка тоже пройдёт, но соберёт только тестовый APK.

## Вариант 2. Android Studio

1. Откройте эту папку в Android Studio (File → Open).
2. Положите `upload-key.jks` в корень проекта и создайте рядом файл `keystore.properties`:
   ```
   storeFile=../upload-key.jks
   storePassword=ПАРОЛЬ_ИЗ_SECRETS.txt
   keyAlias=upload
   keyPassword=ПАРОЛЬ_ИЗ_SECRETS.txt
   ```
3. Build → Generate Signed App Bundle or APK, либо в терминале: `./gradlew bundleRelease`.

## Публикация в Google Play

1. Аккаунт разработчика: play.google.com/console, разовый взнос $25, проверка личности.
2. Для новых личных аккаунтов перед публикацией нужно **закрытое тестирование: не меньше 12 тестировщиков в течение 14 дней**. Загрузите `.aab` в Testing → Closed testing и пригласите тестировщиков по email.
3. Включите «Подписание приложений в Google Play» (Play App Signing) — по умолчанию оно включено.
4. Заполните карточку: тексты из `store/listing-ru.txt`, иконка `store/icon-512.png`, баннер `store/feature-1024x500.png`, скриншоты `store/screen-*.png`.
5. Политика конфиденциальности обязательна. Впишите свой email в `docs/privacy.html` и опубликуйте её: в репозитории Settings → Pages → Deploy from branch → `main` / `/docs`. Ссылка будет вида `https://ВАШ_ЛОГИН.github.io/ИМЯ_РЕПОЗИТОРИЯ/privacy.html`. (Для GitHub Pages на бесплатном тарифе репозиторий должен быть публичным — можно завести отдельный публичный репозиторий только для политики.)
6. Раздел «Содержание приложения» (App content):
   - Целевая аудитория: 5 лет и младше, 6–8 лет → приложение попадает в программу «Для семей»;
   - Реклама: нет; Покупки: нет;
   - Безопасность данных (Data safety): данные не собираются и не передаются;
   - Возрастной рейтинг: пройдите анкету IARC (насилия и прочего нет → «Для всех»).
7. Отправьте на проверку. Проверка детских приложений обычно занимает несколько дней.

## Веб-версия (ссылка для браузера)

Папка `docs/` — это готовый сайт игры: `index.html`, иконки, `manifest.webmanifest` и `sw.js` (офлайн-режим), плюс `privacy.html`.

Как выложить бесплатно через GitHub Pages:
1. Репозиторий должен быть **публичным** (на бесплатном тарифе Pages работает только для публичных).
2. Settings → Pages → Source: Deploy from a branch → Branch `main`, папка `/docs` → Save.
3. Через 1–2 минуты игра будет доступна по ссылке `https://ВАШ_ЛОГИН.github.io/ИМЯ_РЕПОЗИТОРИЯ/`, а политика — по ссылке `.../privacy.html` (её же можно указать в Google Play).

На телефоне ссылку можно открыть в Chrome и выбрать «Добавить на главный экран»: игра появится с иконкой и будет работать без интернета.

Если меняете игру, правьте `app/src/main/assets/www/index.html` и копируйте изменения в `docs/index.html` (в веб-версии добавлены только строки про иконку и офлайн-режим). При обновлении поменяйте `schitayka-v1` в `docs/sw.js` на `schitayka-v2` и т.д., чтобы у игроков подтянулась новая версия.

## Как менять игру

Вся игра — один файл `app/src/main/assets/www/index.html`. Его можно открыть в браузере на компьютере и проверить. После правок увеличьте `versionCode` в `app/build.gradle` и запустите сборку заново.
