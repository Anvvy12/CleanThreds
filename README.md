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

У dev-режимі заявки не надсилаються в Telegram: `/api/lead` — заглушка, заявка друкується в консолі сервера (`[lead] {...}`).

## Що редагувати

| Що | Де |
|---|---|
| Телефон, Telegram, Viber, WhatsApp, мінімальне замовлення | `src/shared/config/company.js` → `company` |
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

Вкажіть `VITE_GA_ID=G-XXXXXXX` у `.env` (див. `.env.example`). Події:

| Подія | Коли |
|---|---|
| `generate_lead` | успішна відправка форми (`source` — яка кнопка) |
| `callback_open` | відкриття модалки «Замовити дзвінок» |
| `phone_click` | клік по номеру (`place`) |
| `telegram_click`, `viber_click`, `whatsapp_click` | клік по месенджеру |
| `section_view` | секція з’явилась на екрані |

`generate_lead` варто позначити в GA4 як ключову подію (конверсію).

## Фото

Стокові фото з Unsplash (ліцензія Unsplash, безкоштовно для комерційного використання): ID `5TXz228u4eo`, `jTEBzFO2xdo`, `CVcIMnH_7so`, `ho-p7qLBewk`.
Блок «До / після» зараз демонстраційний (те саме фото з ефектом бруду) — замініть на реальні пари фото робіт.

## Публікація на GitHub Pages

```bash
npm run deploy
```

Збирає `dist/` і пушить його в гілку `gh-pages`. Сайт: https://anvvy12.github.io/CleanThreds/
На GitHub Pages немає серверних функцій, тому `/api/lead` там не працює: для заявок задайте `VITE_LEAD_ENDPOINT` перед збіркою або розгорніть сайт на Vercel.

## Публікація на Vercel (з заявками в Telegram)

1. **Бот.** У Telegram напишіть @BotFather → `/newbot` → отримайте токен.
2. **Чат менеджера.** Напишіть боту будь-яке повідомлення (або додайте його в групу менеджерів і напишіть там), потім відкрийте
   `https://api.telegram.org/bot<ТОКЕН>/getUpdates` і візьміть `chat.id` (для груп він від’ємний).
3. **Vercel.** vercel.com → Add New → Project → Import `Anvvy12/CleanThreds`. Налаштування підхопляться самі (Vite, `npm run build`, `dist`).
4. **Environment Variables:** `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` (і за бажанням `VITE_GA_ID`) → Deploy.
5. Кожен пуш у `main` автоматично оновлює сайт.

Перевірка: залиште тестову заявку на сайті — вона має прийти в Telegram. Якщо ні — Vercel → Project → Logs (функція `/api/lead`).

**Залишити сайт на GitHub Pages, а заявки — через Vercel:** після кроків 1–4 додайте на Vercel змінну
`ALLOWED_ORIGIN=https://anvvy12.github.io`, а локально у `.env.local` — `VITE_LEAD_ENDPOINT=https://<проєкт>.vercel.app/api/lead`,
потім `npm run deploy`.

## SEO

- Мета-теги, Open Graph і структуровані дані (JSON-LD `LocalBusiness`) — в `index.html`.
- Заголовок і опис для кожної мови — `meta` у `src/shared/i18n/locales/*.js`.
- `robots.txt` і `sitemap.xml` генеруються під час збірки (`vite.config.js`, плагін `seo`).
- Адреса сайту — змінна `SITE_URL` (за замовчуванням GitHub Pages). Коли буде власний домен, задайте `SITE_URL=https://домен/` у `.env` або в налаштуваннях хостингу.
- Картинка для превʼю в соцмережах — `public/og-image.jpg` (1200×630).
