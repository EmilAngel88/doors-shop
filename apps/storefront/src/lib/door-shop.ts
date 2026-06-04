import { HttpTypes } from "@medusajs/types"

export const COMPANY_INFO = {
  name: "Империя Дверей",
  phone: "+7 (918) 625-38-38",
  phoneHref: "tel:+79186253838",
  whatsappHref: "https://wa.me/79186253838",
  telegramHref: "https://t.me/imperiyadoor",
  address: "Краснодарский край, Краснодар",
  scheduleWeekdays: "пн-пт 09:00 - 17:00",
  scheduleWeekend: "сб-вс 09:00 - 17:00",
  email: "sale@imperiyadoor.ru",
} as const

export const MAIN_NAV_LINKS = [
  { href: "/", label: "Главная" },
  { href: "/store", label: "Каталог" },
  { href: "/services", label: "Услуги" },
  { href: "/catalog/ferroni", label: "Ferroni" },
  { href: "/catalog/moi-dveri", label: "Мои Двери" },
  { href: "/promotions", label: "Акции" },
  { href: "/about", label: "О компании" },
  { href: "/contacts", label: "Контакты" },
]

export const DOOR_BENEFITS = [
  "Подбор входных и межкомнатных дверей под интерьер и бюджет",
  "Замер, доставка, монтаж и сопровождение заказа одним менеджером",
  "Изготовление нестандартных размеров и подбор комплектующих",
  "Подбор покрытий, фурнитуры, доборов и наличников в одном заказе",
]

export const SERVICE_CARDS = [
  {
    slug: "measurement",
    title: "Выездной замер",
    label: "Бесплатный старт проекта",
    description:
      "Проверяем проём, стены, доборы, сторону открывания и монтажные ограничения до оформления заказа.",
    bullets: [
      "Фиксация размеров и монтажных узлов",
      "Понимание по доборам, наличникам и откосам",
      "Снижение риска ошибки по комплектации",
    ],
  },
  {
    slug: "installation",
    title: "Монтаж и демонтаж",
    label: "Под ключ",
    description:
      "Организуем установку входных и межкомнатных дверей с учётом типа стен, напольных покрытий и чистовой отделки.",
    bullets: [
      "Монтаж под тип проёма и материал стены",
      "Демонтаж старой двери по согласованию",
      "Финальная проверка примыкания и фурнитуры",
    ],
  },
  {
    slug: "custom-size",
    title: "Нестандартные размеры",
    label: "Для сложных объектов",
    description:
      "Подбираем решение под высокий, широкий или нестандартный проём и заранее считаем сроки изготовления.",
    bullets: [
      "Подбор по размерам и ограничению объекта",
      "Согласование покрытий и фурнитуры",
      "Расчёт сроков и полной сметы до запуска",
    ],
  },
]

export const WORKFLOW_STEPS = [
  {
    title: "Собираем задачу",
    description:
      "Понимаем, какие двери нужны: входные или межкомнатные, под какой интерьер, бюджет и сроки.",
  },
  {
    title: "Делаем замер",
    description:
      "Фиксируем размеры, монтажные особенности, погонаж и всё, что влияет на итоговую комплектацию.",
  },
  {
    title: "Считаем смету",
    description:
      "Подбираем серию, покрытие, фурнитуру, доборы, монтаж и доставку в одной заявке.",
  },
  {
    title: "Подтверждаем и устанавливаем",
    description:
      "После согласования запускаем заказ, контролируем доставку и доводим объект до установки.",
  },
]

export const COMMERCIAL_PROMISES = [
  {
    title: "Бесплатный замер",
    text: "Проверяем проём и состав комплекта до оформления заказа, чтобы не потерять деньги на переделках.",
  },
  {
    title: "Монтаж под ключ",
    text: "Берём на себя установку, подъём, демонтаж и доведение двери до рабочего состояния на объекте.",
  },
  {
    title: "Смета до подтверждения",
    text: "До оплаты показываем, из чего состоит расчёт: полотно, коробка, погонаж, доставка и монтаж.",
  },
  {
    title: "Один менеджер на заказ",
    text: "Клиент не прыгает между отделами: каталог, замер, монтаж и подтверждение ведёт один человек.",
  },
] as const

export const SHOWROOM_FACTS = [
  "Входные и межкомнатные двери в одном проекте",
  "Подбор под квартиру, частный дом и коммерческий объект",
  "Работаем со стандартными и нестандартными проёмами",
  "Помогаем собрать комплект: полотно, коробка, доборы, наличники, фурнитура",
] as const

