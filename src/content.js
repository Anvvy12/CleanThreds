// Усі дані та тексти сайту. Значення з TODO — приклади: замініть реальними даними замовника.

export const company = {
  name: 'Чиста нитка',
  phone: '+380 97 134 94 51',
  phoneHref: 'tel:+380971349451',
  viber: 'viber://chat?number=%2B380971349451',
  whatsapp: 'https://wa.me/380971349451',
  telegram: 'https://t.me/chystanytka', // TODO
  minOrder: 50,
}

// Прайс. Ковролін — ціна за м² залежить від площі; меблі — поштучно.
// Назви рядків — у content.uk/en.prices, тут лише числа.
export const prices = {
  carpet: [120, 100, 80, 50], // 50–100 м², 100–300 м², 300–1000 м², понад 1000 м²
  furniture: [250, 400, 1000, 1000], // крісла/стільці/пуфи, диван (текстиль), крісло (шкіра), диван (шкіра)
}

const uk = {
  nav: [
    ['services', 'Послуги'],
    ['prices', 'Ціни'],
    ['results', 'До / після'],
    ['clients', 'Клієнти'],
    ['contacts', 'Контакти'],
  ],
  menu: 'Меню',
  call: 'Замовити дзвінок',
  hero: {
    title1: 'Хімчистка ковроліну',
    title2: 'та меблів, яку',
    mark: 'видно одразу',
    sub: 'Приїжджаємо в офіс чи додому з професійним обладнанням і чистимо на місці. Київ та область, 24/7.',
    facts: [
      ['від 50', 'грн/м²'],
      ['50 м²', 'мін. замовлення'],
      ['60 сек', 'до дзвінка'],
    ],
    prices: 'Дізнатися ціни',
    alt: 'Клінер чистить мʼякий пуф екстрактором',
    badge1: ['Гіпоалергенна хімія', 'безпечна для дітей і тварин'],
    badge2: ['Передзвонимо за 60 сек', 'менеджер онлайн'],
  },
  services: {
    title: 'Що ми',
    mark: 'чистимо',
    from: 'від',
    included: 'Що входить',
    hide: 'Згорнути',
    calc: 'Розрахувати',
    items: [
      {
        id: 'carpet',
        title: 'Хімчистка ковроліну',
        note: 'Офіси, бізнес-центри, ТРЦ',
        price: '50 грн/м²',
        photo: 'photos/office.jpg',
        pos: '50% 60%',
        list: [
          'Сухе чищення пилососом',
          'Аналіз і обробка плям',
          'Роторне чищення з професійними засобами',
          'Екстракція бруду з усієї площі',
          'Полоскання ковроліну з повторною екстракцією',
        ],
      },
      {
        id: 'soft',
        title: 'Мʼякі меблі',
        note: 'Дивани, крісла, стільці, пуфи. Без матраців',
        price: '250 грн/од.',
        photo: 'photos/sofa.jpg',
        pos: '60% 50%',
        list: [
          'Аналіз поверхні та підбір засобу для плям',
          'Виведення плям',
          'Нанесення засобу на всю поверхню',
          'Фізична активація засобу',
          'Полоскання меблів та екстракція бруду',
        ],
      },
      {
        id: 'leather',
        title: 'Меблі зі шкіри',
        note: 'Шкіра та екошкіра',
        price: '1000 грн/од.',
        photo: 'photos/hero.jpg', // TODO: фото шкіряного дивана чи крісла
        pos: '30% 50%',
        list: [
          'Аналіз матеріалу',
          'Підбір засобу',
          'Нанесення засобу',
          'Обробка поверхні',
          'Полоскання',
          'Догляд кондиціонером для шкіри',
        ],
      },
    ],
  },
  prices: {
    title: 'Ціни на',
    mark: 'хімчистку',
    carpet: {
      title: 'Ковролін',
      cols: ['Площа', 'Ціна'],
      rows: ['50–100 м²', '100–300 м²', '300–1000 м²', 'понад 1000 м²'],
      unit: 'грн/м²',
    },
    furniture: {
      title: 'Мʼякі меблі',
      cols: ['Послуга', 'Ціна'],
      rows: [
        ['Офісні крісла, стільці та пуфи', 'грн/од.'],
        ['Дивани (текстиль)', 'грн/пос. місце'],
        ['Крісла (шкіра та екошкіра)', 'грн/од.'],
        ['Дивани (шкіра та екошкіра)', 'грн/пос. місце'],
      ],
    },
    minTitle: 'Мінімальне замовлення — від 50 м²',
    minText: 'Чим більша площа ковроліну, тим нижча ціна за квадратний метр.',
    estTitle: 'Точну суму назве менеджер',
    estText: 'Вона залежить від тканини та ступеня забруднення. Ціну погоджуємо до початку роботи, без прихованих доплат.',
  },
  results: {
    title: 'До та',
    mark: 'після',
    sub: 'Потягніть повзунок, щоб побачити різницю.',
    before: 'До',
    after: 'Після',
    compare: 'Порівняти до і після',
    demo: 'Демонстрація. Тут будуть реальні фото наших робіт.',
    items: [
      { title: 'Мʼякий диван', photo: 'photos/sofa.jpg' },
      { title: 'Офісний ковролін', photo: 'photos/office.jpg' },
    ],
  },
  clients: {
    title: 'Нам',
    mark: 'довіряють',
    sub: 'Бізнес-центри, ТРЦ і громадські простори Києва.',
    list: [
      ['«Оскар»', 'Кінотеатр, ТРЦ «Гулівер»'],
      ['«Форум»', 'Бізнес-центр'],
      ['Музей математики', 'ВДНГ'],
      ['«Поділ Плаза»', 'Бізнес-центр'],
      ['«Парус»', 'Бізнес-центр'],
      ['Михайлівська, 10', 'Бізнес-центр'],
      ['«Астарта»', 'Бізнес-центр'],
      ['Арена Сіті', 'Розважальний комплекс'],
    ],
    casesTitle: 'Виконані роботи',
    cases: [
      { n: '420 м²', title: 'Офіс IT-компанії', text: 'Ковролін у відкритому просторі та переговорних', time: 'за 1 ніч' },
      { n: '40 крісел', title: 'Бізнес-центр', text: 'Офісні крісла та мʼякі зони у лобі', time: 'за 2 дні' },
      { n: '24 дивани', title: 'Ресторан', text: 'Мʼякі меблі в залі та на терасі', time: 'за 1 день' },
    ],
  },
  chemicals: {
    title: 'Чим ми',
    mark: 'чистимо',
    sub: 'Тільки професійні засоби. Склад покажемо до початку роботи.',
    alt: 'Рука в рукавичці тримає розпилювач',
    items: [
      ['Професійна хімія для екстракції', 'Глибоко вимиває бруд із ворсу й не лишає липкого шару.'],
      ['Гіпоалергенні засоби', 'pH-нейтральні, без хлору. Безпечні для дітей і тварин.'],
      ['Ензимні плямовивідники', 'Кава, вино, сліди тварин — без шкоди для волокон.'],
      ['Нейтралізатори запахів', 'Прибирають причину запаху, а не маскують його.'],
    ],
  },
  contacts: {
    title: 'Залиште номер —',
    mark: 'передзвонимо',
    sub: 'Порахуємо вартість і домовимося про зручний час.',
    hours: 'Щодня 8:00–21:00, виїзд 24/7',
    write: 'Або напишіть:',
  },
  form: {
    title: 'Замовити дзвінок',
    sub: 'Передзвонимо за 60 секунд та назвемо вартість.',
    name: 'Імʼя',
    namePh: 'Як до вас звертатися',
    phone: 'Телефон',
    phoneError: 'Вкажіть коректний номер, наприклад +380 67 123 45 67',
    submit: 'Чекаю дзвінка',
    sending: 'Надсилаємо…',
    fail: 'Не вдалося надіслати. Спробуйте ще раз або зателефонуйте нам.',
    doneTitle: 'Дякуємо! Заявку прийнято',
    doneText: 'Менеджер передзвонить вам протягом 60 секунд.',
    again: 'Надіслати ще одну',
    ok: 'Добре',
    consent: 'Натискаючи кнопку, ви погоджуєтесь на обробку персональних даних.',
    close: 'Закрити',
  },
  footer: 'Клінінгова компанія: хімчистка ковроліну, мʼяких меблів і меблів зі шкіри. Київ та область.',
}

