# Нефритовий Перевал — APK нового прототипу

- `www/` — гра (index.html = game.html прототипу). Оновлювати копіюванням з `/mnt/project-files/jade-pass-map/game-proto/`.
- Збірка: GitHub Actions `.github/workflows/android.yml` (Capacitor 7, Java 21). Запуск: тег `v0.6.0` або вручну (Actions → Android APK → Run workflow). Без секретів підпису збирається debug-APK (ставиться, але оновлення поверх потім вимагатиме перевстановлення).
- Підпис: секрети репозиторію `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (той самий ключ, що й для старої гри, тоді APK ставиться поверх).
- Оновлення: `www/update.js` (APP_VERSION, UPDATE_REPO) перевіряє останній реліз GitHub раз на 3 год і показує необов'язкове вікно.
- appId `ua.jadepass.game` — такий самий, як у старої гри: новий прототип замінить її на телефоні.

## Як отримати APK (кроки)
1. Створити на GitHub репозиторій `DrogbaT/jade-pass` (публічний, щоб гра бачила оновлення) і залити туди вміст цієї папки (`www/`, `.github/`, `package.json`, `capacitor.config.json`, `.gitignore`).
2. За бажанням додати секрети підпису (Settings → Secrets → Actions): `ANDROID_KEYSTORE_BASE64` = base64 від `jade-pass-signing/release.jks`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (з `secret.txt`).
3. Actions → «Android APK» → Run workflow. Через ~6–8 хв APK лежить в Artifacts запуску. Тег `v0.6.0` додатково створить реліз, з якого гра бере оновлення.