export const SHOWROOM_REASONS = [
  {
    title: "Подбор под объект, а не по одной картинке",
    text: "Сначала уточняем, куда ставится дверь: квартира, дом, офис, проходная зона, спальня или кабинет. От этого меняются серия, покрытие и комплектация.",
  },
  {
    title: "Сразу считаем сопутствующие элементы",
    text: "Для двери почти всегда важны коробка, наличники, доборы, замки, ручки, петли и сценарий монтажа. Поэтому считаем не только полотно.",
  },
  {
    title: "Держим заказ до установки",
    text: "Клиент не остаётся один после выбора модели. Мы сопровождаем замер, подтверждение сметы, доставку и монтаж на объекте.",
  },
] as const

export const SERVICE_GUARANTEES = [
  "Бесплатно подскажем, нужен ли замер до заказа",
  "Смета собирается до подтверждения оплаты",
  "Монтаж и подъём не теряются в переписке, а фиксируются в заявке",
  "Нестандартный проём обсуждаем до оформления, а не после доставки",
] as const

export const CONTACT_SCENARIOS = [
  {
    title: "Нужна только консультация",
    text: "Подойдёт, если вы ещё выбираете между входной и межкомнатной дверью, серией, покрытием и бюджетом.",
  },
  {
    title: "Есть готовый список проёмов",
    text: "Поможем быстро собрать комплектацию по комнатам или по объекту: полотна, коробки, доборы и фурнитура.",
  },
  {
    title: "Нужен замер и монтаж",
    text: "Сразу отметим это в заявке и подскажем, какие данные лучше подготовить до разговора с менеджером.",
  },
] as const

export const PROMOTION_SCENARIOS = [
  {
    title: "Объектная комплектация",
    text: "Если дверей несколько, собираем единый расчёт по моделям, погонажу, фурнитуре, доставке и монтажу.",
  },
  {
    title: "Замер при заказе с установкой",
    text: "Для заказов с монтажом замер помогает сократить риск ошибки по проёму, открыванию и доборам.",
  },
  {
    title: "Нестандартные размеры",
    text: "Если проём не типовой, заранее обсуждаем сроки, доборы, монтажную схему и ограничения объекта.",
  },
] as const

export const FAQ_ITEMS = [
  {
    question: "Можно ли сначала выбрать двери, а потом вызвать замерщика?",
    answer:
      "Да. Часто клиент сначала смотрит серии и бюджет, а затем подтверждает замер. Но перед финальным оформлением двери под нестандартный проём замер лучше не пропускать.",
  },
  {
    question: "Что входит в расчёт кроме полотна?",
    answer:
      "Обычно считаем коробку, наличники, доборы, фурнитуру, замки, ручки, доставку, подъём и монтаж. Для входных дверей отдельно смотрим сценарий проёма и условия установки.",
  },
  {
    question: "Можно ли собрать заказ сразу на несколько помещений?",
    answer:
      "Да. Это один из базовых сценариев: собрать межкомнатные двери на квартиру или объект одним расчётом, чтобы не потерять единый стиль и состав комплектующих.",
  },
  {
    question: "Что делать, если нужен нестандартный размер?",
    answer:
      "Оставьте заявку с комментарием по проёму или запросите замер. Мы заранее проверим, подойдёт ли готовая серия, или нужен отдельный сценарий под заказ.",
  },
] as const

export const CATALOG_NAV_LINKS = [
  { href: "/catalog/ferroni", label: "Входные двери Ferroni" },
  { href: "/catalog/moi-dveri", label: "Межкомнатные двери Мои Двери" },
  { href: "/store?branch=ferroni", label: "Подборки входных дверей" },
  { href: "/store?branch=moi-dveri", label: "Подборки межкомнатных дверей" },
  { href: "/services", label: "Замер и монтаж" },
  { href: "/request", label: "Заявка на подбор" },
]

const metadataLabels: Record<string, string> = {
  manufacturer: "Производитель",
  collection: "Коллекция",
  coating: "Покрытие",
  material: "Материал",
  color: "Цвет",
  style: "Стиль",
  opening: "Открывание",
  width: "Ширина",
  height: "Высота",
  size: "Размер",
  thickness: "Толщина полотна",
  box_thickness: "Толщина короба",
  insulation: "Наполнитель",
  seals: "Контуры уплотнения",
  lock: "Замки",
  glass: "Остекление",
  mirror: "Зеркало",
  thermal_break: "Терморазрыв",
  installation: "Монтаж",
  warranty: "Гарантия",
  custom_size: "Нестандартный размер",
}

