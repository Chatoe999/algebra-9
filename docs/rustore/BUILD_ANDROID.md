# Сборка Android-пакета для RuStore

Приложение остаётся статическим PWA. Для магазина нужен APK/AAB-контейнер
(Trusted Web Activity), который открывает тот же сайт
<https://chatoe999.github.io/algebra-9/>.

Ниже два бесплатных пути. Для RuStore проще **APK**: меньше этапов с подписью
и не нужно разбираться с AAB-подписью в консоли.

## Параметры, которые нельзя менять после первой публикации

| Параметр | Значение |
| --- | --- |
| Package name | `ru.algebra9.trainer` |
| App name | `Алгебра 9` |
| Start URL | `https://chatoe999.github.io/algebra-9/` |
| versionName | `1.3.0` |
| versionCode | `1` |
| minSdk | 24 (Android 7) |
| targetSdk | 36 |
| Иконка | `icon-512.png` |
| Политика | `https://chatoe999.github.io/algebra-9/privacy.html` |

Если меняете package name, поменяйте его в `assetlinks.template.json` и больше
не меняйте: иначе пользователи не получат обновление.

## Вариант 1 — PWABuilder (без локальной сборки)

1. Откройте <https://www.pwabuilder.com/>.
2. Введите `https://chatoe999.github.io/algebra-9/` и нажмите Start.
3. Проверьте, что Manifest и Service Worker распознаны.
4. Нажмите **Package for stores** → **Android**.
5. Заполните:
   - App name: `Алгебра 9`
   - Short name: `Алгебра 9`
   - Package ID: `ru.algebra9.trainer`
   - Version: `1.3.0`
   - Version code: `1`
   - Display mode: `standalone`
6. Создайте новый ключ подписи или загрузите свой. **Сохраните keystore,
   alias и пароли.** Без них не выпустить обновление.
7. Скачайте пакет. Внутри будет APK (и, возможно, AAB) и подсказка для
   `assetlinks.json`.
8. Установите APK на телефон и проверьте, что нет адресной строки браузера.
   Если адресная строка есть — не хватает Digital Asset Links, см. ниже.

PWABuilder может выдать неподписанный APK. Тогда подпишите его вручную
командами из раздела «Подпись APK».

## Вариант 2 — Bubblewrap (так собран текущий APK)

Сборка делалась на Linux без системной Java. Все инструменты лежат вне
репозитория, в `/tmp/opencode/android-build`:

- Temurin JDK 17 — `/tmp/opencode/android-build/jdk`;
- Android SDK: `platform-tools`, `platforms;android-36`,
  `build-tools;36.1.0` — `/tmp/opencode/android-build/sdk`;
- Bubblewrap CLI 1.28.1 — `/tmp/opencode/android-build/npm/node_modules/.bin/bubblewrap`;
- готовый Android-проект TWA — `/tmp/opencode/android-build/twa`.

`JAVA_HOME` и `ANDROID_HOME` указывают на эти папки, а пути к JDK/SDK записаны
в `~/.bubblewrap/config.json`. После перезагрузки `/tmp` может очиститься —
тогда инструменты нужно скачать заново, но готовый APK и keystore уже лежат
в репозитории (keystore — только локально, см. ниже).

Инициализация проекта (один раз):

```bash
bubblewrap init \
  --manifest=https://chatoe999.github.io/algebra-9/manifest.webmanifest \
  --directory=/tmp/opencode/android-build/twa
```

Ответы: Application ID `ru.algebra9.trainer`, имена `Алгебра 9 — тренажёр`
и `Алгебра 9`, стартовый URL `/algebra-9/index.html`, `standalone`,
keystore `Algebra9/.secrets/algebra9.keystore`, alias `algebra9`.

Сборка:

```bash
cd /tmp/opencode/android-build/twa
export JAVA_HOME=/tmp/opencode/android-build/jdk
export ANDROID_HOME=/tmp/opencode/android-build/sdk
export BUBBLEWRAP_KEYSTORE_PASSWORD="$(cat ~/OpenCode/Algebra9/.secrets/keystore-password.txt)"
export BUBBLEWRAP_KEY_PASSWORD="$BUBBLEWRAP_KEYSTORE_PASSWORD"
bubblewrap build --skipPwaValidation
```

Пароли в командах не хранятся: они читаются из `.secrets/`. В
`twa-manifest.json` и `app/build.gradle` должны быть `appVersionName 1.3.0`
и `appVersionCode 1`. Важно: `bubblewrap update` без `--skipVersionUpgrade`
поднимает versionCode, поэтому для правки версии меняйте оба файла вручную.
Если после `bubblewrap update` в `app/src/main/AndroidManifest.xml` снова
появился `POST_NOTIFICATIONS`, удалите эту строку: уведомления приложению
не нужны, и в собранном APK этого разрешения нет.

