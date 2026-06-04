import { MedusaContainer } from "@medusajs/framework"
import { ContainerRegistrationKeys, ProductStatus } from "@medusajs/framework/utils"
import {
  createCollectionsWorkflow,
  createProductCategoriesWorkflow,
  createProductsWorkflow,
  deleteCollectionsWorkflow,
  deleteProductCategoriesWorkflow,
  deleteProductsWorkflow,
} from "@medusajs/medusa/core-flows"

const DEMO_PRODUCT_HANDLES = ["t-shirt", "sweatshirt", "sweatpants", "shorts"]
const EXTRA_PRODUCT_TITLES = ["трусы"]
const TARGET_CATEGORY_NAMES = [
  "Входные двери",
  "Межкомнатные двери",
  "Фурнитура и комплектующие",
]
const TARGET_COLLECTIONS = [
  { title: "Ferroni", handle: "ferroni" },
  { title: "Мои Двери", handle: "moi-dveri" },
  { title: "Входные двери", handle: "entry-doors" },
  { title: "Межкомнатные двери", handle: "interior-doors" },
]
const TARGET_PRODUCT_HANDLES = [
  "ferroni-city-comfort",
  "ferroni-thermo-house",
  "ferroni-mirror-hall",
  "moi-dveri-linea",
  "moi-dveri-classic-glass",
  "moi-dveri-loft-panel",
]
const PRODUCT_THUMBNAILS = {
  "ferroni-city-comfort": "/product-fallbacks/ferroni-city-comfort-1.png",
  "ferroni-thermo-house": "/product-fallbacks/ferroni-thermo-house-1.png",
  "ferroni-mirror-hall": "/product-fallbacks/ferroni-mirror-hall-1.png",
  "moi-dveri-linea": "/product-fallbacks/moi-dveri-linea-1.png",
  "moi-dveri-classic-glass": "/product-fallbacks/moi-dveri-classic-glass-1.png",
  "moi-dveri-loft-panel": "/product-fallbacks/moi-dveri-loft-panel-1.png",
} as const