const metadataAliases: Record<string, string[]> = {
  manufacturer: ["manufacturer", "brand", "factory"],
  collection: ["collection", "series"],
  coating: ["coating", "cover", "finish"],
  material: ["material"],
  color: ["color", "shade"],
  style: ["style"],
  opening: ["opening", "opening_side", "swing"],
  width: ["width", "door_width"],
  height: ["height", "door_height"],
  size: ["size", "dimensions"],
  thickness: ["thickness", "leaf_thickness", "door_leaf_thickness"],
  box_thickness: ["box_thickness", "frame_thickness"],
  insulation: ["insulation", "filler"],
  seals: ["seals", "seal_count"],
  lock: ["lock", "locks"],
  glass: ["glass", "glazing"],
  mirror: ["mirror"],
  thermal_break: ["thermal_break", "termobreak"],
  installation: ["installation", "mounting"],
  warranty: ["warranty"],
  custom_size: ["custom_size", "made_to_measure", "nonstandard"],
}

const getMetadataValue = (
  product: HttpTypes.StoreProduct,
  keys: string[]
): string | null => {
  const metadata = (product.metadata ?? {}) as Record<string, unknown>

  for (const key of keys) {
    const value = metadata[key]

    if (typeof value === "string" && value.trim()) {
      return value
    }

    if (typeof value === "number") {
      return String(value)
    }

    if (typeof value === "boolean") {
      return value ? "Да" : "Нет"
    }
  }

  return null
}

export const getProductBadge = (product: HttpTypes.StoreProduct) => {
  const metadata = (product.metadata ?? {}) as Record<string, unknown>

  if (metadata.hit || metadata.best_seller) {
    return "Хит продаж"
  }

  if (metadata.new || metadata.is_new) {
    return "Новинка"
  }

  if (metadata.sale || metadata.promo) {
    return "Акция"
  }

  if (metadata.custom_size || metadata.made_to_measure) {
    return "Под заказ"
  }

  return product.collection?.title ?? null
}

export const getProductFacts = (product: HttpTypes.StoreProduct) => {
  return Object.entries(metadataAliases)
    .map(([labelKey, aliases]) => {
      const value = getMetadataValue(product, aliases)

      if (!value) {
        return null
      }

      return {
        label: metadataLabels[labelKey] ?? labelKey,
        value,
      }
    })
    .filter((item): item is { label: string; value: string } => Boolean(item))
}

export const getProductSignals = (product: HttpTypes.StoreProduct) => {
  const metadata = (product.metadata ?? {}) as Record<string, unknown>
  const items: string[] = []

  const push = (value?: string | null) => {
    if (!value) {
      return
    }

    if (!items.includes(value)) {
      items.push(value)
    }
  }

  const style = getMetadataValue(product, metadataAliases.style)
  const coating = getMetadataValue(product, metadataAliases.coating)
  const color = getMetadataValue(product, metadataAliases.color)

  push(style)

  if (style?.toLowerCase().includes("loft")) {
    push("Loft")
  }

  if (getMetadataValue(product, metadataAliases.glass) === "Да") {
    push("Со стеклом")
  }

  if (getMetadataValue(product, metadataAliases.mirror) === "Да") {
    push("С зеркалом")
  }

  if (getMetadataValue(product, metadataAliases.thermal_break) === "Да") {
    push("Терморазрыв")
  }

  if (
    getMetadataValue(product, metadataAliases.custom_size) === "Да" ||
    getMetadataValue(product, ["made_to_measure"]) === "Да"
  ) {
    push("Под заказ")
  }

  if (coating) {
    push(coating)
  }

  if (
    color &&
    ["Светлый ясень", "Слоновая кость", "Графит"].every(
      (known) => color !== known
    )
  ) {
    push(color)
  }

  if (metadata.sale || metadata.promo) {
    push("Акция")
  }

  if (metadata.hit) {
    push("Хит")
  }

  return items.slice(0, 5)
}

