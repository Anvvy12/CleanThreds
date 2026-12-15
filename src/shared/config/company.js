// Бізнес-дані компанії: контакти, ціни, логотипи клієнтів. Не залежать від мови.
// Значення з TODO — приклади: замініть реальними даними замовника.

export const company = {
  name: 'Чиста нитка',
  phone: '+380 97 134 94 51',
  phoneHref: 'tel:+380971349451',
  email: 'support@chista-nytka.com',
  viber: 'viber://chat?number=%2B380971349451',
  whatsapp: 'https://wa.me/380971349451',
  // Telegram: відкриває чат за номером телефону. Якщо в акаунта є @username — краще 'https://t.me/username'
  telegram: 'https://t.me/+380971349451',
  minOrder: 50,
}

// Google Analytics 4 (ID публічний). Рахуємо лише основний сайт — без демо, GitHub Pages і localhost
export const analytics = {
  gaId: 'G-FW207RZ44N',
  hosts: ['chista-nytka.com', 'www.chista-nytka.com'],
}

// Прайс. Ковролін — ціна за м² залежить від площі; меблі — поштучно.
// Назви рядків — у shared/i18n/locales (prices), тут лише числа.
export const prices = {
  carpet: [120, 100, 80, 50], // 50–100 м², 100–300 м², 300–1000 м², понад 1000 м²
  furniture: [250, 600, 1000, 1000], // крісла/стільці/пуфи, диван (текстиль), крісло (шкіра), диван (шкіра)
}

// Логотипи клієнтів (порядок — як у clients.list). Файли — у public/clients/, взяті з офіційних сайтів клієнтів.
// dark: true — білий логотип, на білій картці показуємо його темним (CSS-фільтр).
// null — логотипа немає, показуємо монограму.
// TODO: «Форум» (уточнити, який БЦ), «Михайлівська, 10» і «Арена Сіті» — логотипи від замовника.
export const clientLogos = [
  { src: 'clients/oskar.svg' }, // oskar.kyiv.ua
  null, // БЦ «Форум»
  { src: 'clients/kuboid.png', dark: true }, // mathmuseum.com.ua
  { src: 'clients/podil-plaza.png' }, // podilplaza.com
  { src: 'clients/parus.png' }, // paruskyiv.com
  null, // Михайлівська, 10
  { src: 'clients/astarta.png', dark: true }, // abc-kyiv.com
  null, // Арена Сіті
]