Результат — `app-release-signed.apk` и `app-release-bundle.aab`. Для RuStore
загружается APK; AAB не нужен.

## Готовый файл 1.3.0

```text
Algebra9/build/Algebra9-1.3.0.apk
1.1 МБ
SHA-256: bb0bd70a98be7b2f3cee4b44793d6c506730e68f8ffdcc1ecb04cf315f7aaa24
```

Проверено `apksigner`: подпись v2/v3, сертификат `41:93:9D:...:23:24`.
`minSdk 24`, `targetSdk 36`, `versionCode 1`, `versionName 1.3.0`.
Разрешений на камеру, микрофон, геолокацию, уведомления и доступ к файлам
нет. Уведомления в TWA отключены: приложению они не нужны.

После любой пересборки SHA-256 изменится — сверяйтесь с файлом, который
загружаете. Для RuStore нужен именно `Algebra9-1.3.0.apk`, не AAB.

Не коммитьте `android.keystore`, `*.jks`, `.secrets/`, пароли и `build/`.

## Подпись APK

APK подписывает Bubblewrap при сборке. Отпечаток ключа:

```text
SHA256: 41:93:9D:1F:05:95:9C:5D:2C:B5:9A:D5:DE:3D:BB:37:01:7C:A2:38:B8:11:FF:78:C3:72:C1:24:E2:F2:23:24
```

Проверить подпись:

```bash
/tmp/opencode/android-build/sdk/build-tools/36.1.0/apksigner verify --print-certs \
  app-release-signed.apk
```

Ключ уже создан: `Algebra9/.secrets/algebra9.keystore`, alias `algebra9`,
пароль — в `Algebra9/.secrets/keystore-password.txt`. Обе папки в
`.gitignore`; в резервную копию нужно положить **и keystore, и пароль**.
Потеря ключа означает, что обновить опубликованное приложение нельзя.

Если ключ всё-таки потерян, остаётся только новый package name и новая
карточка в RuStore. Не пересоздавайте keystore «на всякий случай».

## Digital Asset Links

Без этого файла TWA открывается с адресной строкой Chrome. Файл уже
опубликован:

```text
https://chatoe999.github.io/.well-known/assetlinks.json
```

Точная копия — `assetlinks.template.json` в этой папке (несмотря на имя, там
уже актуальные package name и отпечаток). Опубликованный файл лежит в
отдельном репозитории
<https://github.com/Chatoe999/chatoe999.github.io> (ветка `main`, корень).
Важно: в корне есть `.nojekyll`, иначе GitHub Pages не отдаёт папки,
начинающиеся с точки, и файл возвращает `404`.

Проверка:

```bash
curl -i https://chatoe999.github.io/.well-known/assetlinks.json
```

Ответ должен быть `200`, `Content-Type: application/json`, а отпечаток в
файле — совпадать с `SHA256` из раздела «Подпись APK». Если ключ или package
name когда-нибудь изменятся, файл нужно обновить и подождать пару минут.

## Проверка APK

```bash
adb install -r algebra9-1.3.0.apk
adb shell pm list packages | grep algebra
```

Проверьте на телефоне:

- приложение открывается без логина;
- нет адресной строки (если assetlinks настроен);
- русский язык по умолчанию;
- переключение на английский;
- урок открывается, ответ проверяется;
- ОГЭ запускается, показывает разбор;
- после первого запуска работает без интернета;
- кнопка «Поделиться» не падает;
- нет запросов лишних разрешений.

## Загрузка в RuStore

1. Войдите в <https://console.rustore.ru/>.
2. **Приложения** → **Добавить приложение**.
3. Введите название `Алгебра 9: тренажёр`.
4. Загрузите APK. Дождитесь обработки.
5. Заполните карточку из `listing.ru.md`.
6. Загрузите `icon-512.png` и 5 скриншотов.
7. Заполните «Безопасность данных» по `data-safety.md`.
8. Укажите политику конфиденциальности и контакт.
9. Отправьте на модерацию.

Обработанный файл хранится 14 дней. Если не отправить на модерацию за это
время, его придётся загрузить заново.

## Обновления

- Поднимайте `versionCode` на 1 для каждой загрузки.
- `versionName` меняйте по версии приложения: `1.3.1`, `1.4.0`.
- Подпись должна совпадать с предыдущей версией.
- Если первая версия была APK, следующие тоже делайте APK. Если AAB — следующие
  версии тоже должны содержать AAB.
- Храните keystore и пароли в менеджере секретов. Потеря ключа = невозможность
  обновить приложение.