export const getProductScenarioLabel = (product: HttpTypes.StoreProduct) => {
  const metadata = (product.metadata ?? {}) as Record<string, unknown>
  const category = getDoorCategoryLabel(product)
  const collection = getMetadataValue(product, metadataAliases.collection)

  if (category === "Входные двери") {
    if (getMetadataValue(product, metadataAliases.mirror) === "Да") {
      return "Для квартиры и прихожей"
    }

    if (getMetadataValue(product, metadataAliases.thermal_break) === "Да") {
      return "Для частного дома"
    }

    if (metadata.hit) {
      return "Усиленное решение"
    }

    return "Квартира и тёплый тамбур"
  }

  if (getMetadataValue(product, metadataAliases.glass) === "Да") {
    return "Гостиная и проходные зоны"
  }

  if (String(collection || "").toLowerCase().includes("акцент")) {
    return "Студия, кабинет, акцентный интерьер"
  }

  return "Спальня, кабинет, жилые комнаты"
}

export const getProductEstimateItems = (product: HttpTypes.StoreProduct) => {
  const category = getDoorCategoryLabel(product)
  const glass = getMetadataValue(product, metadataAliases.glass) === "Да"
  const mirror = getMetadataValue(product, metadataAliases.mirror) === "Да"
  const thermalBreak =
    getMetadataValue(product, metadataAliases.thermal_break) === "Да"

  if (category === "Входные двери") {
    const items = [
      "Полотно и коробка под ваш проём",
      "Основной комплект замков и ручка",
      "Доставка, подъём и монтаж по смете",
    ]

    if (thermalBreak) {
      items.push("Проверка наружного режима и теплового контура")
    }

    if (mirror) {
      items.push("Согласование панели с зеркалом и отделки прихожей")
    }

    return items
  }

  const items = [
    "Полотно, коробка, наличники и доборы",
    "Петли, ручка и защёлка под сценарий помещения",
    "Монтаж межкомнатной двери под ключ",
  ]

  if (glass) {
    items.push("Подбор стеклянной вставки и безопасной фурнитуры")
  }

  return items
}

export const getProductOrderFlow = (product: HttpTypes.StoreProduct) => {
  const category = getDoorCategoryLabel(product)

  if (category === "Входные двери") {
    return [
      "Фиксируем адрес, тип проёма и сценарий эксплуатации",
      "Подтверждаем комплектацию по замкам, панели и доставке",
      "Согласовываем монтаж и дату установки",
    ]
  }

  return [
    "Собираем размеры, количество проёмов и состав комнат",
    "Подтверждаем покрытие, погонаж и фурнитуру",
    "Согласовываем монтаж, доставку и финальную смету",
  ]
}

export const getProductMountingChecklist = (product: HttpTypes.StoreProduct) => {
  const category = getDoorCategoryLabel(product)
  const thermalBreak =
    getMetadataValue(product, metadataAliases.thermal_break) === "Да"

  if (category === "Входные двери") {
    const items = [
      "Ширина и высота проёма, состояние стен и откосов",
      "Сторона открывания и удобство прохода",
      "Подъём, занос и доступ на этаж",
    ]

    if (thermalBreak) {
      items.push("Условия улицы, тамбура и теплового примыкания")
    }

    return items
  }

  return [
    "Толщина стены и состав погонажа",
    "Сторона открывания и расстановка мебели",
    "Чистовая отделка пола и уровень примыкания",
  ]
}

export const getDoorCategoryLabel = (product: HttpTypes.StoreProduct) => {
  const category = product.categories?.[0]?.name

  if (category) {
    return category
  }

  if (product.type?.value) {
    return product.type.value
  }

  return "Двери"
}