const en = {
  nav: [
    ['services', 'Services'],
    ['prices', 'Prices'],
    ['results', 'Before / after'],
    ['clients', 'Clients'],
    ['contacts', 'Contacts'],
  ],
  menu: 'Menu',
  call: 'Request a call',
  hero: {
    title1: 'Carpet and furniture',
    title2: 'cleaning you can',
    mark: 'see right away',
    sub: 'We come to your office or home with professional equipment and clean on site. Kyiv and region, 24/7.',
    facts: [
      ['from 50', 'UAH/m²'],
      ['50 m²', 'min. order'],
      ['60 sec', 'to call back'],
    ],
    prices: 'See prices',
    alt: 'Cleaner cleaning an upholstered ottoman with an extractor',
    badge1: ['Hypoallergenic products', 'safe for kids and pets'],
    badge2: ['Call back in 60 sec', 'manager online'],
  },
  services: {
    title: 'What we',
    mark: 'clean',
    from: 'from',
    included: 'What’s included',
    hide: 'Hide',
    calc: 'Get a price',
    items: [
      {
        id: 'carpet',
        title: 'Carpet cleaning',
        note: 'Offices, business centres, malls',
        price: '50 UAH/m²',
        photo: 'photos/office.jpg',
        pos: '50% 60%',
        list: [
          'Dry vacuuming',
          'Stain analysis and treatment',
          'Rotary cleaning with professional products',
          'Dirt extraction from the whole area',
          'Rinsing with a second extraction',
        ],
      },
      {
        id: 'soft',
        title: 'Upholstery',
        note: 'Sofas, armchairs, chairs, poufs. No mattresses',
        price: '250 UAH/item',
        photo: 'photos/sofa.jpg',
        pos: '60% 50%',
        list: [
          'Surface analysis and stain product choice',
          'Stain removal',
          'Product applied to the whole surface',
          'Mechanical agitation of the product',
          'Rinsing and dirt extraction',
        ],
      },
      {
        id: 'leather',
        title: 'Leather furniture',
        note: 'Leather and faux leather',
        price: '1000 UAH/item',
        photo: 'photos/hero.jpg',
        pos: '30% 50%',
        list: [
          'Material analysis',
          'Product choice',
          'Product application',
          'Surface treatment',
          'Rinsing',
          'Leather conditioner',
        ],
      },
    ],
  },
  prices: {
    title: 'Our',
    mark: 'prices',
    carpet: {
      title: 'Carpet',
      cols: ['Area', 'Price'],
      rows: ['50–100 m²', '100–300 m²', '300–1000 m²', 'over 1000 m²'],
      unit: 'UAH/m²',
    },
    furniture: {
      title: 'Upholstered furniture',
      cols: ['Service', 'Price'],
      rows: [
        ['Office chairs, chairs and poufs', 'UAH/item'],
        ['Sofas (fabric)', 'UAH/seat'],
        ['Armchairs (leather, faux leather)', 'UAH/item'],
        ['Sofas (leather, faux leather)', 'UAH/seat'],
      ],
    },
    minTitle: 'Minimum order — from 50 m²',
    minText: 'The larger the carpet area, the lower the price per square metre.',
    estTitle: 'The manager confirms the exact price',
    estText: 'It depends on the fabric and how dirty it is. We agree the price before we start, with no hidden extras.',
  },
  results: {
    title: 'Before and',
    mark: 'after',
    sub: 'Drag the slider to see the difference.',
    before: 'Before',
    after: 'After',
    compare: 'Compare before and after',
    demo: 'Demo. Real photos of our work will go here.',
    items: [
      { title: 'Sofa', photo: 'photos/sofa.jpg' },
      { title: 'Office carpet', photo: 'photos/office.jpg' },
    ],
  },
  clients: {
    title: 'Trusted by',
    mark: 'our clients',
    sub: 'Business centres, malls and public venues in Kyiv.',
    list: [
      ['Oscar', 'Cinema, Gulliver mall'],
      ['Forum', 'Business centre'],
      ['Museum of Mathematics', 'VDNH'],
      ['Podil Plaza', 'Business centre'],
      ['Parus', 'Business centre'],
      ['Mykhailivska, 10', 'Business centre'],
      ['Astarta', 'Business centre'],
      ['Arena City', 'Entertainment complex'],
    ],
    casesTitle: 'Completed projects',
    cases: [
      { n: '420 m²', title: 'IT company office', text: 'Carpet in open space and meeting rooms', time: 'in 1 night' },
      { n: '40 chairs', title: 'Business centre', text: 'Office chairs and lobby lounge areas', time: 'in 2 days' },
      { n: '24 sofas', title: 'Restaurant', text: 'Upholstery in the hall and on the terrace', time: 'in 1 day' },
    ],
  },
  chemicals: {
    title: 'What we',
    mark: 'clean with',
    sub: 'Professional products only. We show the ingredients before we start.',
    alt: 'Gloved hand holding a spray bottle',
    items: [
      ['Professional extraction chemicals', 'Wash dirt out of the pile and leave no sticky residue.'],
      ['Hypoallergenic products', 'pH-neutral, chlorine-free. Safe for kids and pets.'],
      ['Enzyme stain removers', 'Coffee, wine, pet marks — without harming fibres.'],
      ['Odour neutralisers', 'Remove the cause of the odour instead of masking it.'],
    ],
  },
  contacts: {
    title: 'Leave your number —',
    mark: 'we’ll call back',
    sub: 'We’ll work out the price and agree on a convenient time.',
    hours: 'Daily 8:00–21:00, call-outs 24/7',
    write: 'Or message us:',
  },
  form: {
    title: 'Request a call',
    sub: 'We call back within 60 seconds and tell you the price.',
    name: 'Name',
    namePh: 'Your name',
    phone: 'Phone',
    phoneError: 'Enter a valid number, e.g. +380 67 123 45 67',
    submit: 'Call me back',
    sending: 'Sending…',
    fail: 'Could not send. Please try again or call us.',
    doneTitle: 'Thank you! Request received',
    doneText: 'A manager will call you back within 60 seconds.',
    again: 'Send another',
    ok: 'OK',
    consent: 'By pressing the button you agree to the processing of your personal data.',
    close: 'Close',
  },
  footer: 'Cleaning company: carpet, upholstery and leather furniture. Kyiv and region.',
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

export const content = { uk, en }
