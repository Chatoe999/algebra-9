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
| minSdk | 23 (Android 6) |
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

## Вариант 2 — Bubblewrap (локально)

Нужны Node.js 18+, JDK 17 и Android SDK. Bubblewrap может скачать SDK сам.

```bash
npm install -g @bubblewrap/cli
bubblewrap init --manifest https://chatoe999.github.io/algebra-9/manifest.webmanifest
```

Ответы на вопросы:

- Application ID: `ru.algebra9.trainer`
- App name: `Алгебра 9`
- Short name: `Алгебра 9`
- Start URL: `https://chatoe999.github.io/algebra-9/`
- Display mode: `standalone`
- Min SDK: `23`
- Version name: `1.3.0`
- Version code: `1`

Затем:

```bash
bubblewrap build
```

В папке появятся `app-release-signed.apk` и `app-release-bundle.aab`.
Для RuStore загружайте APK. Если хотите AAB, сначала прочитайте требования
RuStore к подписи AAB: в консоли подпись добавляется отдельно.

Не коммитьте `android.keystore`, `*.jks`, пароли и файлы из `build/`.

## Подпись APK

Если APK уже подписан PWABuilder или Bubblewrap, этот раздел можно пропустить.
Проверить подпись:

```bash
apksigner verify --print-certs algebra9-1.3.0.apk
```

Создать ключ (один раз, сохранить в надёжном месте):

```bash
keytool -genkeypair -v \
  -keystore algebra9-release.keystore \
  -alias algebra9 \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

Подписать:

```bash
apksigner sign \
  --ks algebra9-release.keystore \
  --ks-key-alias algebra9 \
  --out algebra9-1.3.0.apk \
  app-release-unsigned.apk
```

`apksigner` лежит в Android SDK, например:
`~/Android/Sdk/build-tools/35.0.0/apksigner`.

## Digital Asset Links

Без этого файла TWA может открываться с адресной строкой Chrome. Для RuStore
это не блокер, но выглядит хуже.

1. Узнайте SHA-256 отпечаток ключа:

```bash
keytool -list -v \
  -keystore algebra9-release.keystore \
  -alias algebra9
```

2. Возьмите `assetlinks.template.json` и замените:
   - `ru.algebra9.trainer` — если меняли package name;
   - `AA:BB:...` — на отпечаток из `SHA256:`.

3. Разместите файл по адресу:

```text
https://chatoe999.github.io/.well-known/assetlinks.json
```

Это **корень origin**, а не папка `/algebra-9/`. Для project-страницы GitHub
Pages корень недоступен из этого репозитория. Варианты:

- создать отдельный публичный репозиторий `chatoe999.github.io` и положить туда
  `.well-known/assetlinks.json`;
- подключить свой домен и положить файл в его корень;
- временно оставить без assetlinks: приложение установится, но может показывать
  адресную строку.

Проверка:

```bash
curl -i https://chatoe999.github.io/.well-known/assetlinks.json
```

Ответ должен быть `200` и `Content-Type: application/json`.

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
