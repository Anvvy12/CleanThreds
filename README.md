# Чиста нитка — лендинг хімчистки ковроліну та меблів

Scope, user stories і статус їх виконання — у [docs/CHARTER.md](docs/CHARTER.md). Структура коду — у [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

Односторінковий сайт за Project Charter: послуги, прайс, до/після, клієнти й кейси, засоби, контакти, форма «Замовити дзвінок», мобільна версія, UA/EN.

## Запуск

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # збірка в dist/
npm run lint
```

У dev-режимі заявки не надсилаються в Telegram: `lead.php` і `/api/lead` — заглушки, заявка друкується в консолі сервера (`[lead] {...}`).

## Що редагувати

| Що | Де |
|---|---|
| Телефон, email, Telegram, Viber, WhatsApp, мінімальне замовлення | `src/shared/config/company.js` → `company` |
| Ціни | `src/shared/config/company.js` → `prices` (числа), назви рядків — у `locales/*.js` → `prices` |
| Клієнти | назви й підписи — `locales/*.js` → `clients.list`, логотипи — `clientLogos` у `company.js` + файли в `public/clients/` |
| Усі тексти UA/EN, кейси, заголовок вкладки | `src/shared/i18n/locales/uk.js` / `en.js` |
| Фото | `public/photos/` (зараз — стокові з Unsplash) |
| Кольори, шрифти | `src/styles/index.css` → `:root` |

Значення з позначкою `TODO` — заглушки, їх треба замінити на реальні.

## Заявки → менеджеру в Telegram

Форма робить `POST /api/lead`. На Vercel це serverless-функція `api/lead.js`, яка пересилає заявку в Telegram.
Змінні середовища на хостингу (не комітити!):

- `TELEGRAM_BOT_TOKEN` — токен бота від @BotFather
- `TELEGRAM_CHAT_ID` — чат/група менеджера (бот має бути доданий у чат)

Інший обробник (CRM, Make, Zapier) можна задати змінною `VITE_LEAD_ENDPOINT`.

## Google Analytics 4

ID основного сайту — в `src/shared/config/company.js` (`analytics`), працює лише на chista-nytka.com. Щоб увімкнути на іншій адресі, вкажіть `VITE_GA_ID` у `.env`. Події:

| Подія | Коли |
|---|---|
| `generate_lead` | успішна відправка форми (`source` — яка кнопка) |
| `callback_open` | відкриття модалки «Замовити дзвінок» |
| `phone_click` | клік по номеру (`place`) |
| `telegram_click`, `viber_click`, `whatsapp_click` | клік по месенджеру |
| `email_click` | клік по email у футері |
| `section_view` | секція з’явилась на екрані |

`generate_lead` варто позначити в GA4 як ключову подію (конверсію).

## Фото

Стокові фото з Unsplash (ліцензія Unsplash, безкоштовно для комерційного використання): ID `5TXz228u4eo`, `jTEBzFO2xdo`, `CVcIMnH_7so`, `ho-p7qLBewk`.
Блок «До / після»: шкіряний диван — реальні фото робіт. Ковролін — стокові фото двох різних ковролінів з Unsplash ([до](https://unsplash.com/photos/UZZcLyvqXJs), [після](https://unsplash.com/photos/qi-H70ga93s)), тому з підписом «ілюстрація» (`stock: true`). Замініть на власну пару і приберіть `stock`.

## Публікація на GitHub Pages

```bash
npm run deploy
```

Збирає `dist/` і пушить його в гілку `gh-pages`. Сайт: https://anvvy12.github.io/CleanThreds/
На GitHub Pages немає серверних функцій, тому `/api/lead` там не працює: для заявок задайте `VITE_LEAD_ENDPOINT` перед збіркою або розгорніть сайт на Vercel.

## Публікація на Namecheap (хостинг + домен, заявки в Telegram)

Форма робить `POST lead.php` — це `public/lead.php`, після збірки він лежить у `dist/` разом із сайтом і `.htaccess`.

1. **Бот.** У Telegram напишіть @BotFather → `/newbot` → отримайте токен. Напишіть боту будь-що (або додайте його в групу менеджерів),
   відкрийте `https://api.telegram.org/bot<ТОКЕН>/getUpdates` і візьміть `chat.id`.
2. **Токен на хостинг.** cPanel → File Manager → домашня папка (`/home/<користувач>/`, **на рівень вище** за `public_html`) →
   створіть `telegram-config.php` за шаблоном `telegram-config.example.php` і впишіть токен і chat_id. У git цей файл не додається.
3. **SSL.** cPanel → SSL/TLS Status → AutoSSL для домену (`.htaccess` перенаправляє на https).
4. **Сайт.** Або вручну: `SITE_URL=https://вашдомен/ npm run build` і завантажте вміст `dist/` у `public_html`
   (File Manager → Upload, або FTP). Або автоматично — див. нижче.

**Автодеплой при пуші в `main`** (`.github/workflows/deploy-namecheap.yml`): GitHub → Settings → Secrets and variables → Actions:
- Variables: `FTP_SERVER` (напр. `ftp.вашдомен.com`), `SITE_URL` (`https://вашдомен.com/`), за потреби `FTP_DIR` (типово `public_html/`) і `VITE_GA_ID`;
- Secrets: `FTP_USERNAME`, `FTP_PASSWORD` (cPanel → FTP Accounts).

Поки `FTP_SERVER` не задано, workflow пропускається.

Перевірка: залиште тестову заявку на сайті — вона має прийти в Telegram. Якщо ні — cPanel → Errors / файл `error_log` у `public_html`.

## Публікація на Vercel (альтернатива)

На Vercel заявки обробляє `api/lead.js`: перед збіркою задайте `VITE_LEAD_ENDPOINT=/api/lead`.


1. **Бот.** У Telegram напишіть @BotFather → `/newbot` → отримайте токен.
2. **Чат менеджера.** Напишіть боту будь-яке повідомлення (або додайте його в групу менеджерів і напишіть там), потім відкрийте
   `https://api.telegram.org/bot<ТОКЕН>/getUpdates` і візьміть `chat.id` (для груп він від’ємний).
3. **Vercel.** vercel.com → Add New → Project → Import `Anvvy12/CleanThreds`. Налаштування підхопляться самі (Vite, `npm run build`, `dist`).
4. **Environment Variables:** `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `VITE_LEAD_ENDPOINT=/api/lead` (і за бажанням `VITE_GA_ID`) → Deploy.
5. Кожен пуш у `main` автоматично оновлює сайт.

Перевірка: залиште тестову заявку на сайті — вона має прийти в Telegram. Якщо ні — Vercel → Project → Logs (функція `/api/lead`).

**Залишити сайт на GitHub Pages, а заявки — через Vercel:** після кроків 1–4 додайте на Vercel змінну
`ALLOWED_ORIGIN=https://anvvy12.github.io`, а локально у `.env.local` — `VITE_LEAD_ENDPOINT=https://<проєкт>.vercel.app/api/lead`,
потім `npm run deploy`.

## SEO

- Мета-теги, Open Graph і структуровані дані (JSON-LD `LocalBusiness`) — в `index.html`.
- Заголовок і опис для кожної мови — `meta` у `src/shared/i18n/locales/*.js`.
- Після збірки `scripts/prerender.mjs` вписує готовий український текст сторінки в `dist/index.html`, щоб пошуковики бачили його без JavaScript.
- Райони, міста області та питання-відповіді — `area` і `faq` у `locales/*.js`; міста продубльовано в `areaServed` у `index.html`.
- `public/google562bb08bd40d9128.html` — підтвердження Google Search Console, не видаляти.
- `robots.txt` і `sitemap.xml` генеруються під час збірки (`vite.config.js`, плагін `seo`).
- Адреса сайту — змінна `SITE_URL` (за замовчуванням `https://chista-nytka.com/`).
- Картинка для превʼю в соцмережах — `public/og-image.jpg` (1200×630).
