// Усі дані та тексти сайту. Значення з TODO — приклади: замініть реальними даними замовника.

export const company = {
  name: 'Clean Threads', // TODO
  phone: '+380 67 000 00 00', // TODO
  phoneHref: 'tel:+380670000000', // TODO
  viber: 'viber://chat?number=%2B380670000000', // TODO
  telegram: 'https://t.me/cleanthreads', // TODO
  minOrder: 50,
}

// Ціни за м² (TODO: погодити з замовником). id використовується і в картках, і в прайсі.
const priceRows = {
  carpet: [35, 45, 40],
  soft: [120, 110, 150],
  office: [90, 100, 70],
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
      ['від 35', 'грн/м²'],
      ['від 50', 'м² замовлення'],
      ['1 хв', 'до дзвінка'],
    ],
    prices: 'Дізнатися ціни',
    alt: 'Клінер чистить мʼякий пуф екстрактором',
    badge1: ['Безпечна хімія', 'для дітей і тварин'],
    badge2: ['Передзвонимо за 1 хв', 'менеджер онлайн'],
  },
  services: {
    title: 'Що ми',
    mark: 'чистимо',
    from: 'від',
    unit: 'грн/м²',
    included: 'Що входить',
    hide: 'Згорнути',
    calc: 'Розрахувати',
    items: [
      {
        id: 'carpet',
        title: 'Хімчистка ковроліну',
        photo: '/photos/office.jpg',
        pos: '50% 60%',
        list: ['Сухе прибирання пилососом', 'Виведення плям', 'Екстракторне прання', 'Сушіння та дезодорація'],
      },
      {
        id: 'soft',
        title: 'Мʼякі меблі',
        photo: '/photos/sofa.jpg',
        pos: '60% 50%',
        list: ['Дивани, крісла, матраци', 'Тканина, велюр, шкіра', 'Ензимне виведення плям', 'Усунення запахів'],
      },
      {
        id: 'office',
        title: 'Офісні меблі',
        photo: '/photos/hero.jpg', // TODO: окреме фото офісного крісла
        pos: '30% 50%',
        list: ['Офісні крісла та стільці', 'Мʼякі зони й пуфи', 'Тканинні перегородки', 'Робота вночі та у вихідні'],
      },
    ],
  },
  prices: {
    title: 'Ціни',
    mark: 'за м²',
    colService: 'Послуга',
    colPrice: 'Ціна, грн/м²',
    groups: {
      carpet: ['Офісний ковролін, короткий ворс', 'Ковролін із довгим ворсом', 'Ковролінова плитка'],
      soft: ['Дивани та крісла', 'Матраци', 'Шкіра та екошкіра'],
      office: ['Офісні крісла та стільці', 'Мʼякі зони, пуфи, банкетки', 'Тканинні перегородки'],
    },
    groupTitles: { carpet: 'Ковролін', soft: 'Мʼякі меблі', office: 'Офісні меблі' },
    from: 'від',
    minTitle: 'Мінімальне замовлення — від 50 м²',
    minText: 'Ковролін і меблі можна обʼєднати в одне замовлення, щоб набрати потрібну площу.',
    estTitle: 'Ціна орієнтовна, і ось чому',
    estText: 'Остаточна сума залежить від площі, типу тканини та забруднення. Менеджер назве її під час дзвінка — без прихованих доплат.',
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
      { title: 'Мʼякий диван', photo: '/photos/sofa.jpg' },
      { title: 'Офісний ковролін', photo: '/photos/office.jpg' },
    ],
  },
  clients: {
    title: 'Нам',
    mark: 'довіряють',
    sub: 'Офіси, бізнес-центри, готелі та заклади Києва.',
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
    sub: 'Передзвонимо за хвилину та назвемо вартість.',
    name: 'Імʼя',
    namePh: 'Як до вас звертатися',
    phone: 'Телефон',
    phoneError: 'Вкажіть коректний номер, наприклад +380 67 123 45 67',
    submit: 'Чекаю дзвінка',
    sending: 'Надсилаємо…',
    fail: 'Не вдалося надіслати. Спробуйте ще раз або зателефонуйте нам.',
    doneTitle: 'Дякуємо! Заявку прийнято',
    doneText: 'Менеджер передзвонить вам протягом хвилини.',
    again: 'Надіслати ще одну',
    ok: 'Добре',
    consent: 'Натискаючи кнопку, ви погоджуєтесь на обробку персональних даних.',
    close: 'Закрити',
  },
  footer: 'Хімчистка ковроліну, мʼяких та офісних меблів. Київ та область.',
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
      ['from 35', 'UAH/m²'],
      ['from 50', 'm² per order'],
      ['1 min', 'to call back'],
    ],
    prices: 'See prices',
    alt: 'Cleaner cleaning an upholstered ottoman with an extractor',
    badge1: ['Safe products', 'for kids and pets'],
    badge2: ['Call back in 1 min', 'manager online'],
  },
  services: {
    title: 'What we',
    mark: 'clean',
    from: 'from',
    unit: 'UAH/m²',
    included: 'What’s included',
    hide: 'Hide',
    calc: 'Get a price',
    items: [
      {
        id: 'carpet',
        title: 'Carpet cleaning',
        photo: '/photos/office.jpg',
        pos: '50% 60%',
        list: ['Dry vacuuming', 'Stain removal', 'Hot water extraction', 'Drying and deodorising'],
      },
      {
        id: 'soft',
        title: 'Upholstery',
        photo: '/photos/sofa.jpg',
        pos: '60% 50%',
        list: ['Sofas, armchairs, mattresses', 'Fabric, velour, leather', 'Enzyme stain removal', 'Odour removal'],
      },
      {
        id: 'office',
        title: 'Office furniture',
        photo: '/photos/hero.jpg',
        pos: '30% 50%',
        list: ['Office chairs', 'Lounge areas and poufs', 'Fabric partitions', 'Nights and weekends'],
      },
    ],
  },
  prices: {
    title: 'Prices',
    mark: 'per m²',
    colService: 'Service',
    colPrice: 'Price, UAH/m²',
    groups: {
      carpet: ['Office carpet, short pile', 'Long-pile carpet', 'Carpet tiles'],
      soft: ['Sofas and armchairs', 'Mattresses', 'Leather and faux leather'],
      office: ['Office chairs', 'Lounge areas, poufs, benches', 'Fabric partitions'],
    },
    groupTitles: { carpet: 'Carpet', soft: 'Upholstery', office: 'Office furniture' },
    from: 'from',
    minTitle: 'Minimum order — from 50 m²',
    minText: 'Carpet and furniture can be combined in one order to reach the minimum area.',
    estTitle: 'Prices are approximate, here’s why',
    estText: 'The final price depends on the area, fabric and how dirty it is. The manager confirms it on the call, with no hidden extras.',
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
      { title: 'Sofa', photo: '/photos/sofa.jpg' },
      { title: 'Office carpet', photo: '/photos/office.jpg' },
    ],
  },
  clients: {
    title: 'Trusted by',
    mark: 'our clients',
    sub: 'Offices, business centres, hotels and restaurants in Kyiv.',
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
    sub: 'We call back within a minute and tell you the price.',
    name: 'Name',
    namePh: 'Your name',
    phone: 'Phone',
    phoneError: 'Enter a valid number, e.g. +380 67 123 45 67',
    submit: 'Call me back',
    sending: 'Sending…',
    fail: 'Could not send. Please try again or call us.',
    doneTitle: 'Thank you! Request received',
    doneText: 'A manager will call you back within a minute.',
    again: 'Send another',
    ok: 'OK',
    consent: 'By pressing the button you agree to the processing of your personal data.',
    close: 'Close',
  },
  footer: 'Carpet, upholstery and office furniture cleaning. Kyiv and region.',
}

// TODO: реальні логотипи клієнтів (зараз — назви-приклади)
export const clients = ['Horizon BC', 'IT Hub', 'Coworking 12', 'Hotel Dnipro', 'Zerno Café', 'Vita Clinic']

export const content = { uk, en }
export { priceRows }
