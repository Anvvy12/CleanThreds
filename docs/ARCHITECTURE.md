# Архітектура фронтенду «Чиста нитка»

Односторінковий лендинг: Vite + React 19, чистий CSS, без роутера і стейт-менеджера.
Код розкладено на шари; кожен шар імпортує лише з шарів нижче.

```
app  →  sections  →  features  →  shared
```

## Структура

```
src/
├── main.jsx                  точка входу: стилі + <App/>
├── app/
│   ├── App.jsx               збирає сторінку: провайдери → секції; аналітика секцій
│   └── providers/
│       └── LangProvider.jsx  мова: <html lang>, <title>, localStorage
├── sections/                 секції лендингу (порядок — у sections/index.js)
│   ├── Header.jsx  Hero.jsx  Chemicals.jsx  Contacts.jsx  Footer.jsx
│   ├── services/   Services.jsx, ServiceCard.jsx
│   ├── prices/     Prices.jsx, PriceTable.jsx
│   ├── results/    Results.jsx, BeforeAfter.jsx (слайдер «до / після»)
│   └── clients/    Clients.jsx, ClientMarquee.jsx, monogram.js
├── features/
│   └── callback/             «Замовити дзвінок» — єдина фіча з логікою і станом
│       ├── index.js          публічний API фічі (імпортувати тільки звідси)
│       ├── CallbackProvider.jsx  стан модалки, подія callback_open
│       ├── callback-context.js   useOpenCallback()
│       ├── ui/               CallButton, CallFab, CallbackModal, LeadForm
│       ├── api/sendLead.js   POST /api/lead
│       └── lib/phone.js      нормалізація українського номера
├── shared/                   нічого не знає про секції та фічі
│   ├── config/company.js     контакти, ціни (числа), логотипи клієнтів
│   ├── i18n/                 LangContext, useLang(), locales/uk.js, en.js
│   ├── analytics/analytics.js  GA4: initAnalytics, track, observeSections
│   └── ui/                   icons, Title, PhoneLink, Messengers
└── styles/index.css          усі стилі (BEM-класи), токени в :root
api/lead.js                   serverless-функція Vercel → Telegram
```

## Правила

- **Залежності тільки вниз.** `shared` не імпортує з `features`/`sections`; `features` не імпортує з `sections`.
- **Фіча — через `index.js`.** Секції беруть `CallButton`, `LeadForm`, `useOpenCallback` з `@/features/callback`, не з її внутрішніх файлів.
- **Без prop drilling.** Кнопка дзвінка в будь-якій секції: `const openCallback = useOpenCallback(); openCallback('source')`. `source` потрапляє в подію `callback_open` і в заявку.
- **Дані окремо від текстів.** Числа й контакти — `shared/config/company.js`; усе, що перекладається, — `shared/i18n/locales/*.js` з однаковою структурою.
- **Імпорт через `@/`** (alias на `src/`, налаштований у `vite.config.js`). Відносні шляхи — лише всередині однієї папки.
- **Контекст і хук — в окремому `.js`**, компонент-провайдер — у `.jsx` (так працює Fast Refresh і правило `only-export-components`).
- **Стилі** — один файл `styles/index.css` у визначеному порядку (база → секції → медіазапити). Каскад залежить від порядку правил, тому розносити CSS по компонентах варто лише разом із перенесенням медіазапитів.

## Як додати

| Що | Куди |
|---|---|
| Нову секцію | `sections/NewSection.jsx` (або папка, якщо є підкомпоненти) → експорт у `sections/index.js` → вставити в `app/App.jsx`. Тексти — в обидва `locales`, пункт меню — у `nav`. Секція з `id` автоматично шле `section_view`. |
| Кнопку дзвінка | `<CallButton source="..." />` або `useOpenCallback()` |
| Нову мову | `locales/xx.js` з тією ж структурою → зареєструвати в `locales/index.js`; перемикач у `Header.jsx` |
| Нову фічу з логікою | `features/<name>/` з `index.js` як публічним API |
| Подію аналітики | `track('event', params)` з `@/shared/analytics/analytics`, додати в таблицю README |