const PRODUCT_FALLBACK_IMAGE_MAP: Record<string, string[]> = {
  "ferroni-city-comfort": [
    "/product-fallbacks/ferroni-city-comfort-1.png",
    "/product-fallbacks/ferroni-city-comfort-2.png",
    "/product-fallbacks/ferroni-city-comfort-3.png",
  ],
  "ferroni-thermo-house": [
    "/product-fallbacks/ferroni-thermo-house-1.png",
    "/product-fallbacks/ferroni-thermo-house-2.png",
    "/product-fallbacks/ferroni-thermo-house-3.png",
  ],
  "ferroni-mirror-hall": [
    "/product-fallbacks/ferroni-mirror-hall-1.png",
    "/product-fallbacks/ferroni-mirror-hall-2.png",
    "/product-fallbacks/ferroni-mirror-hall-3.png",
  ],
  "ferroni-guard-slate": [
    "/product-fallbacks/ferroni-guard-slate-1.png",
    "/product-fallbacks/ferroni-guard-slate-2.png",
    "/product-fallbacks/ferroni-guard-slate-3.png",
  ],
  "ferroni-cottage-oak": [
    "/product-fallbacks/ferroni-cottage-oak-1.png",
    "/product-fallbacks/ferroni-cottage-oak-2.png",
    "/product-fallbacks/ferroni-cottage-oak-3.png",
  ],
  "ferroni-urban-graphite": [
    "/product-fallbacks/ferroni-urban-graphite-1.png",
    "/product-fallbacks/ferroni-urban-graphite-2.png",
    "/product-fallbacks/ferroni-urban-graphite-3.png",
  ],
  "moi-dveri-linea": [
    "/product-fallbacks/moi-dveri-linea-1.png",
    "/product-fallbacks/moi-dveri-linea-2.png",
    "/product-fallbacks/moi-dveri-linea-3.png",
  ],
  "moi-dveri-classic-glass": [
    "/product-fallbacks/moi-dveri-classic-glass-1.png",
    "/product-fallbacks/moi-dveri-classic-glass-2.png",
    "/product-fallbacks/moi-dveri-classic-glass-3.png",
  ],
  "moi-dveri-loft-panel": [
    "/product-fallbacks/moi-dveri-loft-panel-1.png",
    "/product-fallbacks/moi-dveri-loft-panel-2.png",
    "/product-fallbacks/moi-dveri-loft-panel-3.png",
  ],
  "moi-dveri-neo-ash": [
    "/product-fallbacks/moi-dveri-neo-ash-1.png",
    "/product-fallbacks/moi-dveri-neo-ash-2.png",
    "/product-fallbacks/moi-dveri-neo-ash-3.png",
  ],
  "moi-dveri-veranda-light": [
    "/product-fallbacks/moi-dveri-veranda-light-1.png",
    "/product-fallbacks/moi-dveri-veranda-light-2.png",
    "/product-fallbacks/moi-dveri-veranda-light-3.png",
  ],
  "moi-dveri-studio-black-glass": [
    "/product-fallbacks/moi-dveri-studio-black-glass-1.png",
    "/product-fallbacks/moi-dveri-studio-black-glass-2.png",
    "/product-fallbacks/moi-dveri-studio-black-glass-3.png",
  ],
}

const FERRONI_FALLBACK_IMAGE = "/catalog-preview/ferroni-cover.png"
const MOI_DVERI_FALLBACK_IMAGE = "/catalog-preview/moi-dveri-cover.png"

type ProductImageSource = {
  handle?: string | null
  title?: string | null
  metadata?: Record<string, unknown> | null
}

export const getDoorCatalogFallbackImage = (
  product: ProductImageSource
): string | null => {
  const handle = product.handle?.toLowerCase() || ""
  const title = product.title?.toLowerCase() || ""
  const manufacturer = String(product.metadata?.manufacturer || "").toLowerCase()

  if (handle && PRODUCT_FALLBACK_IMAGE_MAP[handle]?.length) {
    return PRODUCT_FALLBACK_IMAGE_MAP[handle][0]
  }

  if (
    handle.startsWith("ferroni-") ||
    title.includes("ferroni") ||
    manufacturer.includes("ferroni")
  ) {
    return FERRONI_FALLBACK_IMAGE
  }

  if (
    handle.startsWith("moi-dveri-") ||
    title.includes("мои двери") ||
    manufacturer.includes("мои двери")
  ) {
    return MOI_DVERI_FALLBACK_IMAGE
  }

  return null
}

export const getDoorCatalogFallbackImages = (
  product: ProductImageSource
): string[] => {
  const handle = product.handle?.toLowerCase() || ""

  if (handle && PRODUCT_FALLBACK_IMAGE_MAP[handle]?.length) {
    return PRODUCT_FALLBACK_IMAGE_MAP[handle]
  }

  const fallback = getDoorCatalogFallbackImage(product)

  return fallback ? [fallback] : []
}

export const getProductImageSet = (product: HttpTypes.StoreProduct) => {
  if (product.images?.length) {
    return product.images
  }

  const fallbacks = getDoorCatalogFallbackImages(product)

  if (!fallbacks.length) {
    return []
  }

  return fallbacks.map(
    (url, index) =>
      ({
        id: `fallback-${product.handle || product.id}-${index + 1}`,
        url,
      }) as HttpTypes.StoreProductImage
  )
}