export default async function door_catalog_sync({
  container,
}: {
  container: MedusaContainer
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  logger.info("Syncing door catalog data...")

  const [{ data: products }, { data: categories }, { data: collections }, { data: shippingProfiles }, { data: salesChannels }] =
    await Promise.all([
      query.graph({
        entity: "product",
        fields: ["id", "title", "handle"],
      }),
      query.graph({
        entity: "product_category",
        fields: ["id", "name"],
      }),
      query.graph({
        entity: "product_collection",
        fields: ["id", "title", "handle"],
      }),
      query.graph({
        entity: "shipping_profile",
        fields: ["id", "name"],
      }),
      query.graph({
        entity: "sales_channel",
        fields: ["id", "name"],
      }),
    ])

  const productIdsToDelete = products
    .filter(
      (product: { id: string; title?: string; handle?: string }) =>
        DEMO_PRODUCT_HANDLES.includes(product.handle || "") ||
        TARGET_PRODUCT_HANDLES.includes(product.handle || "") ||
        EXTRA_PRODUCT_TITLES.includes((product.title || "").toLowerCase())
    )
    .map((product: { id: string }) => product.id)

  if (productIdsToDelete.length) {
    await deleteProductsWorkflow(container).run({
      input: {
        ids: productIdsToDelete,
      },
    })
    logger.info(`Deleted ${productIdsToDelete.length} existing demo/door products.`)
  }

  const collectionIdsToDelete = collections
    .filter(
      (collection: { id: string; title?: string; handle?: string }) =>
        TARGET_COLLECTIONS.some(
          (target) =>
            target.handle === collection.handle || target.title === collection.title
        )
    )
    .map((collection: { id: string }) => collection.id)

  if (collectionIdsToDelete.length) {
    await deleteCollectionsWorkflow(container).run({
      input: {
        ids: collectionIdsToDelete,
      },
    })
    logger.info(`Deleted ${collectionIdsToDelete.length} existing target collections.`)
  }

  const categoryIdsToDelete = categories
    .filter((category: { id: string; name?: string }) =>
      [...TARGET_CATEGORY_NAMES, "Shirts", "Sweatshirts", "Pants", "Merch"].includes(
        category.name || ""
      )
    )
    .map((category: { id: string }) => category.id)

  if (categoryIdsToDelete.length) {
    await deleteProductCategoriesWorkflow(container).run({
      input: categoryIdsToDelete,
    })
    logger.info(`Deleted ${categoryIdsToDelete.length} existing demo/door categories.`)
  }

  const {
    result: createdCategories,
  } = await createProductCategoriesWorkflow(container).run({
    input: {
      product_categories: TARGET_CATEGORY_NAMES.map((name) => ({
        name,
        is_active: true,
      })),
    },
  })

  const {
    result: createdCollections,
  } = await createCollectionsWorkflow(container).run({
    input: {
      collections: TARGET_COLLECTIONS,
    },
  })

  const shippingProfile = shippingProfiles[0]
  const salesChannel = salesChannels[0]

  if (!shippingProfile?.id || !salesChannel?.id) {
    throw new Error("Shipping profile or sales channel is missing in the database.")
  }

  const getCategoryId = (name: string) =>
    createdCategories.find((category: { name: string }) => category.name === name)!.id

  const getCollectionId = (title: string) =>
    createdCollections.find((collection: { title: string }) => collection.title === title)!.id

  await createProductsWorkflow(container).run({
    input: {
      products: [
        {
          title: "Ferroni City Comfort",
          category_ids: [getCategoryId("Входные двери")],
          description:
            "Квартирная входная дверь с декоративной внутренней панелью, базовой шумоизоляцией и сборкой под типовой городской проём.",
          handle: "ferroni-city-comfort",
          thumbnail: PRODUCT_THUMBNAILS["ferroni-city-comfort"],
          weight: 90000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id: getCollectionId("Ferroni"),
          options: [
            {
              title: "Комплектация",
              values: ["Базовая"],
            },
          ],
          metadata: {
            manufacturer: "Ferroni",
            collection: "Квартирные двери",
            color: "Тёмный наружный лист / светлая панель",
            style: "Современный",
            insulation: "Базовая шумоизоляция",
            seals: "2 контура уплотнения",
            lock: "Комплект цилиндровых замков",
            installation: "Замер и монтаж по согласованию",
            warranty: "12 месяцев",
            custom_size: false,
            hit: true,
          },
          variants: [
            {
              title: "Базовая комплектация",
              sku: "FERRONI-CITY-COMFORT-BASE",
              options: {
                Комплектация: "Базовая",
              },
              prices: [
                { amount: 52000, currency_code: "eur" },
                { amount: 52000, currency_code: "usd" },
              ],
            },
          ],
          sales_channels: [{ id: salesChannel.id }],
        },
        {
          title: "Ferroni Thermo House",
          category_ids: [getCategoryId("Входные двери")],
          description:
            "Уличная входная дверь для частного дома с усиленным утеплением, наружным режимом эксплуатации и подбором через замер.",
          handle: "ferroni-thermo-house",
          thumbnail: PRODUCT_THUMBNAILS["ferroni-thermo-house"],
          weight: 98000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id: getCollectionId("Ferroni"),
          options: [
            {
              title: "Комплектация",
              values: ["Базовая"],
            },
          ],
          metadata: {
            manufacturer: "Ferroni",
            collection: "Для частного дома",
            color: "Тёмное наружное покрытие",
            style: "Практичный современный",
            insulation: "Утеплённый короб и полотно",
            seals: "3 контура уплотнения",
            thermal_break: "Да",
            lock: "Основной и дополнительный замок",
            installation: "Монтаж после проверки наружного проёма",
            warranty: "12 месяцев",
            custom_size: true,
            made_to_measure: true,
          },
          variants: [
            {
              title: "Базовая комплектация",
              sku: "FERRONI-THERMO-HOUSE-BASE",
              options: {
                Комплектация: "Базовая",
              },
              prices: [
                { amount: 74000, currency_code: "eur" },
                { amount: 74000, currency_code: "usd" },
              ],
            },
          ],
          sales_channels: [{ id: salesChannel.id }],
        },
        {
          title: "Ferroni Mirror Hall",
          category_ids: [getCategoryId("Входные двери")],
          description:
            "Входная дверь для квартиры с зеркалом на внутренней панели и визуальным акцентом для компактной прихожей.",
          handle: "ferroni-mirror-hall",
          thumbnail: PRODUCT_THUMBNAILS["ferroni-mirror-hall"],
          weight: 93000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id: getCollectionId("Ferroni"),
          options: [
            {
              title: "Комплектация",
              values: ["Базовая"],
            },
          ],
          metadata: {
            manufacturer: "Ferroni",
            collection: "Зеркальные модели",
            color: "Тёмный внешний лист / панель с зеркалом",
            style: "Современный",
            insulation: "Для квартиры",
            seals: "2 контура уплотнения",
            mirror: "Да",
            lock: "Комплект замков",
            installation: "Монтаж в квартирный проём",
            warranty: "12 месяцев",
            is_new: true,
          },
          variants: [
            {
              title: "Базовая комплектация",
              sku: "FERRONI-MIRROR-HALL-BASE",
              options: {
                Комплектация: "Базовая",
              },
              prices: [
                { amount: 61000, currency_code: "eur" },
                { amount: 61000, currency_code: "usd" },
              ],
            },
          ],
          sales_channels: [{ id: salesChannel.id }],
        },
        {
          title: "Мои Двери Linea",
          category_ids: [getCategoryId("Межкомнатные двери")],
          description:
            "Современная межкомнатная дверь с лаконичной геометрией и продажей комплектом под один проём.",
          handle: "moi-dveri-linea",
          thumbnail: PRODUCT_THUMBNAILS["moi-dveri-linea"],
          weight: 35000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id: getCollectionId("Мои Двери"),
          options: [
            {
              title: "Размер",
              values: ["700x2000", "800x2000"],
            },
          ],
          metadata: {
            manufacturer: "Мои Двери",
            collection: "Современные коллекции",
            coating: "Матовая эмаль",
            color: "Светлый древесный декор",
            style: "Современный",
            glass: "Нет",
            custom_size: true,
            installation: "Монтаж межкомнатной двери под ключ",
            warranty: "12 месяцев",
          },
          variants: [
            {
              title: "Полотно 700x2000",
              sku: "MOI-DVERI-LINEA-700",
              options: {
                Размер: "700x2000",
              },
              prices: [
                { amount: 19500, currency_code: "eur" },
                { amount: 19500, currency_code: "usd" },
              ],
            },
            {
              title: "Полотно 800x2000",
              sku: "MOI-DVERI-LINEA-800",
              options: {
                Размер: "800x2000",
              },
              prices: [
                { amount: 20500, currency_code: "eur" },
                { amount: 20500, currency_code: "usd" },
              ],
            },
          ],
          sales_channels: [{ id: salesChannel.id }],
        },
        {
          title: "Мои Двери Classic Glass",
          category_ids: [getCategoryId("Межкомнатные двери")],
          description:
            "Классическая межкомнатная дверь со стеклом для жилых зон, где важны свет, аккуратная подача и комплектация на несколько комнат.",
          handle: "moi-dveri-classic-glass",
          thumbnail: PRODUCT_THUMBNAILS["moi-dveri-classic-glass"],
          weight: 36000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id: getCollectionId("Мои Двери"),
          options: [
            {
              title: "Размер",
              values: ["700x2000", "800x2000"],
            },
          ],
          metadata: {
            manufacturer: "Мои Двери",
            collection: "Классические решения",
            coating: "Светлый декор",
            color: "Слоновая кость",
            style: "Классический",
            glass: "Да",
            installation: "Монтаж межкомнатной двери под ключ",
            warranty: "12 месяцев",
            sale: true,
          },
          variants: [
            {
              title: "Полотно 700x2000",
              sku: "MOI-DVERI-CLASSIC-GLASS-700",
              options: {
                Размер: "700x2000",
              },
              prices: [
                { amount: 24000, currency_code: "eur" },
                { amount: 24000, currency_code: "usd" },
              ],
            },
            {
              title: "Полотно 800x2000",
              sku: "MOI-DVERI-CLASSIC-GLASS-800",
              options: {
                Размер: "800x2000",
              },
              prices: [
                { amount: 25000, currency_code: "eur" },
                { amount: 25000, currency_code: "usd" },
              ],
            },
          ],
          sales_channels: [{ id: salesChannel.id }],
        },
        {
          title: "Мои Двери Loft Panel",
          category_ids: [getCategoryId("Межкомнатные двери")],
          description:
            "Акцентная межкомнатная дверь для современных и loft-интерьеров с подбором ручек, погонажа и комплектующих под проект.",
          handle: "moi-dveri-loft-panel",
          thumbnail: PRODUCT_THUMBNAILS["moi-dveri-loft-panel"],
          weight: 37000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id: getCollectionId("Мои Двери"),
          options: [
            {
              title: "Размер",
              values: ["700x2000", "800x2000"],
            },
          ],
          metadata: {
            manufacturer: "Мои Двери",
            collection: "Акцентные модели",
            coating: "Рельефный декор",
            color: "Графит",
            style: "Loft",
            glass: "Нет",
            installation: "Монтаж межкомнатной двери под ключ",
            warranty: "12 месяцев",
            promo: true,
          },
          variants: [
            {
              title: "Полотно 700x2000",
              sku: "MOI-DVERI-LOFT-PANEL-700",
              options: {
                Размер: "700x2000",
              },
              prices: [
                { amount: 27500, currency_code: "eur" },
                { amount: 27500, currency_code: "usd" },
              ],
            },
            {
              title: "Полотно 800x2000",
              sku: "MOI-DVERI-LOFT-PANEL-800",
              options: {
                Размер: "800x2000",
              },
              prices: [
                { amount: 28500, currency_code: "eur" },
                { amount: 28500, currency_code: "usd" },
              ],
            },
          ],
          sales_channels: [{ id: salesChannel.id }],
        },
      ],
    },
  })

  logger.info("Finished syncing door catalog data.")
}
